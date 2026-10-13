const { test } = require('node:test');
const assert = require('node:assert/strict');
const loadSource = require('./helpers/load-source.cjs');
test('article image includes its title and is a 1200x630 PNG', async () => {
  let rendered;
  const { default: Image, size, contentType } = loadSource('app/insights/[slug]/opengraph-image.tsx', {
    'next/cache': { cacheLife() {}, cacheTag() {} },
    'next/og': { ImageResponse: class { constructor(tree, options) { rendered = { tree, options }; } } },
    'next/navigation': { notFound() { throw Error('404'); } },
    '@/lib/strapi': { fetchInsight: async () => ({ title: '세무 실무 안내', excerpt: '기업 세무 정보' }) },
    '@/lib/share-image': { shareImage: (title, description) => { rendered = { title, description }; return rendered; } },
  });
  const result = await Image({ params: Promise.resolve({ slug: 'tax-guide' }) });
  const { renderToStaticMarkup } = require('react-dom/server');
  const html = renderToStaticMarkup(rendered.tree);
  assert.match(html, /세무 실무 안내/);
  assert.match(html, /기업 세무 정보/);
  assert.deepEqual(size, { width: 1200, height: 630 });
  assert.equal(contentType, 'image/png');
});

test('default share image renders the brand at 1200x630', () => {
  let rendered;
  const { default: Image, size, contentType } = loadSource('app/opengraph-image.tsx', {
    'next/og': { ImageResponse: class { constructor(tree, options) { rendered = { tree, options }; } } },
  });
  Image();
  const { renderToStaticMarkup } = require('react-dom/server');
  assert.match(renderToStaticMarkup(rendered.tree), /회계법인/);
  assert.deepEqual(size, { width: 1200, height: 630 });
  assert.equal(contentType, 'image/png');
});
