import type { Metadata } from 'next';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { MobileContactBar } from '@/components/layout/MobileContactBar';
import { ActivePopups } from '@/components/popup/ActivePopups';
import './globals.css';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: '회계법인',
    template: '%s | 회계법인',
  },
  description: '회계감사, 세무자문, 재무자문 전문 회계법인',
  openGraph: {
    siteName: '회계법인',
    locale: 'ko_KR',
    type: 'website',
    images: ['/opengraph-image'],
    title: '회계법인 — 지평선 너머의 확신',
    description: '회계감사, 세무자문, 재무자문 전문 회계법인',
  },
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="ko" className="h-full antialiased">
      <head>
        <link
          rel="stylesheet"
          crossOrigin="anonymous"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
        />
      </head>
      <body className="flex min-h-full flex-col pb-[calc(88px+env(safe-area-inset-bottom))] sm:pb-0">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'ProfessionalService',
              name: '회계법인',
              url: siteUrl,
              description: '회계감사, 세무자문, 재무자문 전문 회계법인',
            }),
          }}
        />
        <SiteHeader />
        <ActivePopups />
        <main className="flex-1">{children}</main>
        <SiteFooter />
        <MobileContactBar />
      </body>
    </html>
  );
}
