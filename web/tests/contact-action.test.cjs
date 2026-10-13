const { test } = require('node:test');
const assert = require('node:assert/strict');
const loadSource = require('./helpers/load-source.cjs');

function form(overrides = {}) {
  const data = new FormData();
  for (const [key, value] of Object.entries({ name: '김회계', phone: '010-1234-5678', email: 'a@example.com', field: 'succession', message: '상담 요청', consent: 'on', 'cf-turnstile-response': 'valid', ...overrides })) data.set(key, value);
  return data;
}
test('submission requires a valid phone and verified captcha before delivering anything', async () => {
  let delivered = 0;
  let captchaCalls = 0;
  const previousFetch = global.fetch;
  global.fetch = async () => { delivered++; return new Response('{}'); };
  const { submitContact } = loadSource('app/contact/actions.ts', { '@/lib/turnstile': { verifyTurnstile: async () => { captchaCalls++; return false; } } });
  try {
    assert.equal((await submitContact({ ok: false }, form({ phone: 'abc' }))).ok, false);
    assert.equal(captchaCalls, 0);
    assert.equal((await submitContact({ ok: false }, form())).ok, false);
    assert.equal(captchaCalls, 1);
    assert.equal(delivered, 0);
  } finally { global.fetch = previousFetch; }
});

test('missing or failed webhook never reports receipt; successful delivery sends selected field', async () => {
  const previousFetch = global.fetch;
  const previousWebhook = process.env.CONTACT_WEBHOOK_URL;
  const { submitContact } = loadSource('app/contact/actions.ts', { '@/lib/turnstile': { verifyTurnstile: async () => true } });
  try {
    delete process.env.CONTACT_WEBHOOK_URL;
    assert.equal((await submitContact({ ok: false }, form())).ok, false);
    process.env.CONTACT_WEBHOOK_URL = 'https://example.test/inbox';
    global.fetch = async () => { throw new Error('network'); };
    assert.equal((await submitContact({ ok: false }, form())).ok, false);
    global.fetch = async (_url, options) => {
      const payload = JSON.parse(options.body);
      assert.equal(payload.field, 'succession');
      assert.equal(payload.name, '김회계');
      assert.equal('cf-turnstile-response' in payload, false);
      return new Response('{}');
    };
    assert.equal((await submitContact({ ok: false }, form())).ok, true);
  } finally {
    global.fetch = previousFetch;
    if (previousWebhook === undefined) delete process.env.CONTACT_WEBHOOK_URL;
    else process.env.CONTACT_WEBHOOK_URL = previousWebhook;
  }
});
