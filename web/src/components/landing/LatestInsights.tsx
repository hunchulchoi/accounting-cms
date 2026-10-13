import Link from 'next/link';
import { cacheLife, cacheTag } from 'next/cache';
import { fetchLatestInsights } from '@/lib/strapi';
import { InsightCard } from '@/components/insights/InsightCard';

export async function LatestInsights() {
  'use cache';
  cacheTag('insights');
  cacheLife('minutes');

  const insights = await fetchLatestInsights(3);
  if (insights.length === 0) return null;

  const [featured, ...rest] = insights;

  return (
    <section className="mx-auto max-w-[1240px] px-5 py-16 sm:px-8 sm:py-24 lg:px-10">
      <div className="flex items-end justify-between">
        <div>
          <p className="text-sm font-semibold tracking-widest text-accent">
            INSIGHTS
          </p>
          <h2 className="mt-2.5 text-2xl font-bold tracking-[-0.025em] text-ink-primary sm:text-3xl">
            최신 인사이트
          </h2>
        </div>
        <Link
          href="/insights"
          className="hidden shrink-0 text-sm font-medium text-accent hover:underline sm:block"
        >
          전체 보기 →
        </Link>
      </div>

      {insights.length === 1 ? (
        <ul className="mt-10">
          <li>
            <InsightCard post={featured} featured />
          </li>
        </ul>
      ) : (
        <ul className="mt-10 grid gap-5 lg:grid-cols-[1.4fr_1fr]">
          <li>
            <InsightCard post={featured} featured />
          </li>
          <li className="flex flex-col gap-5">
            {rest.map((post) => (
              <InsightCard key={post.documentId} post={post} />
            ))}
          </li>
        </ul>
      )}

      <Link
        href="/insights"
        className="mt-8 inline-flex h-11 items-center text-sm font-medium text-accent hover:underline sm:hidden"
      >
        전체 보기 →
      </Link>
    </section>
  );
}
