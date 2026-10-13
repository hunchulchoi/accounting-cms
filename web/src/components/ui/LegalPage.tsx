import type { ReactNode } from 'react';
import Link from 'next/link';
import { PageIntro } from './PageIntro';

export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return <div className="mx-auto max-w-[840px] px-5 py-12 sm:px-8 lg:px-10">
    <PageIntro title={title} lead="웹사이트 이용과 상담 신청에 관한 안내입니다." />
    <article className="mt-8 space-y-8 rounded-2xl border border-border-sub bg-surface p-6 text-base leading-relaxed text-ink-secondary sm:p-8 [&_h2]:mb-3 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-ink-primary [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5 [&_a]:text-accent [&_a]:underline [&_a]:underline-offset-4">
      {children}
      <p className="border-t border-border-sub pt-5 text-sm text-ink-muted">시행일: 2026년 10월 13일</p>
    </article>
    <Link href="/contact" className="mt-6 inline-flex min-h-12 items-center rounded-[10px] bg-primary px-6 font-medium text-white">상담 문의</Link>
  </div>;
}
