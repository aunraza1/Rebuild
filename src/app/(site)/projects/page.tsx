import type { Metadata } from 'next';
import { Suspense } from 'react';
import { PageHero } from '@/components/shared/page-hero';
import { photos } from '@/config/photos';
import { HomeWork } from '@/features/home/components/home-work';
import { workFolders } from '@/features/projects/work-photos';

export const metadata: Metadata = {
  title: 'Projects & Portfolio',
  description:
    'Inspection, renovation, construction, property and facility management projects by Rebuild Design & Realty in Bahria Town Karachi.',
  alternates: { canonical: '/projects' },
};

/** Opens the slider on the space named in `?space=`, so service pages can deep-link to it. */
async function FilteredWork({ searchParams }: { searchParams: Promise<{ space?: string }> }) {
  const { space } = await searchParams;
  const valid = workFolders.some((folder) => folder.id === space);
  return <HomeWork showAllLink={false} withFilters initialFilter={valid ? space : undefined} />;
}

export default function ProjectsPage({
  searchParams,
}: {
  searchParams: Promise<{ space?: string }>;
}) {
  return (
    <main id="main">
      <PageHero
        image={photos.constructionSiteWorkers}
        title="Projects & portfolio."
        lead="Photographs of the spaces we have worked on, filed by the kind of space."
      />
      <Suspense fallback={<HomeWork showAllLink={false} withFilters />}>
        <FilteredWork searchParams={searchParams} />
      </Suspense>
    </main>
  );
}
