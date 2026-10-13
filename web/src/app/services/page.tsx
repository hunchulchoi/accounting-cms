import type { Metadata } from 'next';
import Link from 'next/link';
import { PageIntro } from '@/components/ui/PageIntro';
import { SERVICES } from '@/lib/content';
import { DOMAIN_BADGE_CLASS, DOMAIN_LABELS } from '@/lib/domains';

export const metadata: Metadata = {
  title: '업무 영역',
  alternates: { canonical: '/services' },
};

export default function ServicesPage() {
  return (
    <div className="mx-auto max-w-[1240px] px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
      <PageIntro
        title="업무 영역"
        lead="회계감사부터 가업승계까지, 각 분야 전문가가 책임지는 4대 핵심 서비스입니다."
      />

      <ul className="mt-10 space-y-5">
        {SERVICES.map((service, index) => (
          <li key={service.slug}>
            <Link
              href={`/services/${service.slug}`}
              className={`group flex flex-col gap-4 rounded-2xl border border-border-sub bg-surface p-6 shadow-[0_1px_3px_rgba(15,23,42,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:border-border-main hover:shadow-[0_10px_25px_-5px_rgba(15,23,42,0.08)] sm:flex-row sm:items-center sm:gap-8 sm:p-8 ${
                index % 2 === 1 ? 'sm:flex-row-reverse' : ''
              }`}
            >
              <span
                className={`inline-flex w-fit shrink-0 items-center rounded-md border px-2 py-0.5 text-xs font-medium ${DOMAIN_BADGE_CLASS[service.slug]}`}
              >
                {DOMAIN_LABELS[service.slug]}
              </span>
              <div className="flex-1">
                <h2 className="text-xl font-semibold text-ink-primary">
                  {service.title}
                </h2>
                <p className="mt-2 text-sm leading-[1.5] text-ink-muted">
                  {service.summary}
                </p>
                <span className="mt-4 inline-block text-sm font-medium text-accent">
                  상세 보기 →
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
