import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHero } from '@/components/shared/page-hero';
import { photos } from '@/config/photos';
import { ServiceGrid } from '@/features/services/components/service-grid';

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Property inspection, renovation and interiors, construction, property management and facility management in Bahria Town Karachi — one partner for the whole property journey.',
  alternates: { canonical: '/services' },
};

const JOURNEY = [
  ['Before you buy', 'Inspection & assessment', '/services/property-inspection'],
  ['When you build', 'Construction & development', '/services/construction'],
  ['When it is time for change', 'Renovation & interiors', '/services/renovation'],
  ['While you live abroad', 'Property management', '/services/property-management'],
  ['For organizations', 'Facility management', '/services/facility-management'],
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
      <section className="band" aria-label="All services">
        <ServiceGrid />
      </section>
      <section className="band band--navy" aria-labelledby="journey-title">
        <div className="split-head">
          <p className="eyebrow">The property journey</p>
          <h2 id="journey-title">Where we help.</h2>
        </div>
        <ol className="journey">
          {JOURNEY.map(([moment, label, href]) => (
            <li key={href}>
              <span>{moment}</span>
              <Link href={href}>{label} →</Link>
            </li>
          ))}
          <li>
            <span>Finding the right place</span>
            <Link href="/real-estate">Real estate →</Link>
          </li>
        </ol>
      </section>
    </main>
  );
}
