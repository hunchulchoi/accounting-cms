import { cacheLife, cacheTag } from 'next/cache';
import { fetchHistories } from '@/lib/strapi';

export async function HistoryTimeline() {
  'use cache';
  cacheTag('histories');
  cacheLife('minutes');

  const entries = await fetchHistories();
  if (entries.length === 0) {
    return (
      <p className="rounded-2xl border border-dashed border-border-main bg-surface-alt p-8 text-center text-sm text-ink-muted">
        연혁 정보를 준비 중입니다.
      </p>
    );
  }

  return (
    <ol className="relative space-y-8 border-l-2 border-border-sub pl-8">
      {entries.map((entry) => (
        <li key={entry.documentId} className="relative">
          <span
            className={`absolute -left-[41px] top-1 h-4 w-4 rounded-full border-2 ${
              entry.isMajor
                ? 'border-gold bg-gold-soft'
                : 'border-border-main bg-surface'
            }`}
            aria-hidden="true"
          />
          <p
            className={`text-sm font-semibold ${
              entry.isMajor ? 'text-gold' : 'text-ink-muted'
            }`}
          >
            {entry.year}
            {entry.month ? `.${String(entry.month).padStart(2, '0')}` : ''}
            {entry.isMajor && (
              <span className="ml-2 rounded-md bg-gold-soft px-2 py-0.5 text-xs font-medium text-gold">
                주요 성과
              </span>
            )}
          </p>
          <p className="mt-1 text-base text-ink-secondary">{entry.description}</p>
        </li>
      ))}
    </ol>
  );
}
