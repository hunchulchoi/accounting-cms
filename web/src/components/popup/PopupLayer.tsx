'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState, useSyncExternalStore } from 'react';
import type { PopupEntry } from '@/lib/strapi';

const hideKey = (id: string) => `popup-hide-${id}`;

// Snapshot of localStorage hide-markers; 'SSR' => render nothing (avoids flash).
const HIDDEN_VALUE = 'SSR';
const readHiddenStamp = (popups: PopupEntry[]) =>
  popups
    .map((p) => {
      try {
        return localStorage.getItem(hideKey(p.documentId)) ?? 'V';
      } catch {
        return 'V';
      }
    })
    .join('|');

const hideForToday = (id: string) => {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  tomorrow.setHours(0, 0, 0, 0);
  try {
    localStorage.setItem(hideKey(id), tomorrow.toISOString());
  } catch {
    // storage unavailable (private mode) — dismiss for this session only
  }
};

export function PopupLayer({ popups }: { popups: PopupEntry[] }) {
  const [dismissed, setDismissed] = useState<ReadonlySet<string>>(new Set());

  const hiddenStamp = useSyncExternalStore(
    () => () => {},
    () => readHiddenStamp(popups),
    () => HIDDEN_VALUE
  );

  const visible =
    hiddenStamp === HIDDEN_VALUE
      ? []
      : popups.filter((p, i) => {
          if (dismissed.has(p.documentId)) return false;
          const until = hiddenStamp.split('|')[i];
          return until === 'V' || new Date(until) <= new Date();
        });

  const dismiss = (p: PopupEntry, forToday: boolean) => {
    if (forToday) hideForToday(p.documentId);
    setDismissed((prev) => new Set(prev).add(p.documentId));
  };

  const banner = visible.find((p) => p.displayType === 'banner');
  const modal = visible.find((p) => p.displayType === 'modal');

  return (
    <>
      {banner && (
        <div className="border-b border-[#FECACA] bg-[#FEF2F2] px-5 py-2.5 sm:px-8">
          <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-4">
            {banner.linkUrl ? (
              <Link href={banner.linkUrl} className="truncate text-sm font-medium text-[#B91C1C] hover:underline">
                {banner.title}
              </Link>
            ) : (
              <p className="truncate text-sm font-medium text-[#B91C1C]">{banner.title}</p>
            )}
            <div className="flex shrink-0 items-center gap-3 text-xs font-medium text-[#B91C1C]">
              <button type="button" onClick={() => dismiss(banner, true)} className="h-8 hover:underline">
                오늘 하루 보지 않기
              </button>
              <button type="button" aria-label="배너 닫기" onClick={() => dismiss(banner, false)} className="h-8 w-8 hover:underline">
                ✕
              </button>
            </div>
          </div>
        </div>
      )}

      {modal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={modal.title}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-ink-primary/50 p-4"
        >
          <div className="w-full max-w-md overflow-hidden rounded-2xl bg-surface shadow-[0_25px_50px_-12px_rgba(15,23,42,0.25)]">
            {modal.linkUrl ? (
              <Link href={modal.linkUrl}>
                {modal.imageUrl && (
                  <div className="relative aspect-[4/3] w-full">
                    <Image src={modal.imageUrl} alt={modal.title} fill sizes="448px" className="object-cover" />
                  </div>
                )}
              </Link>
            ) : (
              modal.imageUrl && (
                <div className="relative aspect-[4/3] w-full">
                  <Image src={modal.imageUrl} alt={modal.title} fill sizes="448px" className="object-cover" />
                </div>
              )
            )}
            <p className="px-5 pt-4 text-base font-semibold text-ink-primary">{modal.title}</p>
            <div className="mt-3 flex items-center justify-between border-t border-border-sub px-5 py-3">
              <button
                type="button"
                onClick={() => dismiss(modal, true)}
                className="h-11 text-sm text-ink-muted hover:underline"
              >
                오늘 하루 보지 않기
              </button>
              <button
                type="button"
                onClick={() => dismiss(modal, false)}
                className="h-11 rounded-[10px] bg-surface-alt px-5 text-sm font-semibold text-ink-secondary hover:bg-border-sub"
              >
                닫기
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
