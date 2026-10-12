'use client';

import { useActionState } from 'react';
import { submitContact, type ContactState } from '@/app/contact/actions';
import { DOMAIN_LABELS } from '@/lib/domains';

const FIELD_OPTIONS = [
  { value: 'general', label: '일반 문의' },
  { value: 'audit', label: DOMAIN_LABELS.audit },
  { value: 'tax', label: DOMAIN_LABELS.tax },
  { value: 'fas', label: DOMAIN_LABELS.fas },
  { value: 'venture', label: DOMAIN_LABELS.venture },
];

const inputCls =
  'h-12 w-full rounded-[10px] border border-border-main bg-surface-alt px-4 text-base text-ink-primary placeholder:text-ink-muted focus:border-accent focus:outline-none';

const initial: ContactState = { ok: false };

export function ContactForm({ initialField }: { initialField?: string }) {
  const [state, action, pending] = useActionState(submitContact, initial);

  if (state.ok) {
    return (
      <div className="rounded-2xl border border-border-sub bg-surface p-10 text-center">
        <p className="text-lg font-semibold text-ink-primary">
          상담 신청이 접수되었습니다
        </p>
        <p className="mt-2 text-sm text-ink-muted">
          담당 분야 전문가가 빠른 시일 내에 연락드리겠습니다.
        </p>
      </div>
    );
  }

  return (
    <form action={action} className="space-y-5">
      {state.error && (
        <p role="alert" className="rounded-[10px] border border-[#FECACA] bg-[#FEF2F2] px-4 py-3 text-sm text-[#B91C1C]">
          {state.error}
        </p>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-ink-secondary">
            이름 <span className="text-accent">*</span>
          </span>
          <input name="name" type="text" required autoComplete="name" className={inputCls} placeholder="홍길동" />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-ink-secondary">
            연락처 <span className="text-accent">*</span>
          </span>
          <input name="phone" type="tel" required autoComplete="tel" className={inputCls} placeholder="010-0000-0000" />
        </label>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-ink-secondary">이메일</span>
          <input name="email" type="email" autoComplete="email" className={inputCls} placeholder="you@company.com" />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-ink-secondary">상담 분야</span>
          <select name="field" defaultValue={initialField ?? 'general'} className={inputCls}>
            {FIELD_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label className="block">
        <span className="mb-1.5 block text-sm font-medium text-ink-secondary">
          상담 내용 <span className="text-accent">*</span>
        </span>
        <textarea
          name="message"
          required
          rows={6}
          className="w-full rounded-[10px] border border-border-main bg-surface-alt px-4 py-3 text-base text-ink-primary placeholder:text-ink-muted focus:border-accent focus:outline-none"
          placeholder="상담이 필요한 내용을 간단히 적어주세요."
        />
      </label>

      <label className="flex items-start gap-3 text-sm text-ink-secondary">
        <input name="consent" type="checkbox" required className="mt-0.5 h-5 w-5 rounded border-border-main accent-accent" />
        <span>
          개인정보 수집·이용에 동의합니다. 수집된 정보는 상담 목적으로만 사용되며
          상담 종료 후 파기됩니다. <span className="text-accent">*</span>
        </span>
      </label>

      <button
        type="submit"
        disabled={pending}
        className="h-12 w-full rounded-[10px] bg-accent text-base font-semibold text-white transition-colors hover:bg-accent-hover disabled:opacity-60 sm:w-auto sm:px-10"
      >
        {pending ? '접수 중…' : '상담 신청하기'}
      </button>
    </form>
  );
}
