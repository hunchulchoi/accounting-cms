'use server';
import { validateContact } from '@/lib/contact-validation';
import { verifyTurnstile } from '@/lib/turnstile';

export interface ContactState {
  ok: boolean;
  error?: string;
}

export async function submitContact(
  _prev: ContactState,
  formData: FormData
): Promise<ContactState> {
  const name = String(formData.get('name') ?? '').trim();
  const phone = String(formData.get('phone') ?? '').trim();
  const email = String(formData.get('email') ?? '').trim();
  const field = String(formData.get('field') ?? 'general');
  const message = String(formData.get('message') ?? '').trim();
  const consent = formData.get('consent') === 'on';

  const error = validateContact({ name, phone, email, field, message, consent });
  if (error) return { ok: false, error };
  if (!await verifyTurnstile(String(formData.get('cf-turnstile-response') ?? ''))) {
    return { ok: false, error: '보안 확인을 완료한 뒤 다시 신청해 주세요.' };
  }

  const payload = { name, phone, email, field, message, submittedAt: new Date().toISOString() };
  const webhook = process.env.CONTACT_WEBHOOK_URL;
  if (!webhook) return { ok: false, error: '온라인 상담 접수를 준비 중입니다. 대표전화나 이메일로 문의해 주세요.' };
  try {
    const res = await fetch(webhook, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) {
      return { ok: false, error: '접수 중 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.' };
    }
  } catch { return { ok: false, error: '접수 중 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.' }; }
  return { ok: true };
}
