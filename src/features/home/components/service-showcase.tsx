import { servicePhotos } from '@/config/photos';
import { realEstate, services } from '@/features/services/services';
import { OfferCarousel } from './offer-carousel';

type Feature = {
  slug: string;
  id: string;
  href: string;
  title: string;
  headline: string;
  action: string;
};

const FEATURES: readonly Feature[] = [
  ...services.map((service) => ({
    slug: service.slug,
    id: service.id,
    href: `/services/${service.slug}`,
    title: service.title,
    headline: service.headline,
    action: `Explore ${service.navLabel.toLowerCase()}`,
  })),
  {
    slug: 'real-estate',
    id: realEstate.id,
    href: realEstate.href,
    title: 'Real Estate Services',
    headline: 'The right property. The right beginning.',
    action: 'Explore real estate',
  },
];

/** The cards are tall, so a few need their own photo or crop. */
const CARD_PHOTOS: Record<string, { src: string; alt: string }> = {
  construction: {
    src: '/images/stock/svc-c-brick2.jpg',
    alt: 'A mason laying concrete blocks with a trowel',
  },
};
const CARD_FOCUS: Record<string, string> = {
  'property-inspection': '72% 50%',
  construction: '68% 50%',
};

/** One tall card per service in a sideways-scrolling row. */
export function ServiceShowcase() {
  const offers = FEATURES.map((feature) => ({
    ...feature,
    photo: CARD_PHOTOS[feature.slug] ?? servicePhotos[feature.slug],
    focus: CARD_FOCUS[feature.slug],
  }));

  return (
    <section className="band offers" id="services" aria-labelledby="services-title">
      <OfferCarousel offers={offers}>
        <p className="eyebrow">What we do</p>
        <h2 id="services-title">
          Six services. <span className="accent">One accountable team.</span>
        </h2>
        <p>
          Take one service or combine several into one coordinated plan for your home, building or
          investment.
        </p>
      </OfferCarousel>
    </section>
  );
}
