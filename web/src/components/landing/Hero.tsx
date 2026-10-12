import Link from 'next/link';
import { ctaItem } from '@/lib/nav';

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-primary text-ink-inverse">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-56 h-[34rem] w-[34rem] rounded-full border border-white/[0.08] sm:right-[-8rem] sm:top-[-22rem]"
      />
      <div className="mx-auto grid max-w-[1240px] items-center gap-12 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:px-10 lg:py-24">
        <div className="relative">
          <p className="flex items-center gap-3 text-xs font-semibold tracking-[0.2em] text-gold-soft sm:text-sm">
            <span aria-hidden="true" className="h-px w-8 bg-gold-soft" />
            HORIZON TRUST
          </p>
          <h1 className="mt-6 max-w-2xl text-[2.5rem] font-bold leading-[1.2] tracking-[-0.035em] sm:text-5xl lg:text-[3.5rem]">
            지평선 너머의 확신,
            <br />
            기업 재무의 든든한 파트너
          </h1>
          <p className="mt-6 max-w-xl text-base leading-[1.75] text-white/80 sm:text-lg">
            회계감사부터 세무조사 대응, M&amp;A 실사까지. 각 분야 전문가가
            복잡한 재무 과제를 명확한 해답으로 연결합니다.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href={ctaItem.href}
              className="inline-flex h-12 items-center justify-center rounded-[10px] bg-accent px-7 text-base font-semibold text-white transition-colors hover:bg-accent-hover"
            >
              {ctaItem.label}
            </Link>
            <Link
              href="/services"
              className="inline-flex h-12 items-center justify-center rounded-[10px] border border-white/30 px-7 text-base font-semibold text-ink-inverse transition-colors hover:bg-white/10"
            >
              업무 영역 보기
            </Link>
          </div>
          <p className="mt-6 text-sm text-white/65">
            감사 · 세무 · 재무자문 분야별 전문가와 함께합니다
          </p>
        </div>

        <div className="relative rounded-2xl border border-white/15 bg-white/[0.06] p-5 shadow-[0_24px_64px_-32px_rgba(0,0,0,0.55)] backdrop-blur-sm sm:p-7">
          <div className="flex items-start justify-between gap-4 border-b border-white/15 pb-5">
            <div>
              <p className="text-xs font-semibold tracking-[0.16em] text-gold-soft">
                ADVISORY, WITH CLARITY
              </p>
              <h2 className="mt-2 text-xl font-semibold tracking-[-0.02em] sm:text-2xl">
                필요한 순간, 정확한 자문
              </h2>
            </div>
            <span aria-hidden="true" className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/20 text-gold-soft">
              ↗
            </span>
          </div>
          <ul className="divide-y divide-white/10">
            <li className="flex items-center gap-4 py-5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-sm font-semibold text-gold-soft">01</span>
              <div>
                <h3 className="font-semibold">회계감사</h3>
                <p className="mt-1 text-sm text-white/65">신뢰할 수 있는 재무 정보와 내부통제</p>
              </div>
            </li>
            <li className="flex items-center gap-4 py-5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-sm font-semibold text-gold-soft">02</span>
              <div>
                <h3 className="font-semibold">세무자문</h3>
                <p className="mt-1 text-sm text-white/65">신고부터 세무 이슈 대응까지</p>
              </div>
            </li>
            <li className="flex items-center gap-4 pt-5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-sm font-semibold text-gold-soft">03</span>
              <div>
                <h3 className="font-semibold">재무자문</h3>
                <p className="mt-1 text-sm text-white/65">기업 가치와 성장 기회를 함께 검토</p>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
