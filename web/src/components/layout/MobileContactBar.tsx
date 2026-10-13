import Link from 'next/link';

export function MobileContactBar() {
  return (
    <nav aria-label="빠른 상담" className="fixed inset-x-0 bottom-0 z-30 border-t border-border-sub bg-surface px-5 pt-5 pb-[calc(20px+env(safe-area-inset-bottom))] sm:hidden">
      <Link href="/contact" className="flex h-12 items-center justify-center rounded-[10px] bg-accent px-6 font-semibold text-ink-inverse transition-colors hover:bg-accent-hover">
        상담 문의 <span aria-hidden="true" className="ml-3">↗</span>
      </Link>
    </nav>
  );
}
