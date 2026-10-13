import Link from 'next/link';
import { ctaItem } from '@/lib/nav';

export function CtaBanner() {
  return (
    <section className="mx-auto max-w-[1240px] px-5 pb-16 sm:px-8 sm:pb-20 lg:px-10">
      <div className="rounded-3xl bg-primary px-6 py-10 text-center text-ink-inverse sm:px-12 sm:py-12">
        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
          복잡한 세무·회계, 전문가와 30초 상담으로 시작하세요
        </h2>
        <p className="mx-auto mt-4 max-w-lg text-base text-ink-inverse/70">
          간단한 문의 폼만 남겨주시면 담당 분야 전문가가 직접 연락드립니다.
        </p>
        <Link
          href={ctaItem.href}
          className="mt-8 inline-flex h-12 items-center rounded-[10px] bg-accent px-8 text-base font-semibold text-white transition-colors hover:bg-accent-hover"
        >
          {ctaItem.label}하기
        </Link>
      </div>
    </section>
  );
}
