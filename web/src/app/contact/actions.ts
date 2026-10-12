'use server';

export interface ContactState {
  ok: boolean;
  error?: string;
}

const PHONE_RE = /^[0-9+\-()\s]{9,20}$/;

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

  if (!name || !phone || !message) {
    return { ok: false, error: '이름, 연락처, 상담 내용은 필수입니다.' };
  }
  if (!PHONE_RE.test(phone)) {
    return { ok: false, error: '연락처 형식이 올바르지 않습니다.' };
  }
  if (!consent) {
    return { ok: false, error: '개인정보 수집·이용에 동의해 주세요.' };
  }

  const payload = { name, phone, email, field, message, submittedAt: new Date().toISOString() };
  const webhook = process.env.CONTACT_WEBHOOK_URL;
  if (webhook) {
    const res = await fetch(webhook, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!res.ok) {
      return { ok: false, error: '접수 중 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.' };
    }
  } else {
    console.log('[contact] webhook not configured, payload:', payload);
  }
  return { ok: true };
}
