import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { SERVICES } from '@/lib/content';
import { ctaItem } from '@/lib/nav';
import { DOMAIN_BADGE_CLASS, DOMAIN_LABELS } from '@/lib/domains';

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<'/services/[slug]'>): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  return service
    ? {
        title: service.title,
        description: service.summary,
        alternates: { canonical: `/services/${slug}` },
      }
    : {};
}

export default async function ServiceDetailPage({
  params,
}: PageProps<'/services/[slug]'>) {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) notFound();

  return (
    <div className="mx-auto max-w-[840px] px-5 py-16 sm:px-8 lg:px-10">
      <span
        className={`inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-medium ${DOMAIN_BADGE_CLASS[service.slug]}`}
      >
        {DOMAIN_LABELS[service.slug]}
      </span>
      <h1 className="mt-4 text-3xl font-bold tracking-[-0.025em] text-ink-primary">
        {service.title}
      </h1>
      <p className="mt-5 text-lg leading-[1.6] text-ink-secondary">
        {service.description}
      </p>

      <section className="mt-12">
        <h2 className="text-xl font-semibold text-ink-primary">제공 서비스</h2>
        <ul className="mt-4 space-y-2.5">
          {service.offerings.map((item) => (
            <li key={item} className="flex gap-3 text-sm text-ink-secondary">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-12">
        <h2 className="text-xl font-semibold text-ink-primary">진행 절차</h2>
        <ol className="mt-4 space-y-4">
          {service.process.map((p, i) => (
            <li key={p.step} className="flex gap-4 rounded-2xl border border-border-sub bg-surface p-4">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent-soft text-sm font-bold text-accent">
                {i + 1}
              </span>
              <div>
                <p className="font-medium text-ink-primary">{p.step}</p>
                <p className="mt-0.5 text-sm text-ink-muted">{p.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <div className="mt-12 rounded-2xl bg-primary p-6 text-center sm:p-8">
        <p className="text-base font-medium text-ink-inverse">
          이 분야 상담이 필요하신가요?
        </p>
        <Link
          href={`${ctaItem.href}?field=${service.slug}`}
          className="mt-4 inline-flex h-12 items-center rounded-[10px] bg-accent px-8 text-base font-semibold text-white transition-colors hover:bg-accent-hover"
        >
          {DOMAIN_LABELS[service.slug]} {ctaItem.label}하기
        </Link>
      </div>
    </div>
  );
}
