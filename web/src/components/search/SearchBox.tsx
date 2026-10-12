'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import type { SearchHit } from '@/lib/search';

const DOC_TYPE_LABEL: Record<string, string> = {
  insight: '인사이트',
  member: '구성원',
  service: '업무영역',
  history: '연혁',
};

export function SearchBox() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState('');
  const [items, setItems] = useState<SearchHit[]>([]);
  const [loading, setLoading] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    if (timer.current) clearTimeout(timer.current);
    if (!q.trim()) return;
    timer.current = setTimeout(async () => {
      setLoading(true);
      try {
        const res = await fetch(`/api/search?suggest=1&q=${encodeURIComponent(q)}`);
        const data = await res.json();
        setItems(data.items ?? []);
      } catch {
        setItems([]);
      } finally {
        setLoading(false);
      }
    }, 250);
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, [q, open]);

  const submit = () => {
    if (!q.trim()) return;
    setOpen(false);
    router.push(`/search?q=${encodeURIComponent(q.trim())}`);
  };

  return (
    <div className="relative">
      <button
        type="button"
        aria-label="검색"
        onClick={() => setOpen((v) => !v)}
        className="flex h-11 w-11 items-center justify-center rounded-full text-ink-inverse/80 transition-colors hover:bg-white/10 hover:text-ink-inverse"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
          <path d="M20 20l-3.5-3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </button>

      {open && (
        <div className="absolute right-0 top-12 z-50 w-[320px] rounded-2xl border border-border-sub bg-surface p-3 shadow-[0_12px_32px_-8px_rgba(15,23,42,0.18)] sm:w-[380px]">
          <form
            role="search"
            onSubmit={(e) => {
              e.preventDefault();
              submit();
            }}
          >
            <input
              ref={inputRef}
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="검색어를 입력하세요"
              aria-label="통합 검색"
              className="h-11 w-full rounded-[10px] border border-border-sub bg-surface-alt px-4 text-sm outline-none focus:border-accent"
            />
          </form>

          {q.trim() && (
            <ul className="mt-2 max-h-72 overflow-y-auto" role="listbox" aria-label="자동완성 결과">
              {loading && <li className="px-3 py-2 text-sm text-ink-muted">검색 중…</li>}
              {!loading && items.length === 0 && (
                <li className="px-3 py-2 text-sm text-ink-muted">관련 결과가 없습니다</li>
              )}
              {!loading &&
                items.map((item, i) => (
                  <li key={i}>
                    <Link
                      href={item.url}
                      onClick={() => setOpen(false)}
                      className="flex items-baseline gap-2 rounded-lg px-3 py-2.5 hover:bg-surface-alt"
                    >
                      <span className="shrink-0 text-[11px] font-medium text-ink-muted">
                        {DOC_TYPE_LABEL[item.docType] ?? item.docType}
                      </span>
                      <span className="truncate text-sm font-medium text-ink-primary">
                        {item.title}
                      </span>
                    </Link>
                  </li>
                ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
