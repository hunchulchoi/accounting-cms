import { revalidateTag } from 'next/cache';
import { NextRequest, NextResponse } from 'next/server';
import { tagForModel } from '@/lib/revalidate-map';

// Strapi webhook -> on-demand ISR (issue 11). Strapi sends
// { event: 'entry.publish', model: 'insight', entry: {...} }.
export async function POST(req: NextRequest) {
  const secret =
    req.headers.get('x-revalidate-secret') ??
    new URL(req.url).searchParams.get('secret');
  const expected = process.env.REVALIDATE_SECRET;
  if (!expected || secret !== expected) {
    return NextResponse.json({ ok: false, error: 'invalid secret' }, { status: 401 });
  }

  const body = (await req.json().catch(() => ({}))) as {
    model?: string;
    event?: string;
  };
  if (body.event === 'trigger-test') {
    return NextResponse.json({ ok: true, pong: true });
  }
  const tag = tagForModel(body.model);
  if (!tag) {
    return NextResponse.json(
      { ok: false, error: `no cache tag for model '${body.model ?? ''}'` },
      { status: 400 }
    );
  }

  revalidateTag(tag, 'max');
  return NextResponse.json({ ok: true, revalidated: tag });
}
