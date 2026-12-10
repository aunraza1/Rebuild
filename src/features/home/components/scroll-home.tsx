'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';

const chapters = [
  {
    number: '01',
    word: 'Inspect.',
    title: 'Start with a closer look.',
    description:
      'Understand the property before handover. Plan the repairs and finishing work your home needs.',
    href: '/services/property-inspection',
    action: 'Explore property inspection',
  },
  {
    number: '02',
    word: 'Move.',
    title: 'Bring your life along.',
    description: 'Packing, transport and furniture placement, coordinated around your moving date.',
    href: '/services/complete-shifting',
    action: 'Plan your shifting',
  },
  {
    number: '03',
    word: 'Live.',
    title: 'Make the space your own.',
    description:
      'From the first deep clean to the last curtain fitting. Bring your move-in essentials into one plan.',
    href: '/move-in-package',
    action: 'Explore the move-in package',
  },
];

export function ScrollHome() {
  const rootRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    if (!root || !canvas) return;
    let disposed = false;
    let cleanup: (() => void) | undefined;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    async function initialize() {
      if (!root || !canvas || motion.matches) return;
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
        if (canvas?.parentElement) resize.observe(canvas.parentElement);
        root?.setAttribute('data-scene-ready', 'true');
        const trigger = ScrollTrigger.create({
          trigger: root,
          start: 'top top',
          end: 'bottom bottom',
          onUpdate: (self) => {
            progress = self.progress;
            scene.render(progress);
          },
        });
        const context = gsap.context(() => {
          gsap.from('.story-kicker', { y: 16, opacity: 0, duration: 0.7, clearProps: 'all' });
        }, root);
        cleanup = () => {
          trigger.kill();
          context.revert();
          resize.disconnect();
          scene.dispose();
          root?.removeAttribute('data-scene-ready');
        };
        scene.render(0);
      } catch (error) {
        console.warn('The home scene is unavailable; showing the property photograph.', error);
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
    <section className="home-story" ref={rootRef} aria-label="From property to home">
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
        <div className="story-canvas">
          <canvas ref={canvasRef} />
        </div>
        <div className="story-orbit" />
      </div>
      <div className="story-chapters">
        {chapters.map((chapter) => (
          <section
            className="story-chapter"
            key={chapter.number}
            aria-labelledby={`chapter-${chapter.number}`}
          >
            <div className="story-copy">
              <div className="story-kicker">
                {chapter.number} / 03 <span>REBUILD · BAHRIA TOWN KARACHI</span>
              </div>
              {chapter.number === '01' ? (
                <h1 id={`chapter-${chapter.number}`}>{chapter.title}</h1>
              ) : (
                <h2 id={`chapter-${chapter.number}`}>{chapter.title}</h2>
              )}
              <p>{chapter.description}</p>
              <Link className="story-link" href={chapter.href}>
                {chapter.action} <span aria-hidden="true">↗</span>
              </Link>
            </div>
            <div className="story-word" aria-hidden="true">
              {chapter.word}
            </div>
            <div className="story-scroll">
              {chapter.number === '03'
                ? 'YOUR HOME. EVERY DETAIL.'
                : 'SCROLL TO BUILD YOUR NEXT CHAPTER ↓'}
            </div>
          </section>
        ))}
      </div>
    </section>
  );
}
