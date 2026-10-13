import { ImageResponse } from 'next/og';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const alt = '회계법인 — 지평선 너머의 확신';

export default function ShareImage() {
  return new ImageResponse(
    <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', width: '100%', height: '100%', padding: 80, background: '#0A192F', color: '#FFFFFF' }}>
      <div style={{ fontSize: 26, letterSpacing: 4, color: '#FFFFFF' }}>HORIZON TRUST</div>
      <div style={{ marginTop: 36, fontSize: 64, fontWeight: 700 }}>지평선 너머의 확신</div>
      <div style={{ display: 'flex', marginTop: 40, borderTop: '2px solid #1D4ED8', paddingTop: 28, fontSize: 28 }}>회계법인 · 회계감사 · 세무자문 · 기업 자문</div>
    </div>,
    size,
  );
}
