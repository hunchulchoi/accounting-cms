import Link from 'next/link';
import { ctaItem } from '@/lib/nav';

export function Hero() {
  return (
    <section className="bg-primary text-ink-inverse">
      <div className="mx-auto max-w-[1240px] px-5 py-24 sm:px-8 sm:py-32 lg:px-10">
        <p className="text-sm font-semibold tracking-widest text-gold-soft">
          HORIZON TRUST
        </p>
        <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-[1.2] tracking-[-0.03em] sm:text-5xl">
          지평선 너머의 확신,
          <br />
          기업 재무의 든든한 파트너
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-[1.6] text-ink-inverse/75">
          회계감사부터 세무조사 대응, M&A 실사까지 — 출신이 다른 전문가들이
          데이터로 증명하는 자문을 제공합니다.
        </p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Link
            href={ctaItem.href}
            className="inline-flex h-12 items-center justify-center rounded-[10px] bg-accent px-8 text-base font-semibold text-white transition-all duration-200 hover:bg-accent-hover"
          >
            {ctaItem.label}
          </Link>
          <Link
            href="/services"
            className="inline-flex h-12 items-center justify-center rounded-[10px] border border-white/25 px-8 text-base font-semibold text-ink-inverse transition-colors hover:bg-white/10"
          >
            업무 영역 보기
          </Link>
        </div>
      </div>
    </section>
  );
}
