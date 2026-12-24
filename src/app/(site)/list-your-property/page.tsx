import { JourneyRail } from '@/components/shared/journey-rail';
import type { Metadata } from 'next';
import { PageHero } from '@/components/shared/page-hero';
import { photos } from '@/config/photos';
import { ListingForm } from '@/features/listings/listing-form';
import { pageMetadata } from '@/config/site';

export const metadata: Metadata = pageMetadata({
  title: 'Sell or Rent Out Your Property',
  description:
    'Submit your plot, villa, apartment or commercial property in Bahria Town Karachi. Our team reviews it and connects you with suitable buyers and tenants.',
  path: '/list-your-property',
});

const STEPS = [
  ['Submit the details', 'Share the property type, size, location and your contact details.'],
  ['We review it', 'Our team contacts you to verify the property and agree what you want.'],
  ['We connect you with clients', 'We introduce it to buyers or tenants whose requirements fit.'],
  [
    'Your details stay private',
    'Inquiries come to our team first, and your contact details are not published.',
  ],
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
            heading="What happens after you submit"
            steps={STEPS.map(([title, description]) => ({ title, description }))}
          />
          <ListingForm />
        </div>
      </section>
    </main>
  );
}
