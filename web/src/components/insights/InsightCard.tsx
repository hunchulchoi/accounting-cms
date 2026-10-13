import Link from 'next/link';
import Image from 'next/image';
import type { InsightSummary } from '@/lib/strapi';
import { DOMAIN_BADGE_CLASS, DOMAIN_LABELS } from '@/lib/domains';

export const formatDate = (iso: string | null): string =>
  iso ? iso.slice(0, 10).replaceAll('-', '.') : '';

export function InsightCard({
  post,
  featured = false,
}: {
  post: InsightSummary;
  featured?: boolean;
}) {
  const badgeClass = DOMAIN_BADGE_CLASS[post.category] ?? DOMAIN_BADGE_CLASS.general;
  const badgeLabel = DOMAIN_LABELS[post.category] ?? post.category;

  return (
    <Link
      href={`/insights/${post.slug}`}
      className={`group flex h-full flex-col overflow-hidden rounded-2xl border border-border-sub bg-surface shadow-[0_1px_3px_rgba(15,23,42,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:border-border-main hover:shadow-[0_10px_25px_-5px_rgba(15,23,42,0.08)] ${
        featured ? 'lg:flex-row' : ''
      }`}
    >
      <div
        className={`relative aspect-video w-full bg-surface-alt ${
          featured ? 'lg:aspect-auto lg:min-h-[280px] lg:w-1/2 lg:shrink-0' : ''
        }`}
      >
        {post.thumbnailUrl ? (
          <Image
            src={post.thumbnailUrl}
            alt=""
            fill
            sizes={
              featured
                ? '(min-width: 1024px) 66vw, 100vw'
                : '(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw'
            }
            className="object-cover"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-ink-muted/40">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <rect x="3" y="3" width="18" height="18" rx="2" />
              <circle cx="9" cy="9" r="2" />
              <path d="m21 15-3.5-3.5L9 20" />
            </svg>
          </div>
        )}
      </div>
      <div
        className={`flex flex-1 flex-col p-5 ${
          featured ? 'lg:justify-center lg:p-8' : ''
        }`}
      >
        <span
          className={`inline-flex w-fit items-center rounded-md border px-2 py-0.5 text-xs font-medium ${badgeClass}`}
        >
          {badgeLabel}
        </span>
        <h3
          className={`mt-3 line-clamp-2 font-semibold leading-snug text-ink-primary ${
            featured ? 'text-lg lg:text-2xl' : 'text-base'
          }`}
        >
          {post.title}
        </h3>
        {post.excerpt && (
          <p className="mt-2 line-clamp-3 flex-1 text-sm leading-[1.5] text-ink-muted">
            {post.excerpt}
          </p>
        )}
        <p className="mt-4 text-xs text-ink-muted">
          {post.authorName && <span className="mr-2">{post.authorName}</span>}
          {formatDate(post.publishedAt)}
        </p>
      </div>
    </Link>
  );
}
