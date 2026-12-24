import type { MetadataRoute } from 'next';
import { siteUrl } from '@/config/site';

/** `/admin` is not disallowed, so crawlers can read its `noindex`. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/', disallow: '/api/' },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
