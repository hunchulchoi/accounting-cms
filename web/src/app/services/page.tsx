import type { Metadata } from 'next';
import Link from 'next/link';
import { SERVICES } from '@/lib/content';
import { DOMAIN_BADGE_CLASS, DOMAIN_LABELS } from '@/lib/domains';

export const metadata: Metadata = {
  title: '업무 영역',
  alternates: { canonical: '/services' },
};

export default function ServicesPage() {
  return (
    <div className="mx-auto max-w-[1240px] px-5 py-10 sm:px-8 sm:py-12 lg:px-10 lg:py-14">
      <h1 className="text-3xl font-bold tracking-[-0.025em] text-ink-primary">
        업무 영역
      </h1>
      <p className="mt-3 max-w-2xl text-base text-ink-secondary">
        회계감사부터 가업승계까지, 각 분야 전문가가 책임지는 4대 핵심 서비스입니다.
      </p>

      <ul className="mt-8 grid gap-5 sm:grid-cols-2">
        {SERVICES.map((service) => (
          <li key={service.slug}>
            <Link
              href={`/services/${service.slug}`}
              className="group flex h-full flex-col rounded-2xl border border-border-sub bg-surface p-7 shadow-[0_1px_3px_rgba(15,23,42,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:border-border-main hover:shadow-[0_10px_25px_-5px_rgba(15,23,42,0.08)]"
            >
              <span
                className={`inline-flex w-fit items-center rounded-md border px-2 py-0.5 text-xs font-medium ${DOMAIN_BADGE_CLASS[service.slug]}`}
              >
                {DOMAIN_LABELS[service.slug]}
              </span>
              <h2 className="mt-4 text-xl font-semibold text-ink-primary">
                {service.title}
              </h2>
              <p className="mt-2 flex-1 text-sm leading-[1.5] text-ink-muted">
                {service.summary}
              </p>
              <span className="mt-5 text-sm font-medium text-accent">
                상세 보기 →
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
