const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const loadSource = require('./helpers/load-source.cjs');

test('public routes provide security headers and disable Next identification', async () => {
  const config = loadSource('../next.config.ts').default;
  assert.equal(config.poweredByHeader, false);
  assert.ok(config.htmlLimitedBots.test('Mozilla/5.0'), 'resolve notFound metadata before streaming for browsers too');
  const rules = await config.headers();
  const headers = Object.fromEntries(rules.find(rule => rule.source === '/:path*').headers.map(header => [header.key, header.value]));
  for (const key of ['Content-Security-Policy', 'Strict-Transport-Security', 'X-Frame-Options', 'X-Content-Type-Options', 'Referrer-Policy']) assert.ok(headers[key], key);
  assert.match(headers['Content-Security-Policy'], /frame-ancestors 'none'/);
  assert.match(headers['Content-Security-Policy'], /https:\/\/challenges.cloudflare.com/);
  assert.equal(headers['X-Content-Type-Options'], 'nosniff');
});

test('legal routes exist with accessible policy and terms content', async () => {
  const React = require('react');
  const { renderToStaticMarkup } = require('react-dom/server');
  const mocks = { '@/components/ui/PageIntro': { PageIntro: ({ title }) => React.createElement('h1', null, title) }, 'next/link': ({ href, children }) => React.createElement('a', { href }, children) };
  for (const [route, title] of [['privacy', '개인정보처리방침'], ['terms', '이용약관']]) {
    const { default: Page } = loadSource(`app/legal/${route}/page.tsx`, mocks);
    const html = renderToStaticMarkup(React.createElement(Page));
    assert.match(html, new RegExp(title));
    assert.match(html, /상담/);
    assert.match(html, /<h2/);
  }
});

test('demo link describes opening the login form rather than automatic login', () => {
  const code = readFileSync(new URL('../src/components/layout/DemoLoginModal.tsx', `file://${__filename}`), 'utf8');
  assert.doesNotMatch(code, /바로 로그인하기/);
  assert.match(code, /관리자 로그인 화면 열기/);
});
