import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHero } from '@/components/shared/page-hero';
import { photos, servicePhotos } from '@/config/photos';
import { parentCompany, serviceArea } from '@/config/contact';
import { JourneyRail } from '@/components/shared/journey-rail';
import { ServiceIndex } from '@/components/shared/service-index';
import { HomeOffices } from '@/features/home/components/home-offices';
import { StatementList } from '@/components/shared/statement-list';
import { realEstate, services } from '@/features/services/services';
import { CtaPanel } from '@/components/shared/cta-panel';
import { TeamGrid } from '@/features/team/team-grid';
import { pageMetadata, siteName } from '@/config/site';

export const metadata: Metadata = pageMetadata({
  title: 'About Us',
  description: `Rebuild Design & Realty, a subsidiary of ${parentCompany}. Our team, how we work, sectors served and offices in Bahria Town and DHA Karachi.`,
  path: '/about',
});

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
  ['Homeowners', 'Inspect, renovate, build or maintain the home you live in.'],
  ['Tenants', 'Help settling into and looking after a rented property.'],
  ['Overseas owners', 'Your property supervised and maintained while you are away.'],
  ['Organizations', 'Facility management, manpower and upkeep for your buildings.'],
] as const;

const SERVICE_ROWS = [
  ...services.map((service) => ({
    href: `/services/${service.slug}`,
    name: service.navLabel,
    summary: service.summary,
    photo: servicePhotos[service.slug] ?? photos.heroHouseDusk,
  })),
  {
    href: realEstate.href,
    name: realEstate.navLabel,
    summary: realEstate.summary,
    photo: servicePhotos['real-estate'],
  },
];

export default function AboutPage() {
  return (
    <main id="main" className="about-page">
      <PageHero
        image={photos.modernVillaPool}
        kicker={`About ${siteName}`}
        title={
          <>
            Beyond property.
            <br />
            <span className="accent">Built around your life.</span>
          </>
        }
        lead={`Rebuild Design & Realty brings inspection, renovation, construction, property management, facility management and real estate together for homeowners, tenants and overseas owners in ${serviceArea}. A subsidiary of ${parentCompany}.`}
      />
      <section className="band about-story" aria-labelledby="story-title">
        <div className="about-story-layout">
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
            <p className="about-story-note">
              Every service is run by the same team, so an inspection finding can become a
              renovation scope, and a finished build can move straight into management, without you
              starting again with someone new.
            </p>
            <p className="about-parent">
              Rebuild Design &amp; Realty is a subsidiary of <strong>{parentCompany}</strong>.
            </p>
            <dl className="about-facts">
              <div>
                <dt>6</dt>
                <dd>Services under one roof</dd>
              </div>
              <div>
                <dt>2</dt>
                <dd>Offices in Karachi</dd>
              </div>
              <div>
                <dt>1</dt>
                <dd>Point of contact</dd>
              </div>
            </dl>
            <Link className="button button--primary" href="/book-consultation">
              Book a consultation <span aria-hidden="true">→</span>
            </Link>
          </div>
          <div className="about-story-index">
            <p className="eyebrow">What we do</p>
            <ServiceIndex rows={SERVICE_ROWS} />
          </div>
        </div>
      </section>

      <section className="band process-band" aria-labelledby="principles-title">
        <div className="split-head">
          <p className="eyebrow">How we work</p>
          <h2 id="principles-title">
            Four <span className="accent">principles.</span>
          </h2>
        </div>
        <JourneyRail steps={PRINCIPLES.map(([title, description]) => ({ title, description }))} />
      </section>

      <section className="band band--tint" aria-labelledby="audience-title">
        <div className="split-head">
          <p className="eyebrow">Who we work with</p>
          <h2 id="audience-title">
            Built around <span className="accent">your situation.</span>
          </h2>
        </div>
        <StatementList items={AUDIENCES} />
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
          <h2 id="team-title">
            The people <span className="accent">behind Rebuild.</span>
          </h2>
        </div>
        <TeamGrid />
      </section>

      <HomeOffices />

      <CtaPanel id="about-cta" />
    </main>
  );
}
