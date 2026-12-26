import type { MetadataRoute } from 'next';
import { offices } from '@/config/contact';
import { siteUrl } from '@/config/site';
import { hasRealListings } from '@/features/listings/indexability';
import { services } from '@/features/services/services';

/** Date of the last content change. Update a route's entry only when its content changes. */
const UPDATED = '2026-12-26';

/**
 * Indexable routes only: `/properties` only once it has a listing; no admin or API routes.
 * Routes without a tracked content date carry no `lastModified`.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const updated = [
    '',
    '/about',
    '/contact',
    '/real-estate',
    ...services.map((service) => `/services/${service.slug}`),
    ...offices.map((office) => `/locations/${office.slug}`),
  ];
  const undated = [
    '/projects',
    '/book-consultation',
    '/list-your-property',
    ...((await hasRealListings()) ? ['/properties'] : []),
  ];
  return [
    ...updated.map((path) => ({ url: `${siteUrl}${path}`, lastModified: UPDATED })),
    ...undated.map((path) => ({ url: `${siteUrl}${path}` })),
  ];
}
