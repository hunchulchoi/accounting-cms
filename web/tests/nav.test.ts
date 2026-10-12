// GNB/footer contract per docs/02-ia-menu-tree.md (issue 7)
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { gnbItems, ctaItem, footerGroups, serviceLinks } from '../src/lib/nav.ts';

test('GNB has the 4 core menus in IA order, contact is CTA not a menu', () => {
  assert.deepEqual(
    gnbItems.map((i) => i.label),
    ['법인 소개', '업무 영역', '구성원 소개', '인사이트']
  );
  assert.deepEqual(
    gnbItems.map((i) => i.href),
    ['/about', '/services', '/people', '/insights']
  );
  assert.equal(ctaItem.href, '/contact');
  assert.equal(ctaItem.label, '상담 문의');
});

test('services exposes the 4 IA sub-routes', () => {
  assert.deepEqual(
    serviceLinks.map((s) => s.href),
    ['/services/audit', '/services/tax', '/services/venture', '/services/succession']
  );
});

test('footer has sitemap, legal links, and company info sections', () => {
  const labels = footerGroups.map((g) => g.title);
  assert.ok(labels.includes('바로가기'));
  assert.ok(labels.includes('법적 고지'));
  assert.ok(
    footerGroups.some((g) => g.links.some((l) => l.href === '/legal/privacy')),
    'privacy policy link exists'
  );
});
