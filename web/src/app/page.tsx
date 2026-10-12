import Link from 'next/link';
import { ctaItem } from '@/lib/nav';

export default function Home() {
  return (
    <section className="mx-auto flex max-w-[1240px] flex-col items-center px-5 py-32 text-center sm:px-8 lg:px-10">
      <h1 className="text-4xl font-bold tracking-tight text-ink-primary sm:text-5xl">
        신뢰할 수 있는 회계·세무 파트너
      </h1>
      <p className="mt-6 max-w-xl text-lg text-ink-secondary">
        기업의 재무 건전성을 지키는 전문가 그룹입니다.
      </p>
      <Link
        href={ctaItem.href}
        className="mt-10 inline-flex h-12 items-center rounded-[10px] bg-accent px-8 text-base font-semibold text-white transition-colors hover:bg-accent-hover"
      >
        {ctaItem.label}
      </Link>
    </section>
  );
}
