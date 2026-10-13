import { test } from 'node:test';
import assert from 'node:assert/strict';
import { verifyTurnstile } from '../src/lib/turnstile.ts';

test('captcha requires token, configured secret, success, contact action, and matching hostname', async () => {
  const previousFetch = globalThis.fetch;
  const previousSecret = process.env.TURNSTILE_SECRET_KEY;
  const previousUrl = process.env.NEXT_PUBLIC_SITE_URL;
  let calls = 0;
  try {
    delete process.env.TURNSTILE_SECRET_KEY;
    globalThis.fetch = async () => { calls++; return Response.json({ success: true, action: 'contact', hostname: 'accounting.devfor.link' }); };
    assert.equal(await verifyTurnstile('token'), false);
    process.env.TURNSTILE_SECRET_KEY = 'test-secret';
    process.env.NEXT_PUBLIC_SITE_URL = 'https://accounting.devfor.link';
    assert.equal(await verifyTurnstile(''), false);
    assert.equal(calls, 0);
    assert.equal(await verifyTurnstile('token'), true);
    for (const result of [{ success: false }, { success: true, action: 'other', hostname: 'accounting.devfor.link' }, { success: true, action: 'contact', hostname: 'other.test' }]) {
      globalThis.fetch = async () => Response.json(result);
      assert.equal(await verifyTurnstile('token'), false);
    }
    globalThis.fetch = async () => { throw new Error('timeout'); };
    assert.equal(await verifyTurnstile('token'), false);
  } finally {
    globalThis.fetch = previousFetch;
    if (previousSecret === undefined) delete process.env.TURNSTILE_SECRET_KEY; else process.env.TURNSTILE_SECRET_KEY = previousSecret;
    if (previousUrl === undefined) delete process.env.NEXT_PUBLIC_SITE_URL; else process.env.NEXT_PUBLIC_SITE_URL = previousUrl;
  }
});
