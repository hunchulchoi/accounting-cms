'use client';
import Script from 'next/script';
import { useEffect, useRef, useState } from 'react';

declare global {
  interface Window {
    turnstile?: {
      render(container: HTMLElement, options: { sitekey: string; action: string; callback(token: string): void; 'expired-callback'(): void; 'error-callback'(): void }): string;
      remove(id: string): void;
    };
  }
}

export function Turnstile({ siteKey, onToken, resetKey }: { siteKey: string; onToken(token: string): void; resetKey?: unknown }) {
  const container = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState(false);
  useEffect(() => {
    if (!ready || !window.turnstile || !container.current) return;
    const api = window.turnstile;
    onToken('');
    const id = api.render(container.current, {
      sitekey: siteKey, action: 'contact', callback: token => { setError(false); onToken(token); },
      'expired-callback': () => onToken(''),
      'error-callback': () => { onToken(''); setError(true); },
    });
    return () => api.remove(id);
  }, [ready, siteKey, onToken, resetKey]);
  return <div>
    <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit" strategy="afterInteractive" onReady={() => setReady(true)} onError={() => setError(true)} />
    <div ref={container} aria-label="상담 신청 보안 확인" />
    {error && <p role="alert" className="mt-2 text-sm text-[#B91C1C]">보안 확인을 불러오지 못했습니다. 페이지를 새로고침해 주세요.</p>}
  </div>;
}
