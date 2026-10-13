import Link from 'next/link';
import { serviceLinks } from '@/lib/nav';

const DESCRIPTIONS: Record<string, string> = {
  '/services/audit': '법정감사·임의감사와 내부회계관리제도 구축 자문',
  '/services/tax': '법인세·부가세 신고부터 세무조사 대응까지',
  '/services/venture': '벤처 인증, 스톡옵션, 투자 유치 실사 지원',
  '/services/succession': '가업승계 플랜과 상속·증여세 절세 설계',
};

// Asymmetric bento: row1 4+2, row2 2+4 (md:grid-cols-6). `wide` marks the hero tiles.
const SPAN: Record<string, { span: string; wide: boolean }> = {
  '/services/audit': { span: 'md:col-span-4', wide: true },
  '/services/tax': { span: 'md:col-span-2', wide: false },
  '/services/venture': { span: 'md:col-span-2', wide: false },
  '/services/succession': { span: 'md:col-span-4', wide: true },
};
const FALLBACK = { span: 'md:col-span-2', wide: false };

export function ServicesGrid() {
  return (
    <section className="mx-auto max-w-[1240px] px-5 py-16 sm:px-8 sm:py-24 lg:px-10">
      <p className="text-sm font-semibold tracking-widest text-accent">
        CORE SERVICES
      </p>
      <h2 className="mt-2.5 text-2xl font-bold tracking-[-0.025em] text-ink-primary sm:text-3xl">
        핵심 업무 영역
      </h2>

      <ul className="mt-10 grid gap-4 md:grid-cols-6">
        {serviceLinks.map((service) => {
          const { span, wide } = SPAN[service.href] ?? FALLBACK;
          return (
            <li key={service.href} className={span}>
              <Link
                href={service.href}
                className={`group flex h-full flex-col rounded-2xl border border-border-sub p-6 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:border-border-main hover:shadow-[0_10px_25px_-5px_rgba(15,23,42,0.08)] shadow-[0_1px_3px_rgba(15,23,42,0.04)] ${
                  wide
                    ? 'min-h-[220px] bg-surface md:p-8'
                    : 'min-h-[160px] border-l-4 border-l-gold bg-surface-alt'
                }`}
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
          );
        })}
      </ul>
    </section>
  );
}
