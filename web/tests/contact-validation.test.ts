import { test } from 'node:test';
import assert from 'node:assert/strict';
import { CONTACT_FIELDS, CONTACT_PHONE_PATTERN, contactField, isContactPhone, validateContact } from '../src/lib/contact-validation.ts';

test('succession service CTA selects an available contact option; unknown fields fall back', () => {
  assert.equal(contactField('succession'), 'succession');
  assert.ok(CONTACT_FIELDS.some(x => x.value === 'succession' && x.label.includes('가업승계')));
  assert.equal(contactField('notice'), 'general');
  assert.equal(contactField(['tax']), 'general');
});

test('phone accepts common Korean and international numbers, rejects junk or too few digits', () => {
  for (const phone of ['010-1234-5678', '02-123-4567', '+82 10 1234 5678']) assert.equal(isContactPhone(phone), true, phone);
  for (const phone of ['abc', '---------', '++++123456789', '010<script>', '1234']) assert.equal(isContactPhone(phone), false, phone);
});

test('browser telephone pattern compiles in HTML unicode sets mode and rejects junk', () => {
  const pattern = new RegExp(`^(?:${CONTACT_PHONE_PATTERN})$`, 'v');
  assert.equal(pattern.test('abc'), false);
  assert.equal(pattern.test('0--------'), false);
  assert.equal(pattern.test('010-1234-5678'), true);
});

test('server validation rejects invalid field, email, consent and oversized input', () => {
  const input = { name: '김회계', phone: '010-1234-5678', email: '', field: 'succession', message: '상담 요청', consent: true };
  assert.equal(validateContact(input), null);
  assert.ok(validateContact({ ...input, phone: 'abc' }));
  assert.ok(validateContact({ ...input, field: 'unknown' }));
  assert.ok(validateContact({ ...input, email: 'bad' }));
  assert.ok(validateContact({ ...input, consent: false }));
  assert.ok(validateContact({ ...input, message: 'x'.repeat(10001) }));
});
