export const CONTACT_FIELDS = [
  { value: 'general', label: '일반 문의' },
  { value: 'audit', label: '회계감사' },
  { value: 'tax', label: '세무자문' },
  { value: 'fas', label: '재무자문' },
  { value: 'venture', label: '스타트업·벤처' },
  { value: 'succession', label: '가업승계·상속증여' },
];
export const CONTACT_PHONE_PATTERN = String.raw`(?=(?:[^0-9]*[0-9]){9})\+?[0-9][0-9\(\) \-]{7,18}`;
export function contactField(value: unknown): string {
  return typeof value === 'string' && CONTACT_FIELDS.some(x => x.value === value) ? value : 'general';
}
export function isContactPhone(value: string): boolean {
  return new RegExp(`^${CONTACT_PHONE_PATTERN}$`).test(value) && value.replace(/\D/g, '').length >= 9;
}
export interface ContactInput { name: string; phone: string; email: string; field: string; message: string; consent: boolean }
export function validateContact(input: ContactInput): string | null {
  if (!input.name || !input.phone || !input.message) return '이름, 연락처, 상담 내용은 필수입니다.';
  if (input.name.length > 100 || input.message.length > 10000) return '이름은 100자, 상담 내용은 10,000자 이내로 입력해 주세요.';
  if (!isContactPhone(input.phone)) return '연락처 형식이 올바르지 않습니다.';
  if (input.email && (input.email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email))) return '이메일 형식이 올바르지 않습니다.';
  if (!CONTACT_FIELDS.some(x => x.value === input.field)) return '상담 분야를 선택해 주세요.';
  if (!input.consent) return '개인정보 수집·이용에 동의해 주세요.';
  return null;
}
