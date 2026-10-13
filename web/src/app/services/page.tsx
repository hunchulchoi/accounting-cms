import { pageMetadata } from '@/lib/seo';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { PageIntro } from '@/components/ui/PageIntro';
import { SERVICES } from '@/lib/content';

export const metadata: Metadata = {
  ...pageMetadata('업무 영역', '회계감사, 세무자문, 스타트업 지원과 가업승계까지. 기업의 단계와 과제에 맞춘 전문 서비스와 진행 절차를 안내합니다.', '/services'),
};

export default function ServicesPage() {
  return (
    <div className="mx-auto max-w-[1240px] px-5 py-10 sm:px-8 sm:py-12 lg:px-10">
      <div className="grid items-center gap-6 border-b border-border-main pb-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
        <div>
          <p className="mb-3 text-xs font-semibold tracking-widest text-gold">기업의 단계에 맞춘 전문 자문</p>
          <PageIntro title="업무 영역" lead="일상적인 세무 관리부터 중요한 경영 결정까지. 필요한 전문성을 한곳에서 연결합니다." />
        </div>
        <figure>
          <div className="relative aspect-[2.4/1] overflow-hidden rounded-2xl bg-surface-alt">
            <Image src="/images/advisory-office-v2.webp" alt="가상의 회계·세무 자문 상담 공간" fill sizes="(min-width: 1240px) 500px, (min-width: 1024px) 40vw, 100vw" className="object-cover" />
          </div>
          <figcaption className="mt-2 text-right text-xs text-ink-muted">AI 생성 · 데모 공간</figcaption>
        </figure>
      </div>
      <ul className="divide-y divide-border-main">
        {SERVICES.map((service, index) => (
          <li key={service.slug}>
            <article className="grid gap-5 py-7 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12 lg:py-8">
              <div className="flex items-start gap-5">
                <span className="pt-1 text-sm font-semibold tabular-nums text-gold">{String(index + 1).padStart(2, '0')}</span>
                <div>
                  <h2 className="text-xl font-semibold tracking-tight text-primary sm:text-2xl">
                    <Link href={`/services/${service.slug}`} className="inline-flex min-h-11 items-center hover:text-accent">{service.title}</Link>
                  </h2>
                  <p className="mt-2 max-w-sm text-sm leading-relaxed text-ink-secondary">{service.summary}</p>
                  <Link href={`/services/${service.slug}`} className="mt-4 inline-flex min-h-11 items-center gap-6 text-sm font-semibold text-accent hover:underline">
                    서비스 자세히 보기 <span aria-hidden="true">↗</span>
                  </Link>
                </div>
              </div>
              <ul className="space-y-3 rounded-2xl border border-border-sub bg-surface p-5 sm:p-6">
                {service.offerings.slice(0, 3).map((offering) => (
                  <li key={offering} className="flex gap-3 text-sm leading-relaxed text-ink-secondary">
                    <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />{offering}
                  </li>
                ))}
              </ul>
            </article>
          </li>
        ))}
      </ul>
      <div className="mt-4 flex flex-col gap-4 rounded-2xl bg-primary p-6 text-white sm:flex-row sm:items-center sm:justify-between">
        <p className="text-base font-medium">어떤 자문이 필요한지 고민되시나요?</p>
        <Link href="/contact" className="btn-cta bg-surface text-primary hover:bg-surface-alt">전문가와 상담하기 <span aria-hidden="true" className="ml-5">↗</span></Link>
      </div>
    </div>
  );
}
