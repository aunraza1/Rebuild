import { Analytics as VercelAnalytics } from '@vercel/analytics/next';
import { Suspense } from 'react';
import { SiteHeader } from '@/components/layout/site-header';
import { SiteFooter } from '@/components/layout/site-footer';
import { Analytics } from '@/components/shared/analytics';
import { JsonLd } from '@/components/shared/json-ld';
import { ScrollReveal } from '@/components/shared/scroll-reveal';
import { WhatsAppButton } from '@/components/shared/whatsapp-button';
import { contactEmail, offices, parentCompany } from '@/config/contact';
import { organizationId, siteName, siteUrl } from '@/config/site';
import '@/styles/inner-pages.css';

/** Organization, website and the two offices. No phone, hours, coordinates or ratings. */
const siteData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': organizationId,
      name: siteName,
      url: siteUrl,
      email: contactEmail,
      logo: `${siteUrl}/brand/rebuild-logo.svg`,
      parentOrganization: { '@type': 'Organization', name: parentCompany },
    },
    {
      '@type': 'WebSite',
      '@id': `${siteUrl}/#website`,
      name: siteName,
      url: siteUrl,
      publisher: { '@id': organizationId },
    },
    ...offices.map((office) => ({
      '@type': 'LocalBusiness',
      '@id': `${siteUrl}/#${office.id}`,
      name: `${siteName}, ${office.name}`,
      url: `${siteUrl}/locations/${office.slug}`,
      image: `${siteUrl}/brand/og-image.jpg`,
      parentOrganization: { '@id': organizationId },
      address: {
        '@type': 'PostalAddress',
        streetAddress: office.street,
        addressLocality: 'Karachi',
        addressCountry: 'PK',
      },
      hasMap: office.mapUrl,
    })),
  ],
};

/** Public website chrome. The admin portal lives outside this group. */
export default function SiteLayout({ children }: LayoutProps<'/'>) {
  return (
    <>
      <JsonLd data={siteData} />
      <Analytics />
      <VercelAnalytics />
      <SiteHeader />
      {children}
      <SiteFooter />
      <WhatsAppButton />
      <Suspense fallback={null}>
        <ScrollReveal />
      </Suspense>
    </>
  );
}
