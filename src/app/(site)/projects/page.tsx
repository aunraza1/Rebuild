import type { Metadata } from 'next';
import { Suspense } from 'react';
import { PageHero } from '@/components/shared/page-hero';
import { photos } from '@/config/photos';
import { HomeWork } from '@/features/home/components/home-work';
import { workFolders } from '@/features/projects/work-photos';
import { pageMetadata } from '@/config/site';

export const metadata: Metadata = pageMetadata({
  title: 'Projects & Portfolio',
  description:
    'Photographs of living rooms, kitchens, restaurants, offices, feature walls and bedrooms that Rebuild Design & Realty has worked on.',
  path: '/projects',
});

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
