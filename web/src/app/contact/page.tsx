import type { Metadata } from 'next';
import { Suspense } from 'react';
import { ContactForm } from '@/components/contact/ContactForm';
import { companyInfo } from '@/lib/nav';
import { DOMAIN_LABELS } from '@/lib/domains';

export const metadata: Metadata = {
  title: '상담 문의',
  alternates: { canonical: '/contact' },
};

async function ContactFormLoader({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { field } = await searchParams;
  const initialField =
    typeof field === 'string' && field in DOMAIN_LABELS ? field : 'general';
  return <ContactForm initialField={initialField} />;
}

export default function ContactPage({
  searchParams,
}: PageProps<'/contact'>) {
  return (
    <div className="mx-auto max-w-[840px] px-5 py-10 sm:px-8 sm:py-12 lg:px-10 lg:py-14">
      <h1 className="text-3xl font-bold tracking-[-0.025em] text-ink-primary">
        상담 문의
      </h1>
      <p className="mt-3 text-base text-ink-secondary">
        간단한 정보만 남겨주시면 담당 분야 전문가가 직접 연락드립니다.
      </p>

      <div className="mt-8 rounded-2xl border border-border-sub bg-surface p-6 sm:p-8">
        <Suspense fallback={<div className="h-96 animate-pulse rounded-[10px] bg-surface-alt" />}>
          <ContactFormLoader searchParams={searchParams} />
        </Suspense>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-border-sub bg-surface p-5">
          <p className="text-sm font-medium text-ink-muted">대표전화</p>
          <p className="mt-1 font-semibold text-ink-primary">{companyInfo.tel}</p>
        </div>
        <div className="rounded-2xl border border-border-sub bg-surface p-5">
          <p className="text-sm font-medium text-ink-muted">이메일</p>
          <p className="mt-1 font-semibold text-ink-primary">{companyInfo.email}</p>
        </div>
      </div>
    </div>
  );
}
