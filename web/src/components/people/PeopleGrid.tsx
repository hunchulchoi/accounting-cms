'use client';

import Image from 'next/image';
import { useState } from 'react';
import type { MemberSummary } from '@/lib/strapi';
import { DOMAIN_BADGE_CLASS, DOMAIN_LABELS, ROLE_LABELS } from '@/lib/domains';

const FILTERS = [
  { key: 'all', label: '전체' },
  { key: 'audit', label: DOMAIN_LABELS.audit },
  { key: 'tax', label: DOMAIN_LABELS.tax },
  { key: 'fas', label: DOMAIN_LABELS.fas },
  { key: 'venture', label: DOMAIN_LABELS.venture },
];

export function PeopleGrid({ members }: { members: MemberSummary[] }) {
  const [filter, setFilter] = useState('all');
  const [selected, setSelected] = useState<MemberSummary | null>(null);

  const visible =
    filter === 'all'
      ? members
      : members.filter((m) => m.specialties.some((s) => s.domain === filter));

  return (
    <>
      {/* 분야 필터 탭 */}
      <div role="tablist" aria-label="전문 분야 필터" className="mt-8 flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button
            key={f.key}
            role="tab"
            aria-selected={filter === f.key}
            onClick={() => setFilter(f.key)}
            className={`h-11 rounded-[10px] border px-5 text-sm font-medium transition-colors ${
              filter === f.key
                ? 'border-accent bg-accent-soft text-accent'
                : 'border-border-sub bg-surface text-ink-secondary hover:border-border-main'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <p className="mt-10 rounded-2xl border border-dashed border-border-main bg-surface-alt p-10 text-center text-sm text-ink-muted">
          해당 분야의 구성원이 없습니다.
        </p>
      ) : (
        <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {visible.map((m) => (
            <li key={m.documentId}>
              <button
                type="button"
                onClick={() => setSelected(m)}
                className="group flex h-full w-full flex-col rounded-2xl border border-border-sub bg-surface text-left shadow-[0_1px_3px_rgba(15,23,42,0.04)] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:border-border-main hover:shadow-[0_10px_25px_-5px_rgba(15,23,42,0.08)]"
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-t-2xl bg-surface-alt">
                  {m.photoUrl ? (
                    <Image
                      src={m.photoUrl}
                      alt={`${m.name} 프로필`}
                      fill
                      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-6xl font-bold text-ink-muted/30">
                      {m.name.charAt(0)}
                    </div>
                  )}
                </div>
                <div className="flex flex-1 flex-col p-4">
                  <p className="text-lg font-semibold text-ink-primary">
                    {m.name}
                    {m.nameEn && (
                      <span className="ml-2 text-sm font-normal text-ink-muted">
                        {m.nameEn}
                      </span>
                    )}
                  </p>
                  <p className="mt-0.5 text-sm text-ink-muted">
                    {ROLE_LABELS[m.role] ?? m.role}
                    {m.department ? ` · ${m.department}` : ''}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {m.specialties.slice(0, 3).map((s, i) => (
                      <span
                        key={i}
                        className={`rounded-md border px-2 py-0.5 text-xs font-medium ${DOMAIN_BADGE_CLASS[s.domain] ?? DOMAIN_BADGE_CLASS.general}`}
                      >
                        {s.label ?? DOMAIN_LABELS[s.domain] ?? s.domain}
                      </span>
                    ))}
                  </div>
                </div>
              </button>
            </li>
          ))}
        </ul>
      )}

      {/* 상세 모달 (DESIGN.md §4.2) */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${selected.name} 상세 이력`}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-ink-primary/50 p-4"
          onClick={() => setSelected(null)}
        >
          <div
            className="max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-surface p-6 shadow-[0_25px_50px_-12px_rgba(15,23,42,0.25)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-xl font-bold text-ink-primary">
                  {selected.name}
                  {selected.nameEn && (
                    <span className="ml-2 text-sm font-normal text-ink-muted">
                      {selected.nameEn}
                    </span>
                  )}
                </h2>
                <p className="mt-1 text-sm text-ink-muted">
                  {ROLE_LABELS[selected.role] ?? selected.role}
                  {selected.department ? ` · ${selected.department}` : ''}
                </p>
              </div>
              <button
                type="button"
                aria-label="닫기"
                onClick={() => setSelected(null)}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-ink-muted hover:bg-surface-alt"
              >
                ✕
              </button>
            </div>

            <div className="mt-3 flex flex-wrap gap-1.5">
              {selected.specialties.map((s, i) => (
                <span
                  key={i}
                  className={`rounded-md border px-2 py-0.5 text-xs font-medium ${DOMAIN_BADGE_CLASS[s.domain] ?? DOMAIN_BADGE_CLASS.general}`}
                >
                  {s.label ?? DOMAIN_LABELS[s.domain] ?? s.domain}
                </span>
              ))}
            </div>

            {selected.bio && (
              <div
                className="prose-sm mt-5 text-sm leading-[1.65] text-ink-secondary [&_p]:mb-3"
                dangerouslySetInnerHTML={{ __html: selected.bio }}
              />
            )}

            {selected.email && (
              <a
                href={`mailto:${selected.email}`}
                className="mt-6 inline-flex h-11 items-center rounded-[10px] bg-accent px-6 text-sm font-semibold text-white hover:bg-accent-hover"
              >
                {selected.email} 로 문의
              </a>
            )}
          </div>
        </div>
      )}
    </>
  );
}
