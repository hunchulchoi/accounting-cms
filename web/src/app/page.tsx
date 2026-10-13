import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import { Hero } from '@/components/landing/Hero';
import { ServicesGrid } from '@/components/landing/ServicesGrid';
import { StatsBand } from '@/components/landing/StatsBand';
import { LatestInsights } from '@/components/landing/LatestInsights';
import { CtaBanner } from '@/components/landing/CtaBanner';

export const metadata: Metadata = {
  ...pageMetadata('회계법인 — 지평선 너머의 확신', '기업의 성장과 중요한 경영 결정을 함께하는 회계·세무 전문가. 회계감사, 세무자문, 스타트업 및 가업승계 서비스를 만나보세요.', '/'),
};

export default function Home() {
  return (
    <>
      <Hero />
      <ServicesGrid />
      <StatsBand />
      <LatestInsights />
      <CtaBanner />
    </>
  );
}
