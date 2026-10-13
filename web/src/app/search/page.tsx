import { pageMetadata } from '@/lib/seo';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Suspense } from 'react';
import { searchDocs, type SearchHit } from '@/lib/search';
import { PageIntro } from '@/components/ui/PageIntro';
import { sanitizeHighlight } from '@/lib/html-safety';

export const metadata: Metadata = {
  ...pageMetadata('통합 검색', '회계법인의 인사이트, 구성원과 업무 영역을 한곳에서 검색하세요. 필요한 회계·세무 정보와 전문가를 찾아보세요.', '/search'),
  robots: { index: false },
};

const DOC_TYPE_LABEL: Record<string, string> = {
  insight: '인사이트',
  member: '구성원',
  service: '업무영역',
  history: '연혁',
};

function HitItem({ item }: { item: SearchHit }) {
  return (
    <li className="border-b border-border-sub last:border-0">
      <Link href={item.url} className="block px-1 py-5 transition-colors hover:bg-surface-alt sm:px-3">
        <span className="text-[11px] font-medium text-ink-muted">
          {DOC_TYPE_LABEL[item.docType] ?? item.docType}
        </span>
        <p
          className="mt-1 text-base font-semibold text-ink-primary [&_em]:not-italic [&_em]:text-accent"
        >
          {item.fragments.length && item.docType !== 'member' ?
            <span dangerouslySetInnerHTML={{ __html: sanitizeHighlight(item.fragments[0]) }} /> : item.title}
        </p>
        {item.fragments.length > 1 && (
          <p
            className="mt-1.5 text-sm leading-[1.5] text-ink-muted [&_em]:not-italic [&_em]:font-medium [&_em]:text-gold"
            dangerouslySetInnerHTML={{ __html: sanitizeHighlight(item.fragments[1]) }}
          />
        )}
        {!item.fragments.length && item.excerpt && (
          <p className="mt-1.5 text-sm leading-[1.5] text-ink-muted">{item.excerpt}</p>
        )}
      </Link>
    </li>
  );
}

async function Results({ q }: { q: string }) {
  const items = q ? await searchDocs(q) : [];
  if (!q) {
    return <p className="py-16 text-center text-ink-muted">검색어를 입력해 주세요.</p>;
  }
  if (!items.length) {
    return (
      <p className="py-16 text-center text-ink-muted">
        “{q}”에 대한 결과가 없습니다. 다른 검색어를 시도해 보세요.
      </p>
    );
  }
  return (
    <>
      <p className="mt-6 text-sm text-ink-muted" role="status">
        “{q}” 검색 결과 {items.length}건
      </p>
      <ul className="mt-4">
        {items.map((item, i) => (
          <HitItem key={i} item={item} />
        ))}
      </ul>
    </>
  );
}

async function SearchResults({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { q } = await searchParams;
  const query = typeof q === 'string' ? q : '';
  return (
    <>
      <form action="/search" method="GET" role="search" className="mt-6">
        <input
          type="search"
          name="q"
          defaultValue={query}
          placeholder="인사이트, 구성원, 업무 영역을 검색하세요"
          aria-label="검색어"
          className="h-12 w-full rounded-[10px] border border-border-sub bg-surface px-4 text-base outline-none focus:border-accent"
        />
      </form>
      <Results q={query} />
    </>
  );
}

export default function SearchPage({
  searchParams,
}: PageProps<'/search'>) {
  return (
    <div className="mx-auto max-w-[840px] px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
      <PageIntro title="통합 검색" />
      <Suspense
        fallback={
          <div className="mt-8 space-y-4">
            <div className="h-12 animate-pulse rounded-[10px] bg-surface-alt" />
            <div className="h-20 animate-pulse rounded-xl bg-surface-alt" />
            <div className="h-20 animate-pulse rounded-xl bg-surface-alt" />
          </div>
        }
      >
        <SearchResults searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
