import { ImageResponse } from 'next/og';
import { cacheLife, cacheTag } from 'next/cache';
import { fetchInsight } from '@/lib/strapi';
import { DOMAIN_LABELS } from '@/lib/domains';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const alt = '인사이트 미리보기 이미지';

async function getInsight(slug: string) {
  'use cache';
  cacheTag('insights');
  cacheLife('minutes');
  return fetchInsight(slug);
}

export default async function OgImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getInsight(slug);

  return new ImageResponse(
    (
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-end',
          width: '100%',
          height: '100%',
          background: '#0A192F',
          padding: 72,
          color: '#FFFFFF',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            fontSize: 26,
            color: '#93C5FD',
            fontWeight: 600,
          }}
        >
          <span>{DOMAIN_LABELS[post?.category ?? ''] ?? '인사이트'}</span>
          <span style={{ color: '#475569' }}>|</span>
          <span style={{ color: '#B45309' }}>회계법인</span>
        </div>
        <div
          style={{
            marginTop: 24,
            fontSize: 52,
            fontWeight: 700,
            lineHeight: 1.25,
            letterSpacing: '-0.02em',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}
        >
          {post?.title ?? '인사이트'}
        </div>
        <div style={{ marginTop: 28, fontSize: 24, color: '#94A3B8' }}>
          {post?.excerpt ?? ''}
        </div>
      </div>
    ),
    { ...size }
  );
}
