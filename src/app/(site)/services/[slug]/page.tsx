import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { JsonLd } from '@/components/shared/json-ld';
import { organizationId, pageMetadata, siteName, siteUrl } from '@/config/site';
import { ServiceDetail } from '@/features/services/components/service-detail';
import { getService, services, type Service } from '@/features/services/services';

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<'/services/[slug]'>): Promise<Metadata> {
  const service = getService((await params).slug);
  if (!service) return {};
  return pageMetadata({
    title: service.metaTitle,
    description: service.metaDescription,
    path: `/services/${service.slug}`,
  });
}

function structuredData(service: Service) {
  const url = `${siteUrl}/services/${service.slug}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${url}#service`,
    name: service.title,
    description: service.metaDescription,
    url,
    provider: { '@type': 'Organization', '@id': organizationId, name: siteName },
  };
}

/** Awaited outside Suspense so the prerendered HTML is readable without JavaScript. */
export default async function ServicePage({ params }: PageProps<'/services/[slug]'>) {
  const service = getService((await params).slug);
  if (!service) notFound();
  return (
    <>
      <JsonLd data={structuredData(service)} />
      <ServiceDetail service={service} />
    </>
  );
}
