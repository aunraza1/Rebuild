import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHero } from '@/components/shared/page-hero';
import { photos } from '@/config/photos';
import { CtaPanel } from '@/components/shared/cta-panel';
import { ServiceStack } from '@/features/services/components/service-stack';
import { ServiceIcon } from '@/features/services/components/service-icon';

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Property inspection, renovation and interiors, construction, property management and facility management in Bahria Town Karachi — one partner for the whole property journey.',
  alternates: { canonical: '/services' },
};

/** Moment in the property journey, the service that fits it, and the icon keyword. */
const JOURNEY = [
  ['Before you buy', 'Inspection & assessment', '/services/property-inspection', 'inspect'],
  ['When you build', 'Construction & development', '/services/construction', 'building'],
  ['When it is time for change', 'Renovation & interiors', '/services/renovation', 'repair'],
  ['While you live abroad', 'Property management', '/services/property-management', 'distance'],
  ['For organizations', 'Facility management', '/services/facility-management', 'team'],
  ['Finding the right place', 'Real estate', '/real-estate', 'key'],
] as const;

export default function ServicesPage() {
  return (
    <main id="main">
      <PageHero
        image={photos.heroHouseDusk}
        crumbs={[{ label: 'Services' }]}
        eyebrow="Services"
        title={
          <>
            Every stage of your property,
            <br />
            <span className="accent">one partner.</span>
          </>
        }
        lead="From inspection and construction to renovation and long-term care, choose the support your property needs — or combine services into one coordinated plan."
      >
        <Link className="button button--primary" href="/book-consultation">
          Book a consultation →
        </Link>
      </PageHero>
      <ServiceStack />
      <section className="band band--navy" aria-labelledby="journey-title">
        <div className="split-head">
          <p className="eyebrow">The property journey</p>
          <h2 id="journey-title">Where we help.</h2>
        </div>
        <ol className="journey-cards">
          {JOURNEY.map(([moment, label, href, icon], index) => (
            <li key={href}>
              <Link href={href}>
                <span className="journey-top" aria-hidden="true">
                  <span className="journey-icon">
                    <ServiceIcon text={icon} />
                  </span>
                  <span className="journey-step">{String(index + 1).padStart(2, '0')}</span>
                </span>
                <span className="journey-moment">{moment}</span>
                <strong>{label}</strong>
                <span className="journey-arrow" aria-hidden="true">
                  →
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </section>
      <CtaPanel id="services-cta" />
    </main>
  );
}
