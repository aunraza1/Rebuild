import Image from 'next/image';
import Link from 'next/link';
import { servicePhotos } from '@/config/photos';
import { services } from '@/features/services/services';

type Card = {
  slug: string;
  href: string;
  id: string;
  name: string;
  headline: string;
  summary: string;
};

const CARDS: readonly Card[] = [
  ...services.map((service) => ({
    slug: service.slug,
    href: `/services/${service.slug}`,
    id: service.id,
    name: service.navLabel,
    headline: service.headline,
    summary: service.summary,
  })),
  {
    slug: 'real-estate',
    href: '/real-estate',
    id: '06',
    name: 'Real Estate',
    headline: 'The right property. The right beginning.',
    summary: 'Property buying and selling and property investment consultancy.',
  },
];

/** Image-led service cards used on the homepage and services overview. */
export function ServiceGrid({ exclude }: { exclude?: string }) {
  return (
    <ul className="service-cards">
      {CARDS.filter((card) => card.slug !== exclude).map((card) => {
        const photo = servicePhotos[card.slug];
        return (
          <li key={card.slug}>
            <Link href={card.href}>
              {photo && (
                <span className="service-card-media" aria-hidden="true">
                  <Image
                    src={photo.src}
                    alt=""
                    fill
                    sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw"
                  />
                </span>
              )}
              <span className="service-card-body">
                <span className="service-card-no">{card.id}</span>
                <strong>{card.name}</strong>
                <em>{card.headline}</em>
                <span className="service-card-summary">{card.summary}</span>
                <span className="service-card-more">
                  Explore <span aria-hidden="true">→</span>
                </span>
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
