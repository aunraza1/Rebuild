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

/** Alternating image-and-copy rows, one per service; motion is added by HomeMotion. */
export function ServiceShowcase() {
  return (
    <section className="showcase" id="services" aria-labelledby="services-title">
      <div className="showcase-head">
        <p className="eyebrow">What we do</p>
        <h2 id="services-title">
          Six services. <span className="accent">One accountable team.</span>
        </h2>
        <p>
          Take one service or combine several into one coordinated plan for your home, building or
          investment.
        </p>
      </div>
      <ol className="showcase-list">
        {FEATURES.map((feature) => {
          const photo = servicePhotos[feature.slug];
          return (
            <li key={feature.slug} className="showcase-row">
              <Link className="showcase-media" href={feature.href} tabIndex={-1} aria-hidden="true">
                {photo && (
                  <Image
                    src={photo.src}
                    alt=""
                    fill
                    sizes="(max-width: 900px) 100vw, 55vw"
                    data-parallax=""
                  />
                )}
              </Link>
              <div className="showcase-copy">
                <span className="showcase-no">{feature.id}</span>
                <h3>{feature.title}</h3>
                <p className="showcase-headline">{feature.headline}</p>
                <p>{feature.summary}</p>
                <ul>
                  {feature.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <Link className="story-link" href={feature.href}>
                  {feature.action} <span aria-hidden="true">→</span>
                </Link>
              </div>
              {photo && <p className="sr-only">Image: {photo.alt}</p>}
            </li>
          );
        })}
      </ol>
    </section>
  );
}
