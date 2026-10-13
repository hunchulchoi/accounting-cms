'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import { gnbItems, ctaItem } from '@/lib/nav';
import { SearchBox } from '@/components/search/SearchBox';

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-primary/95 text-ink-inverse shadow-[0_1px_2px_rgba(0,0,0,0.05)] backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1240px] items-center justify-between px-5 sm:px-8 lg:px-10">
        <Link href="/" aria-label="Horizon Trust 홈" className="inline-flex shrink-0 items-center">
          <Image
            src="/images/horizon-trust-logo.svg"
            alt="Horizon Trust 회계법인 로고"
            width={188}
            height={40}
            priority
          />
        </Link>

        {/* Desktop GNB */}
        <nav aria-label="주 메뉴" className="hidden items-center gap-8 md:flex">
          {gnbItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-ink-inverse/90 transition-colors hover:text-ink-inverse"
            >
              {item.label}
            </Link>
          ))}
          <SearchBox />
          <Link
            href={ctaItem.href}
            className="inline-flex h-11 items-center rounded-[10px] bg-accent px-6 text-sm font-semibold text-white transition-colors hover:bg-accent-hover"
          >
            {ctaItem.label}
          </Link>
        </nav>

        {/* Mobile hamburger — 44px touch target (DESIGN.md) */}
        <button
          type="button"
          aria-label={open ? '메뉴 닫기' : '메뉴 열기'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-11 w-11 items-center justify-center md:hidden"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            {open ? (
              <>
                <line x1="6" y1="6" x2="18" y2="18" />
                <line x1="6" y1="18" x2="18" y2="6" />
              </>
            ) : (
              <>
                <line x1="4" y1="7" x2="20" y2="7" />
                <line x1="4" y1="12" x2="20" y2="12" />
                <line x1="4" y1="17" x2="20" y2="17" />
              </>
            )}
          </svg>
        </button>
      </div>

      {/* Mobile drawer */}
      {open && (
        <nav
          aria-label="모바일 메뉴"
          className="absolute inset-x-0 top-full border-t border-white/10 bg-primary md:hidden"
        >
          <ul className="mx-auto max-w-[1240px] px-5 py-4 sm:px-8">
            {gnbItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block py-3.5 text-base font-medium text-ink-inverse/90"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/search"
                onClick={() => setOpen(false)}
                className="block py-3.5 text-base font-medium text-ink-inverse/90"
              >
                통합 검색
              </Link>
            </li>
            <li className="pb-2 pt-3">
              <Link
                href={ctaItem.href}
                onClick={() => setOpen(false)}
                className="flex h-12 items-center justify-center rounded-[10px] bg-accent text-base font-semibold text-white"
              >
                {ctaItem.label}
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
