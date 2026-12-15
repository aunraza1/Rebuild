import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { PageHero } from '@/components/shared/page-hero';
import { photos } from '@/config/photos';
import { InquiryForm } from '@/components/shared/inquiry-form';
import { offices, serviceArea } from '@/config/contact';
import { services } from '@/features/services/services';
import { ServiceIcon } from '@/features/services/components/service-icon';

export const metadata: Metadata = {
  title: 'Contact Us',
  description: `Contact Rebuild Design & Realty about property inspection, renovation, interiors, construction, property management, facility management and real estate in ${serviceArea}.`,
  alternates: { canonical: '/contact' },
};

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
        crumbs={[{ label: 'Contact Us' }]}
        eyebrow="Contact"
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
          <li>
            <span className="card-icon" aria-hidden="true">
              <ServiceIcon text="plan" />
            </span>
            <h2>Book a consultation</h2>
            <p>Agree a call or a site visit at a time that suits you.</p>
            <Link className="contact-ways-link" href="/book-consultation">
              Book now <span aria-hidden="true">→</span>
            </Link>
          </li>
        </ul>
      </section>

      <section className="band band--tint" id="inquiry" aria-labelledby="inquiry-title">
        <div className="contact-form-layout">
          <aside className="contact-panel">
            <div className="contact-panel-media" aria-hidden="true">
              <Image
                src={photos.inspectTeamPointing.src}
                alt=""
                fill
                sizes="(max-width: 900px) 100vw, 40vw"
              />
            </div>
            <div className="contact-panel-body">
              <p className="eyebrow">What to share</p>
              <h2 id="inquiry-title">A few details help us respond properly.</h2>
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
    </main>
  );
}
