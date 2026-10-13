import { pageMetadata } from '@/lib/seo';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import { cacheLife, cacheTag } from 'next/cache';
import { fetchInsight } from '@/lib/strapi';
import { DOMAIN_BADGE_CLASS, DOMAIN_LABELS } from '@/lib/domains';
import { formatDate } from '@/components/insights/InsightCard';
import { ctaItem } from '@/lib/nav';
import { DEMO_INSIGHTS } from '@/lib/content';
import { sanitizeRichText } from '@/lib/html-safety';

async function getInsight(slug: string) {
  'use cache';
  cacheTag('insights');
  cacheLife('minutes');
  const fetched = await fetchInsight(slug);
  if (fetched) return fetched;
  const fallback = DEMO_INSIGHTS.find((item) => item.slug === slug);
  return fallback ?? null;
}

export async function generateMetadata({
  params,
}: PageProps<'/insights/[slug]'>): Promise<Metadata> {
  const { slug } = await params;
  const post = await getInsight(slug);
  if (!post) notFound();
  const description = post.excerpt || `${post.title} — 회계·세무 전문가의 실무 칼럼과 리포트입니다.`;
  const path = `/insights/${slug}`;
  const base = pageMetadata(post.title, description, path, `${path}/opengraph-image`);
  return {
    ...base,
    openGraph: {
      ...base.openGraph,
      type: 'article',
      publishedTime: post.publishedAt ?? undefined,
    },
  };
}

async function InsightDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getInsight(slug);
  if (!post) notFound();

  const badgeClass = DOMAIN_BADGE_CLASS[post.category] ?? DOMAIN_BADGE_CLASS.general;
  const badgeLabel = DOMAIN_LABELS[post.category] ?? post.category;

  return (
    <article className="mx-auto max-w-[840px] px-5 py-16 sm:px-8 lg:px-10">
      <Link href="/insights" className="text-sm font-medium text-accent hover:underline">
        ← 인사이트 목록
      </Link>

      <header className="mt-6 border-b border-border-sub pb-8">
        <div className="flex flex-wrap items-center gap-2">
          <span className={`inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-semibold ${badgeClass}`}>
            {badgeLabel}
          </span>
          <span className="text-xs text-ink-muted">칼럼 & 리포트</span>
        </div>
        <h1 className="mt-4 text-3xl font-bold leading-[1.3] tracking-[-0.025em] text-ink-primary sm:text-4xl">
          {post.title}
        </h1>
        {post.excerpt && (
          <p className="mt-4 text-lg leading-[1.6] text-ink-secondary">
            {post.excerpt}
          </p>
        )}
        <div className="mt-6 flex items-center justify-between border-t border-border-sub/60 pt-4 text-sm text-ink-muted">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent-soft text-sm font-semibold text-accent">
              {post.authorName ? post.authorName.slice(0, 1) : '회'}
            </div>
            <div>
              <p className="font-medium text-ink-primary">{post.authorName ?? 'Horizon Trust 회계연구소'}</p>
              <p className="text-xs text-ink-muted">{formatDate(post.publishedAt)} · 전문 리포트</p>
            </div>
          </div>
        </div>
      </header>

      <div className="relative mt-8 aspect-video w-full overflow-hidden rounded-2xl bg-surface-alt shadow-[0_4px_20px_-4px_rgba(15,23,42,0.08)]">
        <Image
          src={post.thumbnailUrl ?? '/images/advisory-office-v2.webp'}
          alt={post.title}
          fill
          sizes="(max-width: 840px) 100vw, 840px"
          className="object-cover"
          priority
        />
        {!post.thumbnailUrl && (
          <span className="absolute bottom-3 left-3 rounded-md bg-surface/90 backdrop-blur px-2.5 py-1 text-xs font-medium text-ink-secondary shadow-sm">
            데모 대표 이미지
          </span>
        )}
      </div>

      {post.content && (
        <div
          className="prose mt-12 max-w-none text-base leading-[1.8] text-ink-primary [&_h2]:mt-12 [&_h2]:border-b [&_h2]:border-border-sub [&_h2]:pb-3 [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:tracking-tight [&_h3]:mt-8 [&_h3]:text-xl [&_h3]:font-semibold [&_p]:mb-6 [&_ul]:mb-6 [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:mb-6 [&_ol]:list-decimal [&_ol]:pl-6 [&_a]:text-accent [&_a]:underline [&_blockquote]:border-l-4 [&_blockquote]:border-accent [&_blockquote]:bg-surface-alt [&_blockquote]:p-4 [&_blockquote]:rounded-r-xl [&_blockquote]:text-ink-secondary [&_img]:rounded-xl [&_img]:shadow-md"
          dangerouslySetInnerHTML={{ __html: sanitizeRichText(post.content) }}
        />
      )}

      {/* Author Bio Card */}
      <div className="mt-14 flex items-start gap-4 rounded-2xl border border-border-sub bg-surface-alt p-6 sm:p-7">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-accent text-lg font-bold text-white shadow-sm">
          {post.authorName ? post.authorName.slice(0, 1) : 'H'}
        </div>
        <div className="flex-1">
          <p className="text-xs font-semibold tracking-wider text-accent">WRITTEN BY</p>
          <h4 className="mt-1 text-base font-bold text-ink-primary">{post.authorName ?? 'Horizon Trust 회계연구소'}</h4>
          <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
            Horizon Trust의 {badgeLabel} 전문 연구진이 작성한 공인 분석 리포트입니다. 기업 환경 및 세법 개정에 따른 정확한 실무 조언을 제공합니다.
          </p>
        </div>
      </div>

      <div className="mt-16 rounded-2xl bg-primary p-6 text-center sm:p-8">
        <p className="text-base font-medium text-ink-inverse">
          이 주제에 대해 전문가 상담이 필요하신가요?
        </p>
        <Link
          href={`${ctaItem.href}?field=${post.category}`}
          className="mt-4 inline-flex h-12 items-center rounded-[10px] bg-accent px-8 text-base font-semibold text-white transition-colors hover:bg-accent-hover"
        >
          {badgeLabel} {ctaItem.label}하기
        </Link>
      </div>
    </article>
  );
}

export default function InsightDetailPage({
  params,
}: PageProps<'/insights/[slug]'>) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-[840px] px-5 py-16 sm:px-8 lg:px-10">
          <div className="h-10 w-2/3 animate-pulse rounded-[10px] bg-surface-alt" />
          <div className="mt-8 aspect-video animate-pulse rounded-2xl bg-surface-alt" />
        </div>
      }
    >
      <InsightDetail params={params} />
    </Suspense>
  );
}
