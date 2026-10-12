import { NextRequest, NextResponse } from 'next/server';
import { searchDocs, suggestDocs } from '@/lib/search';

// GET /api/search?q=... — full results; ?suggest=1 — title-prefix autocomplete.
export async function GET(req: NextRequest) {
  const q = req.nextUrl.searchParams.get('q')?.trim() ?? '';
  if (!q) return NextResponse.json({ ok: true, items: [] });
  const suggest = req.nextUrl.searchParams.get('suggest') === '1';
  try {
    const items = suggest ? await suggestDocs(q) : await searchDocs(q);
    return NextResponse.json({ ok: true, items });
  } catch {
    return NextResponse.json(
      { ok: false, error: '검색 서비스에 일시적인 문제가 있습니다.' },
      { status: 502 }
    );
  }
}
