import type { Metadata } from 'next';
import { FilmHero } from '@/features/home/components/film-hero';
import { IndustriesSection } from '@/features/home/components/industries-section';
import { ProcessSection } from '@/features/home/components/process-section';
import { HomeMotion } from '@/features/home/components/home-motion';
import { ServiceShowcase } from '@/features/home/components/service-showcase';

export const metadata: Metadata = {
  title: {
    absolute:
      'Rebuild Design & Realty — Renovation, Construction & Property Services, Bahria Town Karachi',
  },
  description:
    'Property inspection, renovation and interiors, construction, property management, facility management and real estate in Bahria Town Karachi — one partner for the whole property journey.',
  alternates: { canonical: '/' },
};

export default function Home() {
  return (
    <main id="main">
      <FilmHero />
      <ServiceShowcase />
      <HomeMotion />

      <IndustriesSection />

      <ProcessSection />
    </main>
  );
}
