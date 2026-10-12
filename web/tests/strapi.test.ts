// Strapi API client contract (issue 8 preview; full pipeline is issue 10)
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fetchLatestInsights, strapiUrl } from '../src/lib/strapi.ts';

const fixture = {
  data: [
    {
      id: 1,
      documentId: 'doc1',
      title: '2026 세법 개정안 핵심 정리',
      slug: 'tax-reform-2026',
      category: 'tax',
      excerpt: '개정 세법 주요 포인트',
      publishedAt: '2026-10-01T00:00:00.000Z',
      thumbnail: { url: 'http://minio.example/bucket/cms/thumb.png' },
      author: { name: '홍길동' },
    },
  ],
  meta: { pagination: { page: 1, pageSize: 3, pageCount: 1, total: 1 } },
};

test('strapiUrl builds absolute endpoint from base url', () => {
  assert.equal(strapiUrl('/api/insights'), 'http://localhost:1337/api/insights');
});

test('fetchLatestInsights requests populated fields and maps to summaries', async (t) => {
  let calledUrl = '';
  const orig = globalThis.fetch;
  globalThis.fetch = async (input: RequestInfo | URL) => {
    calledUrl = String(input);
    return new Response(JSON.stringify(fixture), { status: 200 });
  };
  t.after(() => (globalThis.fetch = orig));

  const items = await fetchLatestInsights(3);
  assert.ok(calledUrl.includes('/api/insights?'), 'hits insights endpoint');
  assert.ok(calledUrl.includes('populate'), 'populates relations');
  assert.equal(items.length, 1);
  assert.deepEqual(items[0], {
    id: 1,
    documentId: 'doc1',
    title: '2026 세법 개정안 핵심 정리',
    slug: 'tax-reform-2026',
    category: 'tax',
    excerpt: '개정 세법 주요 포인트',
    publishedAt: '2026-10-01T00:00:00.000Z',
    thumbnailUrl: 'http://minio.example/bucket/cms/thumb.png',
    authorName: '홍길동',
  });
});

test('fetchLatestInsights degrades to [] on fetch failure', async (t) => {
  const orig = globalThis.fetch;
  globalThis.fetch = async () => {
    throw new Error('CMS down');
  };
  t.after(() => (globalThis.fetch = orig));
  assert.deepEqual(await fetchLatestInsights(), []);
});
