import Link from 'next/link';
import { serviceLinks } from '@/lib/nav';

const DESCRIPTIONS: Record<string, string> = {
  '/services/audit': '법정감사·임의감사와 내부회계관리제도 구축 자문',
  '/services/tax': '법인세·부가세 신고부터 세무조사 대응까지',
  '/services/venture': '벤처 인증, 스톡옵션, 투자 유치 실사 지원',
  '/services/succession': '가업승계 플랜과 상속·증여세 절세 설계',
};

export function ServicesGrid() {
  return (
    <section className="mx-auto max-w-[1240px] px-5 py-12 sm:px-8 sm:py-16 lg:px-10">
      <p className="text-sm font-semibold tracking-widest text-accent">
        CORE SERVICES
      </p>
      <h2 className="mt-2.5 text-2xl font-bold tracking-[-0.025em] text-ink-primary sm:text-3xl">
        핵심 업무 영역
      </h2>

      <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {serviceLinks.map((service) => (
          <li key={service.href}>
            <Link
              href={service.href}
              className="group flex h-full min-h-[180px] flex-col rounded-2xl border border-border-sub bg-surface p-6 shadow-[0_1px_3px_rgba(15,23,42,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:border-border-main hover:shadow-[0_10px_25px_-5px_rgba(15,23,42,0.08)]"
            >
              <h3 className="text-lg font-semibold text-ink-primary">
                {service.label}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-[1.5] text-ink-muted">
                {DESCRIPTIONS[service.href]}
              </p>
              <span className="mt-4 text-sm font-medium text-accent">
                자세히 보기 →
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
