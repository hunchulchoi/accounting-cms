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

const memberFixture = {
  data: [
    {
      id: 2,
      documentId: 'm1',
      name: '김철수',
      nameEn: 'Kim Chulsoo',
      role: 'partner',
      department: '세무본부',
      email: 'cs@firm.kr',
      bio: '<p>Big4 출신 세무 전문가</p>',
      sortOrder: 1,
      photo: { url: 'http://minio.example/bucket/cms/kim.png' },
      specialties: [
        { domain: 'tax', label: '법인세' },
        { domain: 'fas', label: 'M&A 실사' },
      ],
    },
  ],
};

const historyFixture = {
  data: [
    { id: 3, documentId: 'h1', year: 2020, month: 3, description: '법인 설립', isMajor: true, sortOrder: 0 },
  ],
};

test('fetchMembers maps member entries incl. specialties', async (t) => {
  const { fetchMembers } = await import('../src/lib/strapi.ts');
  const orig = globalThis.fetch;
  globalThis.fetch = async () =>
    new Response(JSON.stringify(memberFixture), { status: 200 });
  t.after(() => (globalThis.fetch = orig));

  const [m] = await fetchMembers();
  assert.equal(m.name, '김철수');
  assert.equal(m.photoUrl, 'http://minio.example/bucket/cms/kim.png');
  assert.deepEqual(m.specialties, [
    { domain: 'tax', label: '법인세' },
    { domain: 'fas', label: 'M&A 실사' },
  ]);
});

test('fetchHistories maps timeline entries', async (t) => {
  const { fetchHistories } = await import('../src/lib/strapi.ts');
  const orig = globalThis.fetch;
  globalThis.fetch = async () =>
    new Response(JSON.stringify(historyFixture), { status: 200 });
  t.after(() => (globalThis.fetch = orig));

  const [h] = await fetchHistories();
  assert.equal(h.year, 2020);
  assert.equal(h.month, 3);
  assert.equal(h.isMajor, true);
});

test('fetchInsights sends category filter + pagination params', async (t) => {
  const { fetchInsights } = await import('../src/lib/strapi.ts');
  let calledUrl = '';
  const orig = globalThis.fetch;
  globalThis.fetch = async (input: RequestInfo | URL) => {
    calledUrl = decodeURIComponent(String(input));
    return new Response(JSON.stringify(fixture), { status: 200 });
  };
  t.after(() => (globalThis.fetch = orig));

  const { items, total } = await fetchInsights({ category: 'tax', page: 2 });
  assert.ok(calledUrl.includes('filters[category][$eq]=tax'), `got ${calledUrl}`);
  assert.ok(calledUrl.includes('pagination[page]=2'));
  assert.equal(items.length, 1);
  assert.equal(total, 1);
});

test('fetchInsight queries by slug and returns full entry', async (t) => {
  const { fetchInsight } = await import('../src/lib/strapi.ts');
  let calledUrl = '';
  const orig = globalThis.fetch;
  globalThis.fetch = async (input: RequestInfo | URL) => {
    calledUrl = decodeURIComponent(String(input));
    return new Response(
      JSON.stringify({ data: [{ ...fixture.data[0], content: '<p>본문</p>' }] }),
      { status: 200 }
    );
  };
  t.after(() => (globalThis.fetch = orig));

  const item = await fetchInsight('tax-reform-2026');
  assert.ok(calledUrl.includes('filters[slug][$eq]=tax-reform-2026'));
  assert.equal(item?.content, '<p>본문</p>');
  assert.equal(item?.authorName, '홍길동');
});

test('fetchInsight returns null when slug missing', async (t) => {
  const { fetchInsight } = await import('../src/lib/strapi.ts');
  const orig = globalThis.fetch;
  globalThis.fetch = async () =>
    new Response(JSON.stringify({ data: [] }), { status: 200 });
  t.after(() => (globalThis.fetch = orig));
  assert.equal(await fetchInsight('nope'), null);
});

test('fetchActivePopups requests isActive + schedule window filters', async (t) => {
  const { fetchActivePopups } = await import('../src/lib/strapi.ts');
  let calledUrl = '';
  const orig = globalThis.fetch;
  globalThis.fetch = async (input: RequestInfo | URL) => {
    calledUrl = decodeURIComponent(String(input));
    return new Response(
      JSON.stringify({
        data: [
          {
            id: 5, documentId: 'p1', title: '세법 개정 세미나',
            linkUrl: '/insights/seminar', startAt: '2026-10-01T00:00:00Z',
            endAt: '2026-10-31T23:59:59Z', isActive: true, displayType: 'banner',
            image: { url: 'http://minio.example/b.png' },
          },
        ],
      }),
      { status: 200 }
    );
  };
  t.after(() => (globalThis.fetch = orig));

  const popups = await fetchActivePopups();
  assert.ok(calledUrl.includes('filters[isActive][$eq]=true'));
  assert.ok(calledUrl.includes('$lte'));
  assert.ok(calledUrl.includes('$gte'));
  assert.equal(popups[0].displayType, 'banner');
  assert.equal(popups[0].imageUrl, 'http://minio.example/b.png');
});
