import { pageMetadata } from '@/lib/seo';
import type { Metadata } from 'next';
import Image from 'next/image';
import { HistoryTimeline } from '@/components/about/HistoryTimeline';
import { PageIntro } from '@/components/ui/PageIntro';
import { ABOUT } from '@/lib/content';
import { companyInfo } from '@/lib/nav';

export const metadata: Metadata = {
  ...pageMetadata('법인 소개', '회계법인의 미션과 핵심 가치, 대표 인사말과 연혁을 소개합니다. 기업과 함께 성장하는 전문가의 철학과 오시는 길을 확인하세요.', '/about'),
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-[840px] px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
      <PageIntro title="법인 소개" />

      {/* 인사말 */}
      <section id="greeting" className="mt-10">
        <h2 className="text-2xl font-semibold tracking-[-0.02em] text-ink-primary">
          {ABOUT.greeting.title}
        </h2>
        <div className="mt-4 grid gap-6 rounded-2xl border border-border-sub bg-surface p-6 sm:grid-cols-[220px_1fr] sm:items-center sm:p-8">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-surface-alt">
            <Image
              src="/images/ceo-greeting.webp"
              alt="대표이사 인사말 프로필"
              fill
              sizes="(min-width: 640px) 220px, 100vw"
              className="object-cover"
              priority
            />
          </div>
          <blockquote className="flex flex-col justify-between">
            <p className="text-lg leading-[1.7] text-ink-secondary sm:text-xl">
              {ABOUT.greeting.body}
            </p>
            <footer className="mt-6 text-sm font-semibold text-ink-primary">
              — {ABOUT.greeting.author}
            </footer>
          </blockquote>
        </div>
      </section>

      {/* 미션 & 핵심 가치 */}
      <section id="mission" className="mt-12">
        <h2 className="text-2xl font-semibold tracking-[-0.02em] text-ink-primary">
          미션 & 핵심 가치
        </h2>
        <p className="mt-4 text-lg font-medium text-accent">{ABOUT.mission}</p>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2">
          {ABOUT.values.map((v, index) => (
            <li
              key={v.title}
              className={`rounded-2xl border border-border-sub bg-surface p-5 ${
                index === 0
                  ? 'border-l-4 border-l-gold sm:col-span-2'
                  : ''
              }`}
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
