import Image from 'next/image';
import type { ReactNode } from 'react';
import { HeroTitle } from '@/components/shared/hero-title';

type Props = {
  title: ReactNode;
  /** Descriptive line that opens the H1 above a creative title. */
  kicker?: string;
  lead: string;
  variant?: 'light' | 'navy';
  /** Full-bleed cinematic backdrop; switches the hero to light-on-dark type. */
  image?: { src: string; alt: string; credit?: string };
  children?: ReactNode;
  aside?: ReactNode;
};

export function PageHero({
  title,
  kicker,
  lead,
  variant = 'light',
  image,
  children,
  aside,
}: Props) {
  return (
    <section className="page-hero" data-variant={image ? 'cinema' : variant}>
      {image && (
        <div className="cinema-backdrop" aria-hidden="true">
          <Image src={image.src} alt="" fill preload fetchPriority="high" sizes="100vw" />
        </div>
      )}
      <div className="page-hero-inner">
        <div>
          <h1>
            {kicker && <span className="hero-kicker">{kicker}</span>}{' '}
            {typeof title === 'string' ? (
              <HeroTitle text={title} />
            ) : (
              <span className="hero-line">{title}</span>
            )}
          </h1>
          <div className="hero-foot">
            <p className="lead">{lead}</p>
            {children && <div className="actions">{children}</div>}
          </div>
        </div>
        {aside && <div className="page-hero-aside">{aside}</div>}
      </div>
      {image && (
        <p className="cinema-note">
          {image.credit ? `Photo: ${image.credit} / Unsplash` : 'Illustrative concept imagery'}
        </p>
      )}
    </section>
  );
}
