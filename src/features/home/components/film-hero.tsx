'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef } from 'react';
import { consultationLink } from '@/config/navigation';
import './film-headline.css';

/** Short captions placed on the film's chapters (scroll fractions from the frame build). */
const CAPTIONS = [
  {
    from: 0.16,
    to: 0.38,
    kicker: 'Construction · Inspection · Renovation',
    title: 'Planned before',
    accent: 'it is built.',
  },
  {
    from: 0.42,
    to: 0.72,
    kicker: 'Interiors · Property management',
    title: 'Finished with care,',
    accent: 'looked after for years.',
  },
  {
    from: 0.78,
    to: 1.01,
    kicker: 'Real estate',
    title: 'The right property.',
    accent: 'The right beginning.',
  },
] as const;

const FADE = 0.06;

function captionOpacity(progress: number, from: number, to: number): number {
  if (progress <= from || progress >= to) return 0;
  return Math.min(1, (progress - from) / FADE, (to - progress) / FADE);
}

const HERO_SERVICES = [
  { href: '/services/property-inspection', label: 'Inspection' },
  { href: '/services/renovation', label: 'Renovation' },
  { href: '/services/construction', label: 'Construction' },
  { href: '/services/property-management', label: 'Management' },
  { href: '/real-estate', label: 'Real Estate' },
] as const;

export function FilmHero() {
  const rootRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    if (!root || !canvas) return;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motion.matches) {
      // No film for reduced motion: the poster stays.
      return;
    }

    let cleanup: (() => void) | undefined;
    let cancelled = false;

    void import('./film-player').then(({ createHeroFilm }) => {
      if (cancelled) return;
      const film = createHeroFilm(canvas);
      const intro = root.querySelector<HTMLElement>('.film-intro');
      const captions = Array.from(root.querySelectorAll<HTMLElement>('.film-caption'));

      const update = () => {
        const rect = root.getBoundingClientRect();
        const distance = rect.height - window.innerHeight;
        const progress = distance > 0 ? Math.min(1, Math.max(0, -rect.top / distance)) : 0;
        film.render(progress);
        // The sharp still stays up until the visitor scrolls, so the low-resolution preview
        // frames are never what greets them.
        if (progress > 0) root.setAttribute('data-film-started', '');
        root.style.setProperty('--film-progress', progress.toFixed(4));
        if (intro) {
          const introOpacity = Math.max(0, 1 - progress / 0.14);
          intro.style.opacity = String(introOpacity);
          intro.inert = introOpacity < 0.2;
        }
        captions.forEach((caption, index) => {
          const { from, to } = CAPTIONS[index];
          const opacity = captionOpacity(progress, from, to);
          caption.style.opacity = String(opacity);
          caption.style.transform = `translateY(${(1 - opacity) * 16}px)`;
        });
      };
      const onScroll = update;
      window.addEventListener('scroll', onScroll, { passive: true });
      film.ready
        .then(() => {
          if (cancelled) return;
          root.setAttribute('data-film-ready', '');
        })
        .catch((error: unknown) => {
          console.warn('Villa film unavailable; keeping the poster.', error);
        });
      const onResize = () => {
        film.resize?.();
        update();
      };
      window.addEventListener('resize', onResize);
      update();

      cleanup = () => {
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('resize', onResize);
        film.dispose();
        root.removeAttribute('data-film-ready');
        root.removeAttribute('data-film-started');
      };
    });

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, []);

  return (
    <section className="film-hero" ref={rootRef} aria-labelledby="home-title">
      <div className="film-stage">
        <div className="film-media" aria-hidden="true">
          {/* Portrait screens cover-crop by height, so request width for 16:9 at full height. */}
          <Image
            src="/film/v2/start.webp"
            alt=""
            fill
            priority
            sizes="(max-aspect-ratio: 16/9) 178vh, 100vw"
          />
          <canvas ref={canvasRef} />
        </div>
        <div className="film-scrim" aria-hidden="true" />

        <div className="film-intro">
          <h1 id="home-title">
            <span className="hero-kicker">Property services in Karachi</span>{' '}
            <span className="hero-line">Your property,</span>{' '}
            <em className="accent hero-line">in one capable team.</em>
          </h1>
          <p className="lead">
            Inspection, renovation, construction, management and real estate, from one team.
          </p>
          <div className="actions">
            <Link className="button button--accent" href={consultationLink.href}>
              {consultationLink.label} <span aria-hidden="true">→</span>
            </Link>
          </div>
          <ul className="hero-rail">
            {HERO_SERVICES.map((service) => (
              <li key={service.href}>
                <Link href={service.href}>{service.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        {CAPTIONS.map((caption) => (
          <p key={caption.title} className="film-caption" aria-hidden="true">
            <span className="eyebrow">{caption.kicker}</span>
            <span className="film-caption-title">
              {caption.title} <em>{caption.accent}</em>
            </span>
          </p>
        ))}

        <a className="film-skip" href="#services">
          Skip to services ↓
        </a>
        <span className="film-progress" aria-hidden="true" />
      </div>
    </section>
  );
}
