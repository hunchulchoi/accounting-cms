import { Hero } from '@/components/landing/Hero';
import { ServicesGrid } from '@/components/landing/ServicesGrid';
import { StatsBand } from '@/components/landing/StatsBand';
import { LatestInsights } from '@/components/landing/LatestInsights';
import { CtaBanner } from '@/components/landing/CtaBanner';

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
