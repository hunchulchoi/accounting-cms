import type { Metadata } from 'next';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { ActivePopups } from '@/components/popup/ActivePopups';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: '회계법인',
    template: '%s | 회계법인',
  },
  description: '회계감사, 세무자문, 재무자문 전문 회계법인',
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
      <body className="flex min-h-full flex-col">
        <SiteHeader />
        <ActivePopups />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
