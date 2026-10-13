const { test } = require('node:test');
const assert = require('node:assert/strict');
const loadSource = require('./helpers/load-source.cjs');
const mocks = {
  'next/cache': { cacheLife() {}, cacheTag() {} },
  '@/lib/strapi': { fetchInsight: async () => ({ title: '세무 실무 안내', excerpt: null, publishedAt: '2026-10-13', thumbnailUrl: null }) },
};

test('main routes have unique descriptions, self canonical and share images', () => {
  const descriptions = [];
  for (const route of ['', 'about', 'services', 'people', 'contact', 'insights', 'search']) {
    const { metadata } = loadSource(`app/${route ? route + '/' : ''}page.tsx`, mocks);
    assert.ok(metadata?.description, route || 'home');
    descriptions.push(metadata.description);
    assert.equal(metadata.alternates.canonical, `/${route}`);
    assert.equal(metadata.openGraph.url, `/${route}`);
    assert.equal(metadata.openGraph.description, metadata.description);
    assert.ok(metadata.openGraph.images.length);
    assert.ok(metadata.twitter.images.length);
  }
  assert.equal(new Set(descriptions).size, descriptions.length);
});

test('article shares include a per-article image even without a thumbnail or excerpt', async () => {
  const { generateMetadata } = loadSource('app/insights/[slug]/page.tsx', mocks);
  const metadata = await generateMetadata({ params: Promise.resolve({ slug: 'tax-guide' }) });
  assert.ok(metadata.description);
  assert.equal(metadata.openGraph.url, '/insights/tax-guide');
  assert.equal(metadata.openGraph.type, 'article');
  assert.deepEqual(metadata.openGraph.images, ['/insights/tax-guide/opengraph-image']);
  assert.deepEqual(metadata.twitter.images, metadata.openGraph.images);
});
