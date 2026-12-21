import type { Metadata } from 'next';
import Link from 'next/link';
import { JourneyRail } from '@/components/shared/journey-rail';
import { PageHero } from '@/components/shared/page-hero';
import { photos } from '@/config/photos';
import { CtaPanel } from '@/components/shared/cta-panel';
import { ServiceStack } from '@/features/services/components/service-stack';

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
      <section className="band band--tint" aria-labelledby="journey-title">
        <div className="split-head">
          <p className="eyebrow">The property journey</p>
          <h2 id="journey-title">
            Where <span className="accent">we help.</span>
          </h2>
        </div>
        <JourneyRail
          steps={JOURNEY.map(([moment, label, href]) => ({ kicker: moment, title: label, href }))}
        />
      </section>
      <CtaPanel id="services-cta" />
    </main>
  );
}
