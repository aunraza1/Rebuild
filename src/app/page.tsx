import type { Metadata } from 'next';
import Link from 'next/link';
import { FilmHero } from '@/features/home/components/film-hero';
import { HomeMotion } from '@/features/home/components/home-motion';
import { ServiceShowcase } from '@/features/home/components/service-showcase';
import { consultationLink } from '@/config/navigation';
import { phone, phoneDisplay, whatsapp } from '@/config/contact';
import { getService } from '@/features/services/services';

export const metadata: Metadata = {
  title: {
    absolute:
      'Rebuild Design & Realty — Renovation, Construction & Property Services, Bahria Town Karachi',
  },
  description:
    'Renovation and interiors, property inspection, construction, property management, facility management and real estate in Bahria Town Karachi — one partner for the whole property journey.',
  alternates: { canonical: '/' },
};

const STEPS = [
  ['Tell us about your property', 'Location, the help you need and your timeline.'],
  ['Agree a clear plan', 'Scope, visit where needed and a written quote.'],
  ['One team delivers', 'Work coordinated through a single point of contact.'],
  ['Stay informed', 'Photographs and updates until the job is done.'],
] as const;

const INDUSTRIES = getService('facility-management')?.industries ?? [];

export default function Home() {
  return (
    <main id="main">
      <FilmHero />
      <ServiceShowcase />
      <HomeMotion />

      <section className="band band--tint" aria-labelledby="industries-title">
        <div className="split-head">
          <p className="eyebrow">Facility management · Industries we serve</p>
          <h2 id="industries-title">Beyond homes, for organizations.</h2>
          <p>
            Manpower, housekeeping and building maintenance for the facilities that keep Karachi
            working.
          </p>
        </div>
        <ul className="industry-list">
          {INDUSTRIES.map((industry) => (
            <li key={industry}>{industry}</li>
          ))}
        </ul>
        <Link className="button button--primary section-cta" href="/services/facility-management">
          Explore facility management →
        </Link>
      </section>

      <section className="band" aria-labelledby="process-title">
        <div className="split-head">
          <p className="eyebrow">How it works</p>
          <h2 id="process-title">Simple from the first message.</h2>
        </div>
        <ol className="process-line">
          {STEPS.map(([title, description]) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{description}</p>
            </li>
          ))}
        </ol>
      </section>
      <section className="band band--navy home-contact" aria-labelledby="contact-title">
        <div className="home-contact-inner">
          <div>
            <p className="eyebrow">Start a conversation</p>
            <h2 id="contact-title">Tell us about your property.</h2>
            <p>
              Share the location and what you need. We discuss the scope, visit where needed and
              confirm a written quote before any work begins.
            </p>
          </div>
          <div className="home-contact-actions">
            <Link className="button button--accent" href={consultationLink.href}>
              {consultationLink.label} →
            </Link>
            <a className="text-link text-link--light" href={whatsapp}>
              WhatsApp us ↗
            </a>
            <a className="text-link text-link--light" href={`tel:${phone}`}>
              Call {phoneDisplay}
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
