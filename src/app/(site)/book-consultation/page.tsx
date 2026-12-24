import { JourneyRail } from '@/components/shared/journey-rail';
import type { Metadata } from 'next';
import { PageHero } from '@/components/shared/page-hero';
import { photos } from '@/config/photos';
import { InquiryForm } from '@/components/shared/inquiry-form';
import { realEstate, services } from '@/features/services/services';
import { pageMetadata } from '@/config/site';

export const metadata: Metadata = pageMetadata({
  title: 'Book a Consultation',
  description:
    'Request a consultation about your property with Rebuild Design & Realty, with offices in Bahria Town and DHA Karachi.',
  path: '/book-consultation',
});

const STEPS = [
  ['Send your request', 'Choose the service and share your property details.'],
  ['We confirm a time', 'We get back to you to agree a call or site visit.'],
  ['Consultation', 'We discuss scope, priorities, timing and next steps.'],
  ['Your quote', 'You receive a clear scope and quote before any work begins.'],
] as const;

export default function BookConsultationPage() {
  return (
    <main id="main">
      <PageHero
        image={photos.renovationLivingKitchen}
        title="Book a consultation."
        lead="Tell us about your property and what you are planning. We reply to agree a time with you; nothing is booked automatically."
      />
      <section className="band" aria-label="Consultation request">
        <div className="inquiry-layout inquiry-layout--light">
          <JourneyRail
            vertical
            heading="How a consultation works"
            steps={STEPS.map(([title, description]) => ({ title, description }))}
          />
          <InquiryForm
            subject="booking a consultation"
            heading="Consultation request"
            selects={[
              {
                name: 'service',
                label: 'Service',
                options: [
                  ...services.map((service) => service.navLabel),
                  realEstate.navLabel,
                  'Several services',
                ],
              },
              {
                name: 'format',
                label: 'Preferred format',
                options: ['Phone call', 'Site visit'],
              },
            ]}
            messageLabel="What would you like to discuss?"
          />
        </div>
      </section>
    </main>
  );
}
