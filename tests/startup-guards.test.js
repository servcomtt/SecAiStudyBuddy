'use strict';

/**
 * tests/startup-guards.test.js
 * Startup guards for the LMS server.
 *
 * server.js must refuse to run in production on the published default secrets.
 * Independent verification found two forks that only warned: both kept serving
 * with JWT_SECRET at 'dev-secret-CHANGE-IN-PRODUCTION', and a JWT forged with
 * that public value was accepted as admin. The whole test suite stayed green
 * throughout, because nothing exercised startup.
 *
 * These run in child processes: the behaviour happens at module load, before
 * anything is exported, so it cannot be observed in-process.
 *
 * Deliberately free of any database driver — these forks are split between
 * better-sqlite3 and node:sqlite, and server.js bootstraps its own schema from
 * db/schema.sqlite.sql when pointed at a fresh DB_PATH.
 */

const { test, describe, after } = require('node:test');
const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');

const SERVER = path.join(__dirname, '..', 'server.js');
const TMP_DIR = fs.mkdtempSync(path.join(os.tmpdir(), 'sb_startup_guard_'));
const DB_PATH = path.join(TMP_DIR, 'startup.db');

after(() => {
  fs.rmSync(TMP_DIR, { recursive: true, force: true });
});

// Load server.js and report whether it survived, without binding a port.
const BOOT = `require(${JSON.stringify(SERVER)}); console.log('BOOTED');`;

function boot(env) {
  const res = spawnSync(process.execPath, ['-e', BOOT], {
    encoding: 'utf8',
    timeout: 30000,
    env: {
      ...process.env,
      DB_PATH,
      PORT: '0',
      JWT_SECRET: '',
      WEBHOOK_SECRET: '',
      ...env,
    },
  });
  return { status: res.status, out: `${res.stdout || ''}${res.stderr || ''}` };
}

describe('server startup guards', () => {
  test('boots with a warning when secrets are left at their defaults outside production', () => {
    const { status, out } = boot({ NODE_ENV: 'development' });
    assert.equal(status, 0, `expected a clean boot, got:\n${out}`);
    assert.match(out, /BOOTED/);
    assert.match(out, /\[WARN\][\s\S]*JWT_SECRET/);
  });

  // Two shapes this can take: no import at all gives ReferenceError, an import
  // with no matching export gives "isProduction is not a function". Both mean
  // the guard never ran.
  test('the isProduction guard is callable in both environments', () => {
    for (const NODE_ENV of ['development', 'production']) {
      const { out } = boot({ NODE_ENV });
      assert.doesNotMatch(out, /ReferenceError/, `ReferenceError in ${NODE_ENV}:\n${out}`);
      assert.doesNotMatch(out, /is not a function/, `bad export in ${NODE_ENV}:\n${out}`);
    }
  });

  test('refuses to start in production on the default JWT_SECRET', () => {
    const { status, out } = boot({ NODE_ENV: 'production' });
    assert.notEqual(status, 0, `server kept running in production on a default secret:\n${out}`);
    assert.match(out, /\[FATAL\][\s\S]*JWT_SECRET/);
    assert.doesNotMatch(out, /BOOTED/, 'server reached the end of startup despite the guard');
  });

  test('refuses to start in production on the default WEBHOOK_SECRET', () => {
    const { status, out } = boot({
      NODE_ENV: 'production',
      JWT_SECRET: 'a-real-secret-for-this-test',
    });
    assert.notEqual(status, 0, `server kept running on a default webhook secret:\n${out}`);
    assert.match(out, /\[FATAL\][\s\S]*WEBHOOK_SECRET/);
  });

  // A stray space in NODE_ENV must not read as 'not production'. Without a
  // trim in isProduction() these boot on the default secret while the plain
  // 'production' case still passes, which is how this went unnoticed.
  // Zero-width format characters are not whitespace and survive trim(), so a
  // copy-pasted NODE_ENV carrying one would otherwise read as 'not production'.
  for (const value of [
    'production ', ' production', '  production  ',
    'production\u200B', 'production\uFEFF', '\u200Dproduction',
  ]) {
    test(`refuses to start when NODE_ENV is ${JSON.stringify(value)}`, () => {
      const { status, out } = boot({ NODE_ENV: value });
      assert.notEqual(status, 0, `booted on a default secret with NODE_ENV=${JSON.stringify(value)}:\n${out}`);
      assert.doesNotMatch(out, /BOOTED/);
    });
  }
  test('starts in production once real secrets are supplied', () => {
    const { status, out } = boot({
      NODE_ENV: 'production',
      JWT_SECRET: 'a-real-secret-for-this-test',
      WEBHOOK_SECRET: 'a-real-webhook-secret-for-this-test',
    });
    assert.equal(status, 0, `guard blocked a correctly configured production start:\n${out}`);
    assert.match(out, /BOOTED/);
  });
});
