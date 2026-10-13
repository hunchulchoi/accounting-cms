import Link from 'next/link';
import { ctaItem } from '@/lib/nav';

export function CtaBanner() {
  return (
    <section className="bg-primary text-ink-inverse">
      <div className="mx-auto flex max-w-[1240px] flex-col items-start gap-6 px-5 py-10 sm:px-8 sm:py-12 lg:flex-row lg:items-center lg:justify-between lg:px-10">
        <div className="max-w-xl">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            복잡한 세무·회계, 전문가와 바로 상담하세요
          </h2>
          <p className="mt-4 text-base text-ink-inverse/70">
            문의만 남겨주시면 담당 분야 전문가가 직접 연락드립니다.
          </p>
        </div>
        <Link
          href={ctaItem.href}
          className="btn-cta bg-accent text-white hover:bg-accent-hover px-8 text-lg"
        >
          {ctaItem.label}하기
        </Link>
      </div>
    </section>
  );
}
