import type { Metadata } from 'next';
import { HistoryTimeline } from '@/components/about/HistoryTimeline';
import { ABOUT } from '@/lib/content';
import { companyInfo } from '@/lib/nav';

export const metadata: Metadata = {
  title: '법인 소개',
  alternates: { canonical: '/about' },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-[840px] px-5 py-10 sm:px-8 sm:py-12 lg:px-10 lg:py-14">
      <h1 className="text-3xl font-bold tracking-[-0.025em] text-ink-primary">
        법인 소개
      </h1>

      {/* 인사말 */}
      <section id="greeting" className="mt-10">
        <h2 className="text-2xl font-semibold tracking-[-0.02em] text-ink-primary">
          {ABOUT.greeting.title}
        </h2>
        <blockquote className="mt-4 rounded-2xl border border-border-sub bg-surface p-6">
          <p className="text-base leading-[1.65] text-ink-secondary">
            {ABOUT.greeting.body}
          </p>
          <footer className="mt-4 text-sm font-medium text-ink-muted">
            — {ABOUT.greeting.author}
          </footer>
        </blockquote>
      </section>

      {/* 미션 & 핵심 가치 */}
      <section id="mission" className="mt-12">
        <h2 className="text-2xl font-semibold tracking-[-0.02em] text-ink-primary">
          미션 & 핵심 가치
        </h2>
        <p className="mt-4 text-lg font-medium text-accent">{ABOUT.mission}</p>
        <ul className="mt-6 grid gap-4 sm:grid-cols-3">
          {ABOUT.values.map((v) => (
            <li
              key={v.title}
              className="rounded-2xl border border-border-sub bg-surface p-5"
            >
              <h3 className="font-semibold text-ink-primary">{v.title}</h3>
              <p className="mt-2 text-sm leading-[1.5] text-ink-muted">
                {v.description}
              </p>
            </li>
          ))}
        </ul>
      </section>

      {/* 연혁 */}
      <section id="history" className="mt-12">
        <h2 className="text-2xl font-semibold tracking-[-0.02em] text-ink-primary">
          연혁
        </h2>
        <div className="mt-6">
          <HistoryTimeline />
        </div>
      </section>

      {/* 오시는 길 */}
      <section id="location" className="mt-12">
        <h2 className="text-2xl font-semibold tracking-[-0.02em] text-ink-primary">
          오시는 길
        </h2>
        <div className="mt-4 rounded-2xl border border-border-sub bg-surface p-6">
          <dl className="space-y-2 text-sm">
            <div className="flex gap-3">
              <dt className="w-20 shrink-0 font-medium text-ink-muted">주소</dt>
              <dd className="text-ink-secondary">{companyInfo.address}</dd>
            </div>
            <div className="flex gap-3">
              <dt className="w-20 shrink-0 font-medium text-ink-muted">대표전화</dt>
              <dd className="text-ink-secondary">{companyInfo.tel}</dd>
            </div>
            <div className="flex gap-3">
              <dt className="w-20 shrink-0 font-medium text-ink-muted">이메일</dt>
              <dd className="text-ink-secondary">{companyInfo.email}</dd>
            </div>
          </dl>
        </div>
      </section>
    </div>
  );
}
