import { pageMetadata } from '@/lib/seo';
import type { Metadata } from 'next';
import { Suspense } from 'react';
import { ContactForm } from '@/components/contact/ContactForm';
import { PageIntro } from '@/components/ui/PageIntro';
import { companyInfo } from '@/lib/nav';
import { contactField } from '@/lib/contact-validation';

export const metadata: Metadata = {
  ...pageMetadata('상담 문의', '회계감사, 세무, 스타트업 및 가업승계 상담을 요청하세요. 문의 분야와 연락처를 남기고 담당 전문가의 안내를 받아보세요.', '/contact'),
};

async function ContactFormLoader({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { field } = await searchParams;
  const initialField = contactField(field);
  return <ContactForm key={initialField} initialField={initialField} siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY} />;
}

export default function ContactPage({
  searchParams,
}: PageProps<'/contact'>) {
  return (
    <div className="mx-auto max-w-[1240px] px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
      <PageIntro
        title="상담 문의"
        lead="간단한 정보만 남겨주시면 담당 분야 전문가가 직접 연락드립니다."
      />

      <div className="mt-10 grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:gap-10">
        <div className="rounded-2xl border border-border-sub bg-surface p-6 sm:p-8">
          <Suspense fallback={<div className="h-96 animate-pulse rounded-[10px] bg-surface-alt" />}>
            <ContactFormLoader searchParams={searchParams} />
          </Suspense>
        </div>

        <div className="flex flex-col gap-4">
          <div className="rounded-2xl border border-border-sub bg-surface p-5">
            <p className="text-sm font-medium text-ink-muted">대표전화</p>
            <p className="mt-1 font-semibold text-ink-primary">{companyInfo.tel}</p>
          </div>
          <div className="rounded-2xl border border-border-sub bg-surface p-5">
            <p className="text-sm font-medium text-ink-muted">이메일</p>
            <p className="mt-1 font-semibold text-ink-primary">{companyInfo.email}</p>
          </div>
          <div className="rounded-2xl border border-border-sub bg-surface p-5">
            <p className="text-sm font-medium text-ink-muted">주소</p>
            <p className="mt-1 font-semibold text-ink-primary">{companyInfo.address}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
