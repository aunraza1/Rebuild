import type { MetadataRoute } from 'next';
import { siteUrl } from '@/config/site';
import { hasRealListings } from '@/features/listings/indexability';
import { services } from '@/features/services/services';

/** Indexable routes only: `/properties` only once it has a listing; no admin or API routes. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const paths = [
    '',
    '/about',
    '/contact',
    '/real-estate',
    '/projects',
    '/book-consultation',
    '/list-your-property',
    ...services.map((service) => `/services/${service.slug}`),
    ...((await hasRealListings()) ? ['/properties'] : []),
  ];
  return paths.map((path) => ({ url: `${siteUrl}${path}` }));
}
