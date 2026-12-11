import type { Metadata } from 'next';
import { PageHero } from '@/components/shared/page-hero';
import { photos } from '@/config/photos';
import { InquiryForm } from '@/components/shared/inquiry-form';
import { services } from '@/features/services/services';

export const metadata: Metadata = {
  title: 'Book a Consultation',
  description:
    'Request a consultation with Rebuild Design & Realty about your property in Bahria Town Karachi.',
  alternates: { canonical: '/book-consultation' },
};

const STEPS = [
  ['Send your request', 'Choose the service and share your property details.'],
  ['We confirm a time', 'We reply on WhatsApp to agree a call or site visit.'],
  ['Consultation', 'We discuss scope, priorities, timing and next steps.'],
  ['Your quote', 'You receive a clear scope and quote before any work begins.'],
] as const;

export default function BookConsultationPage() {
  return (
    <main id="main">
      <PageHero
        image={photos.renovationLivingKitchen}
        crumbs={[{ label: 'Book a Consultation' }]}
        eyebrow="Consultation"
        title="Book a consultation."
        lead="Tell us about your property and what you are planning. Consultation requests are confirmed by WhatsApp — there is no online calendar booking."
      />
      <section className="band" aria-label="Consultation request">
        <div className="inquiry-layout inquiry-layout--light">
          <ol className="process-line process-line--vertical">
            {STEPS.map(([title, description]) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>{description}</p>
              </li>
            ))}
          </ol>
          <InquiryForm
            subject="booking a consultation"
            heading="Consultation request"
            submitLabel="Request on WhatsApp"
            selects={[
              {
                name: 'service',
                label: 'Service',
                options: [
                  ...services.map((service) => service.navLabel),
                  'Real Estate',
                  'Several services',
                ],
              },
              {
                name: 'format',
                label: 'Preferred format',
                options: ['Phone call', 'WhatsApp call', 'Site visit'],
              },
            ]}
            messageLabel="What would you like to discuss?"
          />
        </div>
      </section>
    </main>
  );
}
