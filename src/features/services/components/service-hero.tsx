import Image from 'next/image';
import { HeroTitle } from '@/components/shared/hero-title';
import { photos, servicePhotos } from '@/config/photos';
import type { Service } from '@/features/services/services';

/** Full-bleed photo banner, identical on every service page. */
export function ServiceHero({ service }: { service: Service }) {
  const photo = servicePhotos[service.slug] ?? photos.heroHouseDusk;
  // Inspection happens inside the house, so its banner shows an interior.
  const backdrop =
    service.slug === 'property-inspection' ? '/images/film/interior-evening.webp' : photo.src;

  return (
    <section className="service-hero" data-variant="cinema">
      <div className="cinema-backdrop" aria-hidden="true">
        <Image src={backdrop} alt="" fill preload fetchPriority="high" sizes="100vw" />
      </div>
      <div className="service-hero-inner">
        <h1>
          <span className="hero-kicker">{service.heading}</span>{' '}
          <HeroTitle text={service.headline} />
        </h1>
        <div className="hero-foot">
          <p className="lead">{service.intro}</p>
          <div className="actions">
            <a className="button button--primary" href="#inquiry">
              {service.cta} <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
