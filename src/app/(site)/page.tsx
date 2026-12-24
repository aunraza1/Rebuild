import type { Metadata } from 'next';
import { FilmHero } from '@/features/home/components/film-hero';
import { HomeCta } from '@/features/home/components/home-cta';
import { HomeFaq } from '@/features/home/components/home-faq';
import { HomeOffices } from '@/features/home/components/home-offices';
import { HomeWhy } from '@/features/home/components/home-why';
import { HomeWork } from '@/features/home/components/home-work';
import { ProcessSection } from '@/features/home/components/process-section';
import { ServiceShowcase } from '@/features/home/components/service-showcase';
import { pageMetadata } from '@/config/site';

export const metadata: Metadata = pageMetadata({
  title: 'Rebuild Design & Realty | Property Services in Karachi',
  description:
    'Inspection, renovation, construction, property and facility management and real estate, coordinated by one team in Karachi. Offices in Bahria Town and DHA.',
  path: '/',
  absoluteTitle: true,
});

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
