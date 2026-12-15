import Image from 'next/image';
import Link from 'next/link';
import { servicePhotos } from '@/config/photos';
import { services } from '@/features/services/services';

type Feature = {
  slug: string;
  id: string;
  href: string;
  title: string;
  headline: string;
  summary: string;
  highlights: readonly string[];
  action: string;
};

const FEATURES: readonly Feature[] = [
  ...services.map((service) => ({
    slug: service.slug,
    id: service.id,
    href: `/services/${service.slug}`,
    title: service.title,
    headline: service.headline,
    summary: service.intro,
    highlights: service.inclusions.slice(0, 3).map((item) => item.title),
    action: `Explore ${service.navLabel.toLowerCase()}`,
  })),
  {
    slug: 'real-estate',
    id: '06',
    href: '/real-estate',
    title: 'Real Estate Services',
    headline: 'The right property. The right beginning.',
    summary:
      'Buying, selling or investing in Bahria Town Karachi, backed by inspection, valuation and management from the same team.',
    highlights: ['Property Buying & Selling', 'Property Investment Consultancy'],
    action: 'Explore real estate',
  },
];

/**
 * Stacking service cards for the Services page: each full-photo card sticks near the top and the
 * next one slides over it as you scroll. Pure CSS (position: sticky).
 */
export function ServiceStack() {
  return (
    <section className="stack-section" id="services" aria-labelledby="services-title">
      <div className="stack-head">
        <p className="eyebrow">What we do</p>
        <h2 id="services-title">
          Six services. <span className="accent">One accountable team.</span>
        </h2>
        <p>
          Take one service or combine several into one coordinated plan for your home, building or
          investment.
        </p>
      </div>
      <ol className="stack-list">
        {FEATURES.map((feature, index) => {
          const photo = servicePhotos[feature.slug];
          return (
            <li
              key={feature.slug}
              className="stack-card"
              style={{ '--stack-i': index } as React.CSSProperties}
            >
              {photo ? (
                <div className="stack-media">
                  <Image src={photo.src} alt={photo.alt} fill sizes="100vw" />
                </div>
              ) : null}
              <div className="stack-copy">
                <p className="stack-no">
                  {feature.id} <span>/ {String(FEATURES.length).padStart(2, '0')}</span>
                </p>
                <h3>{feature.title}</h3>
                <p className="stack-headline">{feature.headline}</p>
                <p className="stack-summary">{feature.summary}</p>
                <ul className="stack-tags">
                  {feature.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <Link className="button button--primary" href={feature.href}>
                  {feature.action} <span aria-hidden="true">→</span>
                </Link>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
