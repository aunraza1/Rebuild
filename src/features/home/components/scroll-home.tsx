'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { inquiryUrl } from '@/config/contact';

const chapters = [
  {
    number: '01',
    label: 'Inspect',
    title: 'Start with a closer look.',
    description:
      'Understand the property before handover. Plan the repairs and finishing work your home needs.',
    href: '/services/property-inspection',
    action: 'Explore property inspection',
  },
  {
    number: '02',
    label: 'Move',
    title: 'Bring your life along.',
    description: 'Packing, transport and furniture placement, coordinated around your moving date.',
    href: '/services/complete-shifting',
    action: 'Plan your shifting',
  },
  {
    number: '03',
    label: 'Live',
    title: 'Make the space your own.',
    description:
      'From the first deep clean to the last curtain fitting. Bring your move-in essentials into one plan.',
    href: '/move-in-package',
    action: 'Explore the move-in package',
  },
] as const;

export function ScrollHome() {
  const rootRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    if (!root || !canvas) return;
    let disposed = false;
    let initializing = false;
    let cleanup: (() => void) | undefined;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');

    async function initialize() {
      if (!root || !canvas || motion.matches || cleanup || initializing) return;
      initializing = true;
      try {
        const [{ createHomeScene }, { gsap }, { ScrollTrigger }] = await Promise.all([
          import('./home-scene'),
          import('gsap'),
          import('gsap/ScrollTrigger'),
        ]);
        if (disposed || motion.matches) return;
        gsap.registerPlugin(ScrollTrigger);
        const scene = createHomeScene(canvas);
        let progress = 0;
        const resize = new ResizeObserver(([entry]) => {
          if (!entry) return;
          scene.resize(entry.contentRect.width, entry.contentRect.height);
          scene.render(progress);
        });
        if (canvas.parentElement) resize.observe(canvas.parentElement);
        const onContextLost = (event: Event) => {
          event.preventDefault();
          root.removeAttribute('data-scene-ready');
        };
        canvas.addEventListener('webglcontextlost', onContextLost);
        const trigger = ScrollTrigger.create({
          trigger: root,
          start: 'top top',
          end: 'bottom bottom',
          onUpdate: (self) => {
            progress = self.progress;
            root.style.setProperty('--story-progress', progress.toFixed(4));
            scene.render(progress);
          },
        });
        const context = gsap.context(() => {
          gsap.from('.story-intro > *', {
            y: 18,
            opacity: 0,
            duration: 0.8,
            stagger: 0.08,
            ease: 'power2.out',
            clearProps: 'all',
          });
          gsap.utils.toArray<HTMLElement>('.story-chapter .story-copy').forEach((copy) => {
            gsap.from(copy, {
              y: 28,
              opacity: 0,
              duration: 0.6,
              ease: 'power2.out',
              clearProps: 'all',
              scrollTrigger: { trigger: copy, start: 'top 80%', once: true },
            });
          });
        }, root);
        scene.render(0);
        root.setAttribute('data-scene-ready', 'true');
        cleanup = () => {
          trigger.kill();
          context.revert();
          resize.disconnect();
          canvas.removeEventListener('webglcontextlost', onContextLost);
          scene.dispose();
          root.removeAttribute('data-scene-ready');
          root.style.removeProperty('--story-progress');
        };
      } catch (error) {
        console.warn('The home scene is unavailable; showing the property photograph.', error);
      } finally {
        initializing = false;
      }
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          observer.disconnect();
          void initialize();
        }
      },
      { rootMargin: '200px' },
    );
    observer.observe(root);
    function onMotionChange() {
      cleanup?.();
      cleanup = undefined;
      if (!motion.matches) void initialize();
    }
    motion.addEventListener('change', onMotionChange);
    return () => {
      disposed = true;
      observer.disconnect();
      motion.removeEventListener('change', onMotionChange);
      cleanup?.();
    };
  }, []);

  return (
    <section className="home-story" ref={rootRef} aria-labelledby="home-title">
      <div className="story-stage" aria-hidden="true">
        <div className="story-photo">
          <Image
            src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1800&q=85"
            alt=""
            fill
            priority
            sizes="100vw"
          />
        </div>
        <div className="story-grid" />
        <div className="story-canvas">
          <canvas ref={canvasRef} />
        </div>
        <div className="story-progress">
          <span />
        </div>
      </div>
      <div className="story-chapters">
        <div className="story-chapter story-chapter--intro">
          <div className="story-copy story-intro">
            <p className="story-kicker">Design &amp; Realty · Bahria Town Karachi</p>
            <h1 id="home-title">
              A new address.
              <br />
              <em>A better beginning.</em>
            </h1>
            <p>
              From your first property inspection to the last curtain fitting. We help you find,
              move into and care for your home.
            </p>
            <div className="story-actions">
              <a className="button button--brass" href={inquiryUrl('planning my move')}>
                Plan your move <span aria-hidden="true">↗</span>
              </a>
              <Link className="story-link" href="/services">
                Explore our services <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
          <p className="story-scroll" aria-hidden="true">
            Scroll to assemble the study ↓
          </p>
        </div>
        {chapters.map((chapter) => (
          <section
            className="story-chapter"
            key={chapter.number}
            aria-labelledby={`chapter-${chapter.number}`}
          >
            <div className="story-copy">
              <p className="story-kicker">
                <span className="story-index">{chapter.number}</span> {chapter.label}
              </p>
              <h2 id={`chapter-${chapter.number}`}>{chapter.title}</h2>
              <p>{chapter.description}</p>
              <Link className="story-link" href={chapter.href}>
                {chapter.action} <span aria-hidden="true">→</span>
              </Link>
            </div>
            <div className="story-word" aria-hidden="true">
              {chapter.label}.
            </div>
          </section>
        ))}
      </div>
      <p className="story-note">Illustrative architectural study — not a property listing.</p>
    </section>
  );
}
