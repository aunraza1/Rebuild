import type { Metadata } from 'next';
import { PageHero } from '@/components/shared/page-hero';
import { photos } from '@/config/photos';
import { InquiryForm } from '@/components/shared/inquiry-form';
import { inquiryUrl, phone, phoneDisplay, serviceArea } from '@/config/contact';
import { services } from '@/features/services/services';

export const metadata: Metadata = {
  title: 'Contact Us',
  description: `Contact Rebuild Design & Realty about renovation, interiors, property inspection, construction, property management, facility management and real estate in ${serviceArea}.`,
  alternates: { canonical: '/contact' },
};

export default function ContactPage() {
  return (
    <main id="main">
      <PageHero
        image={photos.renovationLivingKitchen}
        crumbs={[{ label: 'Contact Us' }]}
        eyebrow="Contact"
        title="Let’s talk about your property."
        lead="Message us on WhatsApp, call, or send the details below. We discuss the scope first and arrange a visit where needed."
        aside={
          <dl className="contact-card">
            <div>
              <dt>WhatsApp</dt>
              <dd>
                <a href={inquiryUrl('help with my property')}>Start a chat ↗</a>
              </dd>
            </div>
            <div>
              <dt>Phone</dt>
              <dd>
                <a href={`tel:${phone}`}>{phoneDisplay}</a>
              </dd>
            </div>
            <div>
              <dt>Service area</dt>
              <dd>{serviceArea}</dd>
            </div>
          </dl>
        }
      />
      <section className="band" aria-label="Inquiry form">
        <div className="inquiry-layout inquiry-layout--light">
          <div>
            <p className="eyebrow">What to share</p>
            <h2>A few details help us respond properly.</h2>
            <ul className="sign-list">
              <li>Your property location</li>
              <li>The service or issue you need help with</li>
              <li>Your preferred date or timeline</li>
              <li>Photos or access details where relevant</li>
            </ul>
          </div>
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
