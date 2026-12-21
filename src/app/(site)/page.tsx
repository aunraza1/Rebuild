import type { Metadata } from 'next';
import { FilmHero } from '@/features/home/components/film-hero';
import { HomeCta } from '@/features/home/components/home-cta';
import { HomeFaq } from '@/features/home/components/home-faq';
import { HomeOffices } from '@/features/home/components/home-offices';
import { HomeWhy } from '@/features/home/components/home-why';
import { HomeWork } from '@/features/home/components/home-work';
import { ProcessSection } from '@/features/home/components/process-section';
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
      <HomeWork />
      <ProcessSection />
      <HomeWhy />
      <HomeOffices />
      <HomeCta />
      <HomeFaq />
    </main>
  );
}
