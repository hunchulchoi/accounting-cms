import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-[840px] flex-col items-center px-5 py-24 text-center sm:px-8">
      <p className="text-sm font-semibold tracking-wide text-gold">404</p>
      <h1 className="mt-3 text-3xl font-bold tracking-[-0.025em] text-ink-primary">
        페이지를 찾을 수 없습니다
      </h1>
      <p className="mt-4 text-base leading-[1.55] text-ink-muted">
        주소가 잘못되었거나 페이지가 이동·삭제되었을 수 있습니다.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="inline-flex h-12 items-center rounded-[10px] bg-accent px-6 text-base font-semibold text-white transition-colors hover:bg-accent-hover"
        >
          홈으로
        </Link>
        <Link
          href="/contact"
          className="inline-flex h-12 items-center rounded-[10px] border border-border-main px-6 text-base font-semibold text-ink-primary transition-colors hover:bg-surface-alt"
        >
          상담 문의
        </Link>
      </div>
    </div>
  );
}
