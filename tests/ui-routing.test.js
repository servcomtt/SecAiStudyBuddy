'use strict';

const { test, describe } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('path');

const html = fs.readFileSync(path.join(__dirname, '..', 'content', 'study-spa', 'index.html'), 'utf8');
const dbClient = fs.readFileSync(path.join(__dirname, '..', 'content', 'study-spa', 'db-client.js'), 'utf8');

describe('UI wiring regressions', () => {
  test('Profile / Settings opens the settings modal', () => {
    assert.doesNotMatch(html, /id="bn-profile"[^>]*showPage\('settings-page'\)/);
    assert.match(html, /id="bn-profile"[^>]*openSettings\(\)/);
  });

  test('sidebar overview links prevent the empty-hash jump', () => {
    assert.match(html, /showPage\('dashboard', this\); return false/);
    assert.match(html, /showPage\('domains', this\); return false/);
  });

  test('phone layout does not hide the topbar or force-hide the sidebar', () => {
    assert.doesNotMatch(html, /@media \(max-width: 767px\) \{[\s\S]{0,80}#topbar \{ display: none/);
    assert.doesNotMatch(html, /@media \(max-width: 767px\) \{[\s\S]{0,80}#sidebar \{ display: none !important/);
  });

  test('focus-visible outlines exist for interactive chrome', () => {
    assert.match(html, /:focus-visible/);
  });

  test('db-client.js is loaded so Sign in can render', () => {
    assert.match(html, /src="db-client\.js"/);
  });
});

describe('Auth modal accessibility', () => {
  test('auth dialog uses labels, close control, trap, and scroll lock', () => {
    assert.match(dbClient, /role', 'dialog'/);
    assert.match(dbClient, /aria-label="Close"/);
    assert.match(dbClient, /label for="sb-auth-email"/);
    assert.match(dbClient, /12\+ chars/);
    assert.match(dbClient, /document\.body\.style\.overflow = 'hidden'/);
    assert.match(dbClient, /function _esc/);
  });
});
