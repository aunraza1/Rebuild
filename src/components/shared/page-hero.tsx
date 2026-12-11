import Image from 'next/image';
import type { ReactNode } from 'react';
import { Breadcrumbs, type Crumb } from '@/components/shared/breadcrumbs';

type Props = {
  eyebrow: string;
  title: ReactNode;
  lead: string;
  crumbs: readonly Crumb[];
  variant?: 'light' | 'navy';
  /** Full-bleed cinematic backdrop; switches the hero to light-on-dark type. */
  image?: { src: string; alt: string; credit?: string };
  children?: ReactNode;
  aside?: ReactNode;
};

export function PageHero({
  eyebrow,
  title,
  lead,
  crumbs,
  variant = 'light',
  image,
  children,
  aside,
}: Props) {
  return (
    <section className="page-hero" data-variant={image ? 'cinema' : variant}>
      {image && (
        <div className="cinema-backdrop" aria-hidden="true">
          <Image src={image.src} alt="" fill priority sizes="100vw" />
        </div>
      )}
      <div className="page-hero-inner">
        <div>
          <Breadcrumbs items={crumbs} />
          <p className="eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
          <p className="lead">{lead}</p>
          {children && <div className="actions">{children}</div>}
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
