import type { Metadata } from 'next';
import Link from 'next/link';
import { Suspense } from 'react';
import { cacheLife, cacheTag } from 'next/cache';
import { fetchInsights } from '@/lib/strapi';
import { InsightCard } from '@/components/insights/InsightCard';
import { DOMAIN_LABELS } from '@/lib/domains';

export const metadata: Metadata = {
  title: '인사이트',
  description: '세무·회계·자문 전문가의 최신 칼럼과 리포트',
  alternates: { canonical: '/insights' },
};

const CATEGORIES = [
  { key: 'all', label: '전체' },
  { key: 'audit', label: DOMAIN_LABELS.audit },
  { key: 'tax', label: DOMAIN_LABELS.tax },
  { key: 'fas', label: DOMAIN_LABELS.fas },
  { key: 'venture', label: DOMAIN_LABELS.venture },
  { key: 'notice', label: DOMAIN_LABELS.notice },
];

async function getInsights(category: string, page: number) {
  'use cache';
  cacheTag('insights');
  cacheLife('minutes');
  return fetchInsights({ category, page });
}

async function InsightsList({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = await searchParams;
  const category = typeof sp.category === 'string' ? sp.category : 'all';
  const page = Math.max(1, Number(sp.page) || 1);
  const { items, total, pageCount } = await getInsights(category, page);

  return (
    <>
      <nav aria-label="카테고리" className="mt-8 flex flex-wrap gap-2">
        {CATEGORIES.map((c) => (
          <Link
            key={c.key}
            href={c.key === 'all' ? '/insights' : `/insights?category=${c.key}`}
            aria-current={category === c.key ? 'page' : undefined}
            className={`inline-flex h-11 items-center rounded-[10px] border px-5 text-sm font-medium transition-colors ${
              category === c.key
                ? 'border-accent bg-accent-soft text-accent'
                : 'border-border-sub bg-surface text-ink-secondary hover:border-border-main'
            }`}
          >
            {c.label}
          </Link>
        ))}
      </nav>

      {items.length === 0 ? (
        <p className="mt-10 rounded-2xl border border-dashed border-border-main bg-surface-alt p-10 text-center text-sm text-ink-muted">
          등록된 인사이트가 없습니다.
        </p>
      ) : (
        <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((post) => (
            <li key={post.documentId}>
              <InsightCard post={post} />
            </li>
          ))}
        </ul>
      )}

      {pageCount > 1 && (
        <nav aria-label="페이지 이동" className="mt-10 flex justify-center gap-2">
          {Array.from({ length: pageCount }, (_, i) => i + 1).map((p) => (
            <Link
              key={p}
              href={`/insights?${new URLSearchParams({ ...(category !== 'all' ? { category } : {}), page: String(p) })}`}
              aria-current={p === page ? 'page' : undefined}
              className={`flex h-11 w-11 items-center justify-center rounded-[10px] border text-sm font-medium ${
                p === page
                  ? 'border-accent bg-accent-soft text-accent'
                  : 'border-border-sub bg-surface text-ink-secondary hover:border-border-main'
              }`}
            >
              {p}
            </Link>
          ))}
        </nav>
      )}
      <p className="sr-only">전체 {total}건</p>
    </>
  );
}

export default function InsightsPage({
  searchParams,
}: PageProps<'/insights'>) {
  return (
    <div className="mx-auto max-w-[1240px] px-5 py-10 sm:px-8 sm:py-12 lg:px-10 lg:py-14">
      <h1 className="text-3xl font-bold tracking-[-0.025em] text-ink-primary">
        인사이트
      </h1>
      <p className="mt-3 max-w-2xl text-base text-ink-secondary">
        세무·회계·자문 전문가의 최신 칼럼과 리포트를 확인하세요.
      </p>
      <Suspense fallback={<div className="mt-10 h-64 animate-pulse rounded-2xl bg-surface-alt" />}>
        <InsightsList searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
