'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef } from 'react';
import { phone, phoneDisplay, serviceArea, whatsapp } from '@/config/contact';
import { consultationLink } from '@/config/navigation';

/** Trust cues limited to commitments already stated in the service content. */
const ASSURANCES = [
  `Based in ${serviceArea}`,
  'One point of contact',
  'Written quote before work begins',
  'Updates for owners abroad',
] as const;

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
    kicker: 'Real estate · Bahria Town Karachi',
    title: 'The right property.',
    accent: 'The right beginning.',
  },
] as const;

const FADE = 0.06;

function captionOpacity(progress: number, from: number, to: number): number {
  if (progress <= from || progress >= to) return 0;
  return Math.min(1, (progress - from) / FADE, (to - progress) / FADE);
}

export function FilmHero() {
  const rootRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!root || !video || !canvas) return;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motion.matches) return;

    let cleanup: (() => void) | undefined;
    let cancelled = false;

    void import('./film-player').then(({ createHeroFilm }) => {
      if (cancelled) return;
      const loading = root.querySelector<HTMLElement>('.film-loading');
      root.setAttribute('data-film-loading', '');
      // Phones report preview-set progress, desktop the sharp video download; the film already
      // follows scroll meanwhile, and the indicator explains why it may look soft.
      const onProgress = (fraction: number) => {
        loading?.style.setProperty('--film-load', fraction.toFixed(3));
        if (fraction >= 1) root.removeAttribute('data-film-loading');
      };
      const film = createHeroFilm({
        video,
        canvas,
        onProgress,
        onSharpVideo: () => root.setAttribute('data-film-video', ''),
      });
      const intro = root.querySelector<HTMLElement>('.film-intro');
      const captions = Array.from(root.querySelectorAll<HTMLElement>('.film-caption'));

      const update = () => {
        const rect = root.getBoundingClientRect();
        const distance = rect.height - window.innerHeight;
        const progress = distance > 0 ? Math.min(1, Math.max(0, -rect.top / distance)) : 0;
        film.render(progress);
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
      // Scroll events already fire once per rendered frame; seeking straight away (rather than
      // on the next animation frame) keeps the film one frame closer to the finger.
      const onScroll = update;
      window.addEventListener('scroll', onScroll, { passive: true });
      film.ready
        .then(() => {
          if (cancelled) return;
          root.setAttribute('data-film-ready', '');
        })
        .catch((error: unknown) => {
          root.removeAttribute('data-film-loading');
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
        root.removeAttribute('data-film-video');
        root.removeAttribute('data-film-loading');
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
            src="/film/start.webp"
            alt=""
            fill
            priority
            sizes="(max-aspect-ratio: 16/9) 178vh, 100vw"
          />
          <video ref={videoRef} muted playsInline preload="none" />
          <canvas ref={canvasRef} />
        </div>
        <div className="film-scrim" aria-hidden="true" />

        <div className="film-intro">
          <p className="eyebrow">Rebuild Design &amp; Realty · {serviceArea}</p>
          <h1 id="home-title">
            Your property, <em className="accent">in one capable team.</em>
          </h1>
          <p className="lead">
            Inspection, renovation, construction, property and facility management, and real estate
            — planned, quoted and delivered by one partner.
          </p>
          <div className="actions">
            <Link className="button button--accent" href={consultationLink.href}>
              {consultationLink.label} <span aria-hidden="true">→</span>
            </Link>
            <a className="text-link" href={whatsapp}>
              WhatsApp us <span aria-hidden="true">↗</span>
            </a>
            <a className="text-link" href={`tel:${phone}`}>
              Call {phoneDisplay}
            </a>
          </div>
          <ul className="home-assurances" aria-label="How we work">
            {ASSURANCES.map((item) => (
              <li key={item}>{item}</li>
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
          Scroll to explore · Skip to services ↓
        </a>
        <p className="film-loading" role="status">
          <span className="film-loading-bar" aria-hidden="true" />
          Loading film
        </p>
        <p className="film-note">Illustrative AI-generated architectural film</p>
        <span className="film-progress" aria-hidden="true" />
      </div>
    </section>
  );
}
