import type { Metadata } from 'next';
import { PageHero } from '@/components/shared/page-hero';
import { photos } from '@/config/photos';
import { ListingForm } from '@/features/listings/listing-form';

export const metadata: Metadata = {
  title: 'List Your Property',
  description:
    'Submit your plot, villa, apartment or commercial property in Bahria Town Karachi for listing with Rebuild Design & Realty.',
  alternates: { canonical: '/list-your-property' },
};

const STEPS = [
  ['Submit the details', 'Share the property type, size, location and your contact details.'],
  ['We review it', 'Our team contacts you to verify the property before anything is published.'],
  ['Listed on our site', 'Once approved, it appears in our listings showing only type and size.'],
  ['Buyers come to us', 'Enquiries reach our team first, so your details stay private.'],
] as const;

export default function ListYourPropertyPage() {
  return (
    <main id="main">
      <PageHero
        image={photos.realEstateAerialCommunity}
        crumbs={[{ href: '/real-estate', label: 'Real Estate' }, { label: 'List Your Property' }]}
        eyebrow="List your property"
        title="List your property with us."
        lead="Selling or renting out a plot, villa or apartment? Send us the details. Every submission is reviewed, and only the property type and size are shown publicly."
      />
      <section className="band" aria-label="Property submission">
        <div className="inquiry-layout inquiry-layout--light">
          <ol className="process-line process-line--vertical">
            {STEPS.map(([title, description]) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>{description}</p>
              </li>
            ))}
          </ol>
          <ListingForm />
        </div>
      </section>
    </main>
  );
}
