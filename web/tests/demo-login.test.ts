// Demo account and admin login modal test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const siteFooter = readFileSync(new URL('../src/components/layout/SiteFooter.tsx', import.meta.url), 'utf8');
const demoModal = readFileSync(new URL('../src/components/layout/DemoLoginModal.tsx', import.meta.url), 'utf8');

test('footer includes demo login trigger button', () => {
  assert.match(siteFooter, /DemoLoginModal/);
});

test('demo modal displays account credentials and direct CMS login link', () => {
  assert.match(demoModal, /demo@firm\.kr/);
  assert.match(demoModal, /Demo1234!/);
  assert.match(demoModal, /복사/);
  assert.match(demoModal, /관리자 화면 바로 로그인하기/);
  assert.match(demoModal, /href=\{adminUrl\}/);
});
