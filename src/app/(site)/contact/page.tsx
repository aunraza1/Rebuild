import type { Metadata } from 'next';
import { JourneyRail } from '@/components/shared/journey-rail';
import { ServiceIndex } from '@/components/shared/service-index';
import { PageHero } from '@/components/shared/page-hero';
import { photos } from '@/config/photos';
import { InquiryForm } from '@/components/shared/inquiry-form';
import { offices, serviceArea } from '@/config/contact';
import { services } from '@/features/services/services';
import { HomeFaq } from '@/features/home/components/home-faq';
import { ServiceIcon } from '@/features/services/components/service-icon';

export const metadata: Metadata = {
  title: 'Contact Us',
  description: `Contact Rebuild Design & Realty about property inspection, renovation, interiors, construction, property management, facility management and real estate in ${serviceArea}.`,
  alternates: { canonical: '/contact' },
};

const NEXT_STEPS = [
  ['You write to us', 'Share your property location and what you need help with.'],
  ['We reply personally', 'We get back to you to understand the scope and agree a call or visit.'],
  ['We visit if needed', 'Where the work needs it, we look at the property before quoting.'],
  ['A clear quote', 'You receive scope, timing and pricing in writing before any work starts.'],
] as const;

const SERVICE_ROWS = [
  ...services.map((service) => ({
    href: `/services/${service.slug}`,
    name: service.navLabel,
    summary: service.summary,
  })),
  {
    href: '/real-estate',
    name: 'Real Estate',
    summary: 'Property buying and selling and property investment consultancy.',
  },
];

const CHECKLIST = [
  ['building', 'Your property location'],
  ['inspect', 'The service or issue you need help with'],
  ['plan', 'Your preferred date or timeline'],
  ['photo', 'Photos or access details where relevant'],
] as const;

export default function ContactPage() {
  return (
    <main id="main">
      <PageHero
        image={photos.renovationLivingKitchen}
        title="Let’s talk about your property."
        lead="Visit one of our offices or send the details below. We discuss the scope first and arrange a visit where needed."
      />
      <section className="band contact-ways" aria-label="Ways to reach us">
        <ul className="contact-ways-grid">
          {offices.map((office) => (
            <li key={office.name}>
              <span className="card-icon" aria-hidden="true">
                <ServiceIcon text="building" />
              </span>
              <h2>{office.name}</h2>
              <address>{office.address}</address>
              <a
                className="contact-ways-link"
                href={office.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Open in Google Maps <span aria-hidden="true">↗</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="band band--tint" id="inquiry" aria-labelledby="inquiry-title">
        <div className="contact-form-layout">
          <aside className="contact-panel">
            <div className="contact-panel-body">
              <p className="eyebrow">What to share</p>
              <h2 id="inquiry-title">
                A few details <span className="accent">help us respond properly.</span>
              </h2>
              <ul className="contact-checklist">
                {CHECKLIST.map(([icon, label]) => (
                  <li key={label}>
                    <span aria-hidden="true">
                      <ServiceIcon text={icon} />
                    </span>
                    {label}
                  </li>
                ))}
              </ul>
              <p className="contact-panel-note">
                We reply to every inquiry personally, and we discuss the scope before anything else.
                You can also visit either office above. There is no online calendar booking.
              </p>
            </div>
          </aside>
          <InquiryForm
            subject="help with my property"
            selects={[
              {
                name: 'service',
                label: 'Service',
                options: [
                  ...services.map((service) => service.navLabel),
                  'Real Estate',
                  'Not sure yet',
                ],
              },
            ]}
          />
        </div>
      </section>

      <section className="band process-band" aria-labelledby="next-title">
        <div className="split-head">
          <p className="eyebrow">What happens next</p>
          <h2 id="next-title">
            After you <span className="accent">get in touch.</span>
          </h2>
        </div>
        <JourneyRail steps={NEXT_STEPS.map(([title, description]) => ({ title, description }))} />
      </section>

      <section className="band" aria-labelledby="where-title">
        <div className="split-head">
          <p className="eyebrow">Not sure where to start?</p>
          <h2 id="where-title">
            Pick the <span className="accent">service closest to your need.</span>
          </h2>
        </div>
        <ServiceIndex rows={SERVICE_ROWS} />
      </section>

      <HomeFaq />
    </main>
  );
}
