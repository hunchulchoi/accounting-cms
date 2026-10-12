const STATS = [
  { value: '20+', label: '공인회계사·세무사' },
  { value: '1,200+', label: '누적 자문·감사 실적' },
  { value: '98%', label: '고객 재계약률' },
  { value: 'Big4', label: '대형법인 출신 파트너' },
] as const;

export function StatsBand() {
  return (
    <section className="border-y border-border-sub bg-surface-alt">
      <dl className="mx-auto grid max-w-[1240px] grid-cols-2 gap-8 px-5 py-14 sm:px-8 lg:grid-cols-4 lg:px-10">
        {STATS.map((stat) => (
          <div key={stat.label} className="text-center">
            <dt className="order-2 mt-2 text-sm text-ink-secondary">{stat.label}</dt>
            <dd className="order-1 text-3xl font-bold tracking-tight text-primary sm:text-4xl">
              {stat.value}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
