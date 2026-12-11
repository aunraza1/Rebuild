import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { ServiceDetail } from '@/features/services/components/service-detail';
import { getService, services } from '@/features/services/services';

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<'/services/[slug]'>): Promise<Metadata> {
  const service = getService((await params).slug);
  if (!service) return {};
  return {
    title: service.title,
    description: service.metaDescription,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: `${service.title} | Rebuild Design & Realty`,
      description: service.metaDescription,
    },
  };
}

async function ServiceContent({ params }: { params: PageProps<'/services/[slug]'>['params'] }) {
  const service = getService((await params).slug);
  if (!service) notFound();
  return <ServiceDetail service={service} />;
}

export default function ServicePage({ params }: PageProps<'/services/[slug]'>) {
  return (
    <Suspense fallback={<main id="main" className="not-found" aria-busy="true" />}>
      <ServiceContent params={params} />
    </Suspense>
  );
}
