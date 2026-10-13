'use client';

import { useEffect, useRef } from 'react';

const STATS = [
  { value: '18', label: '공인회계사·세무사' },
  { value: '1,147+', label: '누적 자문·감사 실적' },
  { value: '4.87/5.0', label: '고객 만족도' },
  { value: 'Big4', label: '대형법인 출신 파트너' },
] as const;

export function StatsBand() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (
      !section ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !('IntersectionObserver' in window)
    ) {
      return;
    }

    section.dataset.scrollReady = 'true';
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).dataset.revealed = 'true';
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.25, rootMargin: '0px 0px -24px 0px' },
    );

    section.querySelectorAll('[data-stat]').forEach((stat) => observer.observe(stat));
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="border-y border-border-sub bg-surface-alt">
      <dl className="mx-auto grid max-w-[1240px] grid-cols-2 gap-6 px-5 py-12 sm:gap-8 sm:px-8 sm:py-16 lg:grid-cols-4 lg:px-10">
        {STATS.map((stat, index) => (
          <div
            key={stat.label}
            data-stat
            className="text-left transition-[opacity,transform] duration-700 ease-out motion-reduce:transition-none"
            style={{ transitionDelay: `${index * 100}ms` }}
          >
            <dt className="order-2 mt-2 text-sm text-ink-secondary">{stat.label}</dt>
            <dd className="order-1 tabular-nums text-3xl font-bold tracking-tight text-primary sm:text-4xl">
              {stat.value}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
