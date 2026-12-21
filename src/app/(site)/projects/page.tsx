import type { Metadata } from 'next';
import { PageHero } from '@/components/shared/page-hero';
import { photos } from '@/config/photos';
import { HomeWork } from '@/features/home/components/home-work';

export const metadata: Metadata = {
  title: 'Projects & Portfolio',
  description:
    'Inspection, renovation, construction, property and facility management projects by Rebuild Design & Realty in Bahria Town Karachi.',
  alternates: { canonical: '/projects' },
};

export default function ProjectsPage() {
  return (
    <main id="main">
      <PageHero
        image={photos.constructionSiteWorkers}
        title="Projects & portfolio."
        lead="Photographs of the spaces we have worked on, filed by the kind of space."
      />
      <HomeWork showAllLink={false} withFilters />
    </main>
  );
}
