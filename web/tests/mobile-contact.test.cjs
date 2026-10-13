const { test } = require('node:test');
const assert = require('node:assert/strict');
const { renderToStaticMarkup } = require('react-dom/server');
const React = require('react');
const fs = require('node:fs');
const loadSource = require('./helpers/load-source.cjs');

test('mobile contact bar links to contact with an accessible 48px touch target', () => {
  const { MobileContactBar } = loadSource('components/layout/MobileContactBar.tsx', {
    'next/link': ({ children, ...props }) => React.createElement('a', props, children),
  });
  const html = renderToStaticMarkup(React.createElement(MobileContactBar));
  assert.match(html, /href="\/contact"/);
  assert.match(html, /상담 문의/);
  assert.match(html, /sm:hidden/);
  assert.match(html, /h-12/);
  assert.match(html, /safe-area-inset-bottom/);
});

test('root layout includes the bar and reserves its mobile height', () => {
  const source = fs.readFileSync(`${__dirname}/../src/app/layout.tsx`, 'utf8');
  assert.match(source, /<MobileContactBar\s*\/>/);
  assert.match(source, /pb-\[calc\(88px\+env\(safe-area-inset-bottom\)\)\]/);
  assert.match(source, /sm:pb-0/);
});
