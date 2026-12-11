import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHero } from '@/components/shared/page-hero';
import { photos } from '@/config/photos';
import { serviceArea } from '@/config/contact';

export const metadata: Metadata = {
  title: 'About Us',
  description: `Rebuild Design & Realty is a property and lifestyle partner in ${serviceArea}, covering renovation, inspection, construction, property and facility management and real estate.`,
  alternates: { canonical: '/about' },
};

const PRINCIPLES = [
  ['One point of contact', 'You speak to one coordinator, not a list of vendors.'],
  [
    'Scope before work',
    'Work, materials, timing and pricing are agreed in writing before anything starts.',
  ],
  ['Show, don’t tell', 'Findings, progress and completed work are shared with photographs.'],
  ['Your decision', 'Anything beyond the agreed scope waits for your approval.'],
] as const;

export default function AboutPage() {
  return (
    <main id="main">
      <PageHero
        image={photos.modernVillaPool}
        crumbs={[{ label: 'About Us' }]}
        eyebrow="About Rebuild"
        title={
          <>
            Beyond property.
            <br />
            <span className="accent">Built around your life.</span>
          </>
        }
        lead={`Rebuild Design & Realty brings renovation, inspection, construction, property management, facility management and real estate together for homeowners, tenants and overseas owners in ${serviceArea}.`}
      />
      <section className="band" aria-label="Our role">
        <div className="about-statement">
          <p>
            Owning or moving into a property usually means coordinating many different people. Our
            role is to take that coordination off your hands — and to be clear about what will be
            done, when, and at what cost.
          </p>
        </div>
      </section>
      <section className="band band--tint" aria-labelledby="principles-title">
        <div className="split-head">
          <p className="eyebrow">How we work</p>
          <h2 id="principles-title">Four principles.</h2>
        </div>
        <div className="benefit-row benefit-row--four">
          {PRINCIPLES.map(([title, description], index) => (
            <article key={title}>
              <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="band band--navy cta-band" aria-labelledby="about-cta">
        <h2 id="about-cta">Let’s talk about your property.</h2>
        <Link className="button button--accent" href="/book-consultation">
          Book a consultation →
        </Link>
      </section>
    </main>
  );
}
