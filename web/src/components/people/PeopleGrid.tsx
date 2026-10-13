'use client';

import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';
import type { MemberSummary } from '@/lib/strapi';
import { getMemberPhoto } from '@/lib/member-image';
import { DOMAIN_BADGE_CLASS, DOMAIN_LABELS, ROLE_LABELS } from '@/lib/domains';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { peopleField, peopleFilterQuery } from '@/lib/people-filter';

const FILTERS = [
  { key: 'all', label: '전체' },
  { key: 'audit', label: DOMAIN_LABELS.audit },
  { key: 'tax', label: DOMAIN_LABELS.tax },
  { key: 'fas', label: DOMAIN_LABELS.fas },
  { key: 'venture', label: DOMAIN_LABELS.venture },
];

function MemberPortrait({ member }: { member: MemberSummary }) {
  const [failed, setFailed] = useState(false);
  const photo = getMemberPhoto(failed ? { ...member, photoUrl: null } : member);
  return (
    <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-surface-alt">
      <Image src={photo.src} alt={photo.isDemo ? `${member.name} 소개용 가상 인물 사진` : `${member.name} 프로필`} fill sizes="(min-width: 1240px) 260px, (min-width: 1024px) 23vw, (min-width: 640px) 45vw, 45vw" onError={() => setFailed(true)} className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transform-none" />
      {photo.isDemo && <span className="absolute bottom-3 left-3 rounded-md bg-surface px-2.5 py-1 text-xs font-medium text-ink-secondary">AI 생성 · 데모 인물</span>}
    </div>
  );
}

function MemberDialog({ member, onClose }: { member: MemberSummary; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    const previousFocus = document.activeElement;
    dialog.showModal();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
      if (previousFocus instanceof HTMLElement) previousFocus.focus();
    };
  }, []);
  return (
    <dialog ref={ref} aria-labelledby="member-dialog-title" onCancel={onClose} onClick={(e) => { if (e.target === e.currentTarget) onClose(); }} className="fixed m-auto max-h-[85dvh] w-[calc(100%-2rem)] max-w-2xl overflow-y-auto rounded-2xl bg-surface p-0 shadow-[0_25px_50px_-12px_rgba(15,23,42,0.25)] backdrop:bg-primary/50 backdrop:backdrop-blur-sm">
      <div className="relative grid gap-6 p-6 md:grid-cols-[0.7fr_1fr]">
        <button type="button" aria-label="상세 소개 닫기" onClick={onClose} className="absolute right-3 top-3 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-surface text-xl text-primary hover:bg-surface-alt">×</button>
        <div className="w-32 sm:w-40 md:w-full"><MemberPortrait member={member} /></div>
        <div className="md:pt-8">
          <p className="text-sm font-medium text-accent">{ROLE_LABELS[member.role] ?? member.role}</p>
          <h2 id="member-dialog-title" className="mt-2 text-2xl font-semibold tracking-tight text-primary">{member.name}</h2>
          {member.nameEn && <p className="mt-1 text-sm text-ink-muted">{member.nameEn}</p>}
          {member.department && <p className="mt-3 text-sm text-ink-secondary">{member.department}</p>}
          <div className="mt-4 flex flex-wrap gap-1.5">
            {member.specialties.map((s, i) => <span key={i} className={`rounded-md border px-2 py-1 text-xs font-medium ${DOMAIN_BADGE_CLASS[s.domain] ?? DOMAIN_BADGE_CLASS.general}`}>{s.label ?? DOMAIN_LABELS[s.domain] ?? s.domain}</span>)}
          </div>
          {member.bio && <div className="mt-5 border-t border-border-sub pt-5 text-sm leading-[1.75] text-ink-secondary [&_p]:mb-3" dangerouslySetInnerHTML={{ __html: member.bio }} />}
          {member.email && <a href={`mailto:${member.email}`} className="mt-4 inline-flex min-h-11 max-w-full items-center text-sm font-semibold text-accent underline underline-offset-4 [overflow-wrap:anywhere]">이메일로 문의하기 ↗</a>}
        </div>
      </div>
    </dialog>
  );
}

export function PeopleGrid({ members }: { members: MemberSummary[] }) {
  const params = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();
  const filter = peopleField(params);
  const setFilter = (field: string) => {
    const query = peopleFilterQuery(params.toString(), field);
    router.replace(`${pathname}${query ? `?${query}` : ''}`, { scroll: false });
    setSelected(null);
  };
  const [selected, setSelected] = useState<MemberSummary | null>(null);
  const closeDialog = useCallback(() => setSelected(null), []);
  const visible = filter === 'all' ? members : members.filter((m) => m.specialties.some((s) => s.domain === filter));
  return (
    <>
      <div className="mt-6 flex flex-col justify-between gap-3 border-b border-border-main pb-5 sm:flex-row sm:items-center">
        <div role="group" aria-label="전문 분야 필터" className="flex flex-wrap gap-2">
          {FILTERS.map((f) => <button key={f.key} type="button" aria-pressed={filter === f.key} onClick={() => setFilter(f.key)} className={`min-h-11 rounded-[10px] border px-4 text-sm font-medium transition-colors ${filter === f.key ? 'border-primary bg-primary text-white' : 'border-border-sub bg-surface text-ink-secondary hover:border-border-main hover:bg-surface-alt'}`}>{f.label}</button>)}
        </div>
        <p role="status" className="shrink-0 text-sm tabular-nums text-ink-muted">전문가 <span className="font-semibold text-primary">{visible.length}</span>명</p>
      </div>
      {visible.length === 0 ? <p className="mt-6 rounded-2xl border border-dashed border-border-main bg-surface-alt p-6 text-sm text-ink-muted">해당 분야의 구성원이 없습니다.</p> : (
        <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-6 sm:gap-x-6 lg:grid-cols-4">
          {visible.map((m) => (
            <li key={m.documentId}>
              <button type="button" aria-haspopup="dialog" onClick={() => setSelected(m)} className="group flex h-full w-full flex-col text-left">
                <MemberPortrait member={m} />
                <div className="flex w-full flex-1 flex-col pt-4">
                  <div className="flex items-center justify-between gap-3">
                    <h2 className="text-lg font-semibold tracking-tight text-primary sm:text-xl">{m.name}</h2>
                    <span className="text-xs font-medium text-accent">{ROLE_LABELS[m.role] ?? m.role}</span>
                  </div>
                  {m.nameEn && <p className="mt-1 text-xs text-ink-muted">{m.nameEn}</p>}
                  {m.department && <p className="mt-3 text-sm leading-relaxed text-ink-secondary">{m.department}</p>}
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {m.specialties.slice(0, 3).map((s, i) => <span key={i} className="rounded-md border border-border-sub bg-surface px-2 py-1 text-xs font-medium text-ink-secondary">{s.label ?? DOMAIN_LABELS[s.domain] ?? s.domain}</span>)}
                  </div>
                  <span className="mt-4 flex min-h-11 items-center justify-between border-t border-border-sub text-sm font-medium text-accent transition-colors group-hover:border-accent">상세 소개 <span aria-hidden="true">↗</span></span>
                </div>
              </button>
            </li>
          ))}
        </ul>
      )}
      {selected && <MemberDialog member={selected} onClose={closeDialog} />}
    </>
  );
}
