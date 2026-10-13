const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const loadSource = require('./helpers/load-source.cjs');

test('captcha resets after a submission result, handles expiry and removes widget on cleanup', () => {
  const tokens = [];
  const result = { ok: false, error: 'delivery failed' };
  let effect;
  let dependencies;
  let options;
  let removed;
  const previousWindow = global.window;
  global.window = { turnstile: { render: (_element, value) => { options = value; return 'widget'; }, remove: id => removed = id } };
  const { Turnstile } = loadSource('components/contact/Turnstile.tsx', {
    react: { useRef: () => ({ current: {} }), useState: () => [true, () => {}], useEffect: (callback, deps) => { effect = callback; dependencies = deps; } },
    'next/script': () => null,
  });
  try {
    Turnstile({ siteKey: 'public-key', onToken: token => tokens.push(token), resetKey: result });
    const cleanup = effect();
    assert.equal(tokens[0], '');
    assert.ok(dependencies.includes(result));
    options.callback('fresh-token');
    options['expired-callback']();
    assert.deepEqual(tokens, ['', 'fresh-token', '']);
    cleanup();
    assert.equal(removed, 'widget');
  } finally { global.window = previousWindow; }
});

test('deployment passes public captcha key at build and private secrets only at runtime', () => {
  const root = path.resolve(__dirname, '../..');
  const docker = fs.readFileSync(path.join(root, 'web/Dockerfile'), 'utf8');
  const compose = fs.readFileSync(path.join(root, 'compose.deploy.yaml'), 'utf8');
  assert.match(docker, /ARG NEXT_PUBLIC_TURNSTILE_SITE_KEY/);
  assert.doesNotMatch(docker, /ARG TURNSTILE_SECRET_KEY/);
  assert.match(compose, /NEXT_PUBLIC_TURNSTILE_SITE_KEY:/);
  assert.match(compose, /TURNSTILE_SECRET_KEY:/);
  assert.match(compose, /CONTACT_WEBHOOK_URL:/);
});
