import Link from 'next/link';
import Image from 'next/image';
import { ctaItem } from '@/lib/nav';

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden border-b border-border-sub bg-canvas">
      <div className="mx-auto grid max-w-[1240px] items-center gap-10 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:px-10 lg:py-28">
        <div className="relative lg:py-6">
          <div className="flex flex-wrap items-center gap-3 text-xs font-medium">
            <span className="inline-flex items-center gap-2 rounded-md border border-border-main bg-surface px-3 py-1.5 text-ink-secondary">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-gold" />
              데모 사이트
            </span>
            <span className="tracking-[0.16em] text-ink-muted">HORIZON TRUST</span>
          </div>
          <h1 className="mt-8 text-[2.5rem] font-bold leading-[1.18] tracking-[-0.045em] text-primary sm:text-5xl lg:text-[3.5rem]">
            기업의 다음 결정에,
            <br />
            <span className="text-accent">명확한 확신을.</span>
          </h1>
          <p className="mt-7 max-w-[29rem] text-base leading-[1.8] text-ink-secondary sm:text-lg">
            숫자를 읽고, 가능성을 찾습니다. 회계감사부터 세무·재무자문까지,
            기업의 중요한 순간을 함께하는 전문가 그룹입니다.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link href={ctaItem.href} className="btn-cta gap-6 bg-primary text-white hover:bg-accent text-base">
              {ctaItem.label}
              <span aria-hidden="true">↗</span>
            </Link>
            <Link href="/services" className="btn-cta border border-border-main bg-surface text-ink-primary hover:bg-surface-alt">
              업무 영역 보기
            </Link>
          </div>
          <div className="mt-12 flex items-center gap-4 border-t border-border-main pt-6">
            <div className="flex -space-x-2" aria-hidden="true">
              {[1, 2, 3].map((index) => (
                <Image key={index} src={`/images/member-${index}.webp`} alt="" width={40} height={40} className="h-10 w-10 rounded-full border-2 border-canvas object-cover" />
              ))}
            </div>
            <p className="text-sm leading-relaxed text-ink-secondary">
              과제에 맞는 전문가가<br />
              <span className="font-semibold text-primary">처음부터 끝까지 함께합니다.</span>
            </p>
          </div>
        </div>

        <figure className="relative lg:pl-2">
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-surface-alt shadow-[0_24px_64px_-32px_rgba(15,23,42,0.28)] sm:aspect-[5/4] lg:aspect-[4/5]">
            <Image
              src="/images/advisory-office-v2.webp"
              alt="가상의 회계법인 상담실과 도심 풍경"
              fill
              priority
              sizes="(min-width: 1240px) 500px, (min-width: 1024px) 42vw, 100vw"
              className="object-cover"
            />
          </div>
          <figcaption className="mt-4 flex items-center justify-between gap-4 text-xs leading-relaxed text-ink-muted">
            <span>좋은 결정은, 깊이 있는 대화에서 시작됩니다.</span>
            <span className="shrink-0">AI 생성 · 가상 공간</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
