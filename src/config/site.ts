import type { Metadata } from 'next';

/** Canonical production origin. The apex domain redirects to www. */
export const siteUrl = 'https://www.rebuildgroup.net';
export const siteName = 'Rebuild Design & Realty';
export const organizationId = `${siteUrl}/#organization`;

const socialImage = {
  url: '/brand/og-image.jpg',
  width: 1200,
  height: 630,
  alt: `${siteName}, offices in Bahria Town and DHA Karachi`,
};

type PageMetadata = {
  title: string;
  description: string;
  path: string;
  /** Use the title as written, without the site name suffix. */
  absoluteTitle?: boolean;
  robots?: Metadata['robots'];
};

/** Canonical and social tags together: nested metadata objects are not merged across segments. */
export function pageMetadata({
  title,
  description,
  path,
  absoluteTitle,
  robots,
}: PageMetadata): Metadata {
  const socialTitle = absoluteTitle ? title : `${title} | ${siteName}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      siteName,
      locale: 'en_PK',
      url: path,
      title: socialTitle,
      description,
      images: [socialImage],
    },
    twitter: {
      card: 'summary_large_image',
      title: socialTitle,
      description,
      images: [socialImage],
    },
    robots,
  };
}
