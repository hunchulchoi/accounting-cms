type PageIntroProps = {
  title: string;
  lead?: string;
  compact?: boolean;
};

export function PageIntro({ title, lead, compact = false }: PageIntroProps) {
  return (
    <header className={compact ? 'max-w-[840px]' : undefined}>
      <h1 className="text-3xl font-bold tracking-[-0.025em] text-ink-primary sm:text-4xl">
        {title}
      </h1>
      {lead ? (
        <p className="mt-3 max-w-2xl text-base leading-[1.65] text-ink-secondary sm:text-lg">
          {lead}
        </p>
      ) : null}
    </header>
  );
}
