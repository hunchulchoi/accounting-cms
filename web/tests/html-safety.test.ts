import { test } from 'node:test';
import assert from 'node:assert/strict';
import { sanitizeRichText, sanitizeHighlight } from '../src/lib/html-safety.ts';

test('rich text drops executable tags, event handlers, unsafe URLs and style attributes', () => {
  const html = sanitizeRichText('<p style="background:url(javascript:alert(1))">설명</p><img src="x" onerror="window.__xss=1"><script>alert(1)</script><svg onload="alert(1)"><a href="javascript:alert(1)">x</a></svg><a href="jav&#x61;script:alert(1)">링크</a><iframe srcdoc="<script>alert(1)</script>"></iframe>');
  assert.doesNotMatch(html, /onerror|onload|<script|<svg|<iframe|javascript:|style=/i);
  assert.match(html, /설명/);
});

test('rich text preserves article formatting and safe images and links', () => {
  const html = sanitizeRichText('<h2>제목</h2><blockquote>인용</blockquote><ul><li>항목</li></ul><img src="https://cdn.example/a.png" alt="사진"><a href="/insights/a">이동</a>');
  assert.match(html, /<h2>제목<\/h2>/);
  assert.match(html, /<blockquote>인용<\/blockquote>/);
  assert.match(html, /https:\/\/cdn.example\/a.png/);
  assert.match(html, /href="\/insights\/a"/);
});

test('search highlights retain emphasis only, stripping injected executable markup', () => {
  const html = sanitizeHighlight('세법 <em onclick="alert(1)">개정</em><img src=x onerror="alert(1)"><script>alert(1)</script>');
  assert.equal(html, '세법 <em>개정</em>');
});
