import { JourneyRail } from '@/components/shared/journey-rail';
import type { Metadata } from 'next';
import { PageHero } from '@/components/shared/page-hero';
import { photos } from '@/config/photos';
import { ListingForm } from '@/features/listings/listing-form';

export const metadata: Metadata = {
  title: 'Share Your Property',
  description:
    'Submit your plot, villa, apartment or commercial property in Bahria Town Karachi with Rebuild Design & Realty, who connect it with suitable buyers and tenants.',
  alternates: { canonical: '/list-your-property' },
};

const STEPS = [
  ['Submit the details', 'Share the property type, size, location and your contact details.'],
  ['We review it', 'Our team contacts you to verify the property and agree what you want.'],
  ['We connect you with clients', 'We introduce it to buyers or tenants whose requirements fit.'],
  ['Your details stay private', 'Enquiries come to our team first, so your details stay with us.'],
] as const;

export default function ListYourPropertyPage() {
  return (
    <main id="main">
      <PageHero
        image={photos.realEstateAerialCommunity}
        title="Share your property with us."
        lead="Selling or renting out a plot, villa or apartment? Send us the details. We review every submission, keep it private to our team and connect you directly with suitable clients."
      />
      <section className="band" aria-label="Property submission">
        <div className="inquiry-layout inquiry-layout--light">
          <JourneyRail
            vertical
            steps={STEPS.map(([title, description]) => ({ title, description }))}
          />
          <ListingForm />
        </div>
      </section>
    </main>
  );
}
