import Link from 'next/link';
import Image from 'next/image';
import { ctaItem } from '@/lib/nav';

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-primary text-ink-inverse">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-56 h-[34rem] w-[34rem] rounded-full border border-white/[0.08] sm:right-[-8rem] sm:top-[-22rem]"
      />
      <div className="mx-auto grid max-w-[1240px] items-center gap-10 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:px-10 lg:py-20">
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

        <figure className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-white/15 bg-surface-alt shadow-[0_24px_64px_-32px_rgba(0,0,0,0.55)]">
          <Image
            src="/images/hero-advisory.webp"
            alt="가상의 회계 자문 미팅 장면"
            fill
            priority
            sizes="(min-width: 1024px) 42vw, (min-width: 640px) 80vw, 100vw"
            className="object-cover"
          />
          <figcaption className="absolute inset-x-4 bottom-4 rounded-xl border border-white/20 bg-primary/90 p-5 text-ink-inverse shadow-lg backdrop-blur-sm sm:inset-x-6 sm:bottom-6 sm:p-6">
            <p className="text-xs font-semibold tracking-[0.16em] text-gold-soft">
              ADVISORY, WITH CLARITY
            </p>
            <h2 className="mt-2 text-xl font-semibold tracking-[-0.02em] sm:text-2xl">
              필요한 순간, 정확한 자문
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-white/80">
              회계감사 · 세무자문 · 재무자문
            </p>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
