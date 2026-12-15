import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { PageHero } from '@/components/shared/page-hero';
import { photos } from '@/config/photos';
import { serviceArea } from '@/config/contact';
import { ServiceGrid } from '@/features/services/components/service-grid';
import { CtaPanel } from '@/components/shared/cta-panel';
import { TeamGrid } from '@/features/team/team-grid';
import { ServiceIcon } from '@/features/services/components/service-icon';

export const metadata: Metadata = {
  title: 'About Us',
  description: `Rebuild Design & Realty is a property and lifestyle partner in ${serviceArea}, covering inspection, renovation, construction, property and facility management and real estate.`,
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

/** Sectors the owner confirmed Rebuild has served and still serves. */
const INDUSTRIES = [
  'Corporate offices',
  'Hospitals & healthcare',
  'Commercial buildings',
  'Educational institutions',
  'Industrial facilities',
] as const;

/** Audiences named in the company description above; no invented client segments. */
const AUDIENCES = [
  ['Homeowners', 'Inspect, renovate, build or maintain the home you live in.', 'building'],
  ['Tenants', 'Help settling into and looking after a rented property.', 'key'],
  ['Overseas owners', 'Your property supervised and maintained while you are away.', 'distance'],
  ['Organizations', 'Facility management, manpower and upkeep for your buildings.', 'team'],
] as const;

export default function AboutPage() {
  return (
    <main id="main" className="about-page">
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
        lead={`Rebuild Design & Realty brings inspection, renovation, construction, property management, facility management and real estate together for homeowners, tenants and overseas owners in ${serviceArea}.`}
      />
      <section className="band about-story" aria-labelledby="story-title">
        <div className="about-story-layout">
          <figure className="about-story-media">
            <Image
              src={photos.pmHouseVisit.src}
              alt={photos.pmHouseVisit.alt}
              fill
              sizes="(max-width: 900px) 100vw, 50vw"
            />
          </figure>
          <div className="about-story-copy">
            <p className="eyebrow">Our role</p>
            <h2 id="story-title">
              One partner, <span className="accent">every step.</span>
            </h2>
            <div className="about-statement">
              <p>
                Owning or moving into a property usually means coordinating many different people.
                Our role is to take that coordination off your hands — and to be clear about what
                will be done, when, and at what cost.
              </p>
            </div>
            <Link className="button button--primary" href="/services">
              Explore our services <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="band band--tint" aria-labelledby="what-title">
        <div className="split-head">
          <p className="eyebrow">What we do</p>
          <h2 id="what-title">Six services, one team.</h2>
        </div>
        <ServiceGrid />
      </section>

      <section className="band" aria-labelledby="principles-title">
        <div className="split-head">
          <p className="eyebrow">How we work</p>
          <h2 id="principles-title">Four principles.</h2>
        </div>
        <div className="benefit-row benefit-row--four">
          {PRINCIPLES.map(([title, description], index) => (
            <article key={title}>
              <div className="benefit-top" aria-hidden="true">
                <span className="benefit-icon">
                  <ServiceIcon text={title} />
                </span>
                <span className="benefit-num">{String(index + 1).padStart(2, '0')}</span>
              </div>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="band band--tint" aria-labelledby="audience-title">
        <div className="split-head">
          <p className="eyebrow">Who we work with</p>
          <h2 id="audience-title">Built around your situation.</h2>
        </div>
        <ul className="audience-grid">
          {AUDIENCES.map(([title, description, icon]) => (
            <li key={title}>
              <span className="card-icon" aria-hidden="true">
                <ServiceIcon text={icon} />
              </span>
              <h3>{title}</h3>
              <p>{description}</p>
            </li>
          ))}
        </ul>
        <div className="about-industries">
          <p className="about-industries-label">
            Organizations we have served <span className="accent">and continue to serve</span>
          </p>
          <ul>
            {INDUSTRIES.map((industry) => (
              <li key={industry}>{industry}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band" aria-labelledby="team-title">
        <div className="split-head">
          <p className="eyebrow">Our team</p>
          <h2 id="team-title">The people behind Rebuild.</h2>
        </div>
        <TeamGrid />
      </section>

      <CtaPanel id="about-cta" />
    </main>
  );
}
