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

async function getInsight(slug: string) {
  'use cache';
  cacheTag('insights');
  cacheLife('minutes');
  return fetchInsight(slug);
}

export async function generateMetadata({
  params,
}: PageProps<'/insights/[slug]'>): Promise<Metadata> {
  const { slug } = await params;
  const post = await getInsight(slug);
  if (!post) notFound();
  return {
    title: post.title,
    description: post.excerpt ?? undefined,
    alternates: { canonical: `/insights/${slug}` },
    openGraph: {
      title: post.title,
      description: post.excerpt ?? undefined,
      type: 'article',
      publishedTime: post.publishedAt ?? undefined,
      images: post.thumbnailUrl ? [post.thumbnailUrl] : undefined,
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

      <header className="mt-5">
        <span className={`inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-medium ${badgeClass}`}>
          {badgeLabel}
        </span>
        <h1 className="mt-3 text-3xl font-bold leading-[1.25] tracking-[-0.025em] text-ink-primary sm:text-4xl">
          {post.title}
        </h1>
        <p className="mt-2.5 text-sm text-ink-muted">
          {post.authorName && <span className="mr-2">{post.authorName}</span>}
          {formatDate(post.publishedAt)}
        </p>
      </header>

      {post.thumbnailUrl && (
        <div className="relative mt-8 aspect-video w-full overflow-hidden rounded-2xl bg-surface-alt">
          <Image src={post.thumbnailUrl} alt="" fill sizes="840px" className="object-cover" priority />
        </div>
      )}

      {post.content && (
        <div
          className="prose mt-10 max-w-none text-base leading-[1.65] text-ink-primary [&_h2]:mt-10 [&_h2]:text-2xl [&_h2]:font-semibold [&_h3]:mt-8 [&_h3]:text-xl [&_h3]:font-semibold [&_p]:mb-5 [&_ul]:mb-5 [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:mb-5 [&_ol]:list-decimal [&_ol]:pl-6 [&_a]:text-accent [&_a]:underline [&_blockquote]:border-l-4 [&_blockquote]:border-border-main [&_blockquote]:pl-4 [&_blockquote]:text-ink-muted [&_img]:rounded-xl"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />
      )}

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
