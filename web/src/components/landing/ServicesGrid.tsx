import Link from 'next/link';
import Image from 'next/image';
import { serviceLinks } from '@/lib/nav';

const DETAILS: Record<string, { number: string; description: string; tags: string[]; image?: string; alt?: string }> = {
  '/services/audit': { number: '01', description: '기업의 숫자에 신뢰를 더합니다.', tags: ['회계감사', '내부회계', '기업가치평가'], image: '/images/hero-advisory.webp', alt: '가상의 전문가들이 재무 자료를 검토하는 자문 미팅' },
  '/services/tax': { number: '02', description: '복잡한 세무 이슈를 명확한 전략으로.', tags: ['세무신고', '세무조사 대응', '조세불복'] },
  '/services/venture': { number: '03', description: '시작부터 다음 투자 라운드까지.', tags: ['벤처 인증', '스톡옵션', '투자 실사'] },
  '/services/succession': { number: '04', description: '오랜 시간 쌓아온 가치를 이어갑니다.', tags: ['가업승계', '상속·증여', '지분 설계'], image: '/images/advisory-office-v2.webp', alt: '가업승계 상담을 위한 가상의 차분한 회의 공간' },
};
const SPAN: Record<string, string> = {
  '/services/audit': 'md:col-span-4',
  '/services/tax': 'md:col-span-2',
  '/services/venture': 'md:col-span-2',
  '/services/succession': 'md:col-span-4',
};

export function ServicesGrid() {
  return (
    <section className="mx-auto max-w-[1240px] px-5 py-16 sm:px-8 sm:py-24 lg:px-10">
      <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold tracking-[0.16em] text-gold">우리의 전문 분야</p>
          <h2 className="mt-4 text-3xl font-bold leading-[1.3] tracking-[-0.035em] text-primary sm:text-4xl">기업의 모든 단계에,<br />필요한 전문성을.</h2>
        </div>
        <p className="max-w-xs text-sm leading-[1.75] text-ink-secondary">일상적인 세무 관리부터 기업의 미래를 결정하는 과제까지. 상황에 맞는 해답을 함께 찾습니다.</p>
      </div>
      <ul className="mt-10 grid gap-4 md:grid-cols-6">
        {serviceLinks.map((service) => {
          const detail = DETAILS[service.href];
          if (!detail) return null;
          const photographic = Boolean(detail.image);
          return (
            <li key={service.href} className={SPAN[service.href] ?? 'md:col-span-2'}>
              <Link href={service.href} className={`group relative flex h-full min-h-[320px] flex-col overflow-hidden rounded-2xl border border-border-sub p-7 shadow-[0_1px_3px_rgba(15,23,42,0.04)] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:border-border-main hover:shadow-[0_10px_25px_-5px_rgba(15,23,42,0.08)] sm:p-8 ${photographic ? 'bg-primary text-white' : 'bg-surface text-primary'}`}>
                {detail.image && (
                  <>
                    <Image src={detail.image} alt={detail.alt ?? ''} fill sizes="(min-width: 1240px) 760px, (min-width: 768px) 65vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.03] motion-reduce:transform-none" />
                    <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-primary via-primary/80 to-primary/20" />
                  </>
                )}
                <div className="relative flex items-center justify-between">
                  <span className={`text-sm font-medium tabular-nums ${photographic ? 'text-white' : 'text-gold'}`}>{detail.number}</span>
                  <span aria-hidden="true" className={`flex h-11 w-11 items-center justify-center rounded-full border text-xl transition-colors ${photographic ? 'border-white/40 group-hover:bg-white/15' : 'border-border-main group-hover:bg-surface-alt'}`}>↗</span>
                </div>
                <div className="relative mt-auto pt-12">
                  <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">{service.label}</h3>
                  <p className={`mt-3 text-sm leading-relaxed ${photographic ? 'text-white' : 'text-ink-secondary'}`}>{detail.description}</p>
                  <ul className={`mt-6 flex flex-wrap gap-x-4 gap-y-2 border-t pt-4 text-xs ${photographic ? 'border-white/30 text-white' : 'border-border-sub text-ink-secondary'}`}>
                    {detail.tags.map((tag) => <li key={tag}>{tag}</li>)}
                  </ul>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
      <p className="mt-4 text-xs text-ink-muted">이미지는 데모를 위해 생성한 가상의 장면입니다.</p>
    </section>
  );
}
