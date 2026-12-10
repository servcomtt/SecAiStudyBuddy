'use strict';

/**
 * tests/security-regression.test.js
 * Regression tests pinning the fixes for confirmed vulnerabilities.
 *
 * Each test here maps to a finding that was reproduced against a running
 * server. They exist so a future refactor cannot quietly reopen one.
 *
 * Budget note: the global limiter allows 100 requests/minute per IP and the
 * main suite already spends ~62 of those in the same window and process. These
 * tests are written to consume roughly six, so keep them cheap if you add more.
 *
 * Run with: node --test tests/security-regression.test.js
 */

const { test, describe, before, after } = require('node:test');
const assert = require('node:assert/strict');
const http   = require('node:http');
const fs     = require('node:fs');
const path   = require('node:path');
const os     = require('node:os');

const TEST_DB = path.join(os.tmpdir(), `sb_secreg_${Date.now()}.db`);

process.env.DB_PATH        = TEST_DB;
process.env.JWT_SECRET     = 'test-jwt-secret-for-testing-only';
process.env.PORT           = '0';
process.env.CORS_ORIGIN    = '*';
process.env.LMS_API_KEY    = 'test-lms-api-key';
process.env.WEBHOOK_SECRET = 'test-webhook-secret';
// TRUST_PROXY must stay unset: these tests assert the default (untrusted) shape.
delete process.env.TRUST_PROXY;
delete process.env.IMPORTER_URL;

let server;
let port;

function request(method, urlPath, { headers = {}, body } = {}) {
  return new Promise((resolve, reject) => {
    const bodyStr = body !== undefined ? JSON.stringify(body) : undefined;
    const opts = {
      method,
      hostname: '127.0.0.1',
      port,
      path: urlPath,
      headers: {
        ...(bodyStr ? { 'Content-Type': 'application/json',
                        'Content-Length': Buffer.byteLength(bodyStr) } : {}),
        ...headers,
      },
    };
    const r = http.request(opts, res => {
      let data = '';
      res.on('data', c => { data += c; });
      res.on('end', () => resolve({ status: res.statusCode, headers: res.headers, body: data }));
    });
    r.on('error', reject);
    if (bodyStr) r.write(bodyStr);
    r.end();
  });
}

before(async () => {
  const app = require('../server.js');
  await new Promise(resolve => { server = app.listen(0, '127.0.0.1', resolve); });
  port = server.address().port;
});

after(async () => {
  await new Promise(resolve => server.close(resolve));
  for (const suffix of ['', '-wal', '-shm']) {
    try { fs.rmSync(TEST_DB + suffix, { force: true }); } catch { /* already gone */ }
  }
});

// ─────────────────────────────────────────────────────────────────────────────
// Rate-limit identity spoofing
//
// `app.set('trust proxy', 1)` was unconditional, so a direct client could send
// its own X-Forwarded-For and be treated as a new source IP on every request —
// a fresh 100-request bucket each time, defeating the global, auth and
// registration limiters.
//
// Two requests is enough to prove it: if the header were trusted, each spoofed
// IP would get its own bucket and both would report the same remaining count.
// ─────────────────────────────────────────────────────────────────────────────
describe('regression: X-Forwarded-For cannot buy a fresh rate-limit bucket', () => {
  test('remaining count keeps falling across different spoofed client IPs', async () => {
    const first  = await request('GET', '/api/courses', {
      headers: { 'X-Forwarded-For': '203.0.113.10' },
    });
    const second = await request('GET', '/api/courses', {
      headers: { 'X-Forwarded-For': '203.0.113.11' },
    });

    const a = Number(first.headers['x-ratelimit-remaining']);
    const b = Number(second.headers['x-ratelimit-remaining']);

    assert.ok(Number.isInteger(a) && Number.isInteger(b),
      'expected X-RateLimit-Remaining on both responses');
    assert.ok(b < a,
      `spoofed X-Forwarded-For got its own bucket: remaining went ${a} -> ${b}`);
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// Project source must never be retrievable over HTTP
//
// Three apps served their whole project directory as the SPA web root, exposing
// server.js, package-lock.json, middleware/, db/ and node_modules/. The other
// forks scope the static mount to a content directory. Either way the invariant
// is the same, so this test is safe to run in every fork.
// ─────────────────────────────────────────────────────────────────────────────
describe('regression: project files are not served over HTTP', () => {
  const forbidden = [
    '/server.js',
    '/package.json',
    '/package-lock.json',
    '/middleware/security.js',
    '/db/schema.sqlite.sql',
    '/node_modules/express/package.json',
    '/.env',

    // Percent-encoded forms. express.static decodes before resolving a file,
    // so a guard that matches the raw req.path blocks the plain spelling and
    // serves the encoded one. These pin the decode-then-match behaviour.
    '/%73erver.js',
    '/%2573erver.js',
    '/%64b/schema.sqlite.sql',
    '/%64%62/schema.sqlite.sql',
    '/%6diddleware/security.js',
    '/%6eode_modules/express/package.json',
    '/assets/../db/schema.sqlite.sql',
  ];

  for (const target of forbidden) {
    test(`does not serve ${target}`, async () => {
      const res = await request('GET', target);
      assert.notEqual(res.status, 200, `${target} was served with 200`);
    });
  }

  test('the SPA itself still loads', async () => {
    const res = await request('GET', '/');
    assert.ok(res.status === 200 || res.status === 304,
      `SPA root returned ${res.status}; the path deny-list may be over-blocking`);
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// Service-to-service auth on the importer callback
//
// The guard read `if (LMS_API_KEY && incoming !== LMS_API_KEY)`, so an unset
// key skipped the comparison entirely and left the route anonymous. It must
// reject a missing or wrong key, and must fail closed when unconfigured.
// ─────────────────────────────────────────────────────────────────────────────
describe('regression: importer callback rejects unauthenticated writes', () => {
  const target = '/api/admin/question-imports/00000000-0000-0000-0000-000000000000/results';

  test('rejects a call with no Authorization header', async () => {
    const res = await request('POST', target, { body: { status: 'completed', items: [] } });
    assert.equal(res.status, 401);
  });

  test('rejects a call with the wrong service key', async () => {
    const res = await request('POST', target, {
      headers: { Authorization: 'Bearer not-the-key' },
      body: { status: 'completed', items: [] },
    });
    assert.equal(res.status, 401);
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// Lab webhook shared secret
//
// The orchestrator reports lab completion here. Without the secret a caller
// could forge a passing lab result for any attempt.
// ─────────────────────────────────────────────────────────────────────────────
describe('regression: lab webhook requires its shared secret', () => {
  test('rejects a completion with no webhook secret', async () => {
    const res = await request('POST', '/api/labs/webhook/complete', {
      body: { attempt_id: 'x', user_id: 'y', score: 100, passed: 1 },
    });
    assert.equal(res.status, 401);
  });
});
