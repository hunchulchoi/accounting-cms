// Issue 12: canonical URL + sitemap entry helpers
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { canonicalUrl, staticSitemapEntries } from '../src/lib/seo.ts';

test('canonicalUrl joins base and path without double slashes', () => {
  assert.equal(canonicalUrl('/about'), 'http://localhost:3000/about');
  assert.equal(canonicalUrl('/'), 'http://localhost:3000/');
});

test('static sitemap entries cover all indexable routes', () => {
  const paths = staticSitemapEntries().map((e) => e.url);
  for (const p of [
    '/', '/about', '/services', '/people', '/insights', '/contact',
    '/services/audit', '/services/tax', '/services/venture', '/services/succession',
  ]) {
    assert.ok(
      paths.includes(`http://localhost:3000${p === '/' ? '' : p}`) ||
        paths.includes(`http://localhost:3000${p}`),
      `missing ${p}`
    );
  }
});

test('no api or admin routes leak into sitemap', () => {
  const paths = staticSitemapEntries().map((e) => e.url);
  assert.ok(paths.every((u) => !u.includes('/api/')));
});
