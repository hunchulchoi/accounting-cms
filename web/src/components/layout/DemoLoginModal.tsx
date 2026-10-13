'use client';

import { useState } from 'react';

interface DemoLoginModalProps {
  adminUrl: string;
}

export function DemoLoginModal({ adminUrl }: DemoLoginModalProps) {
  const [open, setOpen] = useState(false);
  const [copiedField, setCopiedField] = useState<'email' | 'password' | null>(null);

  const demoEmail = 'demo@firm.kr';
  const demoPassword = 'Demo1234!';

  const copyToClipboard = async (text: string, field: 'email' | 'password') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // fallback
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex h-11 items-center gap-2 rounded-[10px] border border-gold/40 bg-gold/15 px-4 text-xs font-semibold text-gold-soft transition-all duration-200 hover:border-gold hover:bg-gold/25 hover:text-white"
        aria-haspopup="dialog"
      >
        <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse" aria-hidden="true" />
        <span>데모계정 로그인</span>
      </button>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="MVP 테스트 데모계정 안내"
          className="fixed inset-0 z-[70] flex items-center justify-center bg-primary/70 p-4 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-border-sub bg-surface p-6 shadow-2xl sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between">
              <div>
                <span className="inline-flex items-center rounded-md border border-[#FDE68A] bg-[#FFFBEB] px-2.5 py-0.5 text-xs font-semibold text-[#B45309]">
                  MVP 클라이언트 체험용
                </span>
                <h3 className="mt-2 text-xl font-bold tracking-tight text-ink-primary">
                  CMS 데모 계정 안내
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="닫기"
                className="flex h-9 w-9 items-center justify-center rounded-lg text-ink-muted transition-colors hover:bg-surface-alt hover:text-ink-primary"
              >
                ✕
              </button>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
              인사이트 칼럼 작성, 구성원 정보 수정, 팝업 배너 등록 등 콘텐츠 관리 시스템(Strapi CMS)을 자유롭게 읽고 수정해보실 수 있습니다.
            </p>

            <div className="mt-5 space-y-3 rounded-xl border border-border-sub bg-surface-alt p-4">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs font-medium text-ink-muted">아이디 (이메일)</span>
                  <p className="font-mono text-sm font-semibold text-ink-primary">{demoEmail}</p>
                </div>
                <button
                  type="button"
                  onClick={() => copyToClipboard(demoEmail, 'email')}
                  className="rounded-md border border-border-main bg-surface px-3 py-1.5 text-xs font-medium text-ink-secondary transition-colors hover:border-accent hover:text-accent"
                >
                  {copiedField === 'email' ? '✓ 복사됨' : '복사'}
                </button>
              </div>

              <div className="border-t border-border-sub pt-3 flex items-center justify-between">
                <div>
                  <span className="text-xs font-medium text-ink-muted">비밀번호</span>
                  <p className="font-mono text-sm font-semibold text-ink-primary">{demoPassword}</p>
                </div>
                <button
                  type="button"
                  onClick={() => copyToClipboard(demoPassword, 'password')}
                  className="rounded-md border border-border-main bg-surface px-3 py-1.5 text-xs font-medium text-ink-secondary transition-colors hover:border-accent hover:text-accent"
                >
                  {copiedField === 'password' ? '✓ 복사됨' : '복사'}
                </button>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="h-11 rounded-[10px] border border-border-main bg-surface px-5 text-sm font-medium text-ink-secondary hover:bg-surface-alt"
              >
                닫기
              </button>
              <a
                href={`${adminUrl.replace(/\/admin\/?$/, '')}/demo-login.html`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="inline-flex h-11 items-center justify-center rounded-[10px] bg-accent px-6 text-sm font-semibold text-white transition-colors hover:bg-accent-hover"
              >
                1초 만에 바로 로그인 →
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
