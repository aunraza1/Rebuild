'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

/** Whole sections that fade up as they enter (CSS transition on `data-reveal-pending`). */
const BLOCKS =
  '.band > *, .stack-head, .showcase-head, .showcase-row, .page-hero-inner > *, .service-hero-inner > *, .footer-statement, .footer-grid > *';
/** Framed photographs: a curtain wipe opens the frame while the image settles from a zoom. */
const PHOTOS =
  '.showcase-media, .service-card-media, .listing-media, .industries-media, .photo-figure, .signature-visual--photo, .problem-media, .about-story-media, .contact-panel-media, .xray-stage, .related-thumb, .solver-stage, .work-photo, .reel-frame, .swork-tile';
/**
 * Headings rise from behind a mask. Done with clip-path + transform rather than splitting into
 * lines: rewriting heading markup can race React hydration of streamed sections.
 */
const HEADINGS = 'main h2, .showcase-copy h3';
/** Items that cascade in one after another. */
const CASCADES =
  '.offers-list > li, .service-cards > li, .listing-cards > li, .showcase-list > li, .industries-list > li, .problem-cards > li, .solution-cards > li, .benefit-row > article, .svc-process > li, .audience-grid > li, .contact-ways-grid > li, .team-grid > li, .journey-cards > li, .risk-list > li, .report-benefits > li, .route > li, .reel-tiles > li, .swork-grid > li';

/** Large statements whose lines fill with ink as they scroll through the viewport. */
const INK_FILL = '.about-statement p, .footer-big';
/** Calls to action that lean toward a mouse pointer (never on touch screens). */
const MAGNETIC = '.button';
const MAGNET_STRENGTH = 0.3;
const MAGNET_MAX_PX = 12;

/** Elements already on screen at load are left alone so the first paint never flashes empty. */
const belowFold = (element: Element) => element.getBoundingClientRect().top > window.innerHeight;

/**
 * Site-wide scroll motion. Progressive enhancement throughout: content is fully visible without
 * JavaScript and for reduced-motion users; only elements below the fold are hidden, and only by
 * this component, which restores them on route change or unmount. Transform, opacity and
 * clip-path only, so it stays smooth on phones.
 */
export function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let cancelled = false;
    let revertGsap: (() => void) | undefined;
    const inked: HTMLElement[] = [];
    const detachMagnets: (() => void)[] = [];

    // Section fade-ups: cheap CSS transitions driven by one IntersectionObserver. They start
    // after the GSAP chunk loads, which is after hydration, so React never sees the
    // `data-reveal-pending` attribute while it hydrates streamed sections.
    let blocks: HTMLElement[] = [];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.removeAttribute('data-reveal-pending');
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: '0px 0px -8% 0px' },
    );

    // Wait for the page to finish loading and the browser to go idle, so streamed sections have
    // hydrated before any attribute or inline style is added to them.
    const ready = new Promise<void>((resolve) => {
      const whenIdle = () =>
        typeof window.requestIdleCallback === 'function'
          ? window.requestIdleCallback(() => resolve(), { timeout: 1500 })
          : setTimeout(resolve, 200);
      if (document.readyState === 'complete') whenIdle();
      else window.addEventListener('load', whenIdle, { once: true });
    });

    void ready
      .then(() => Promise.all([import('gsap'), import('gsap/ScrollTrigger')]))
      .then(([{ gsap }, { ScrollTrigger }]) => {
        if (cancelled) return;
        blocks = Array.from(document.querySelectorAll<HTMLElement>(BLOCKS)).filter(belowFold);
        blocks.forEach((element) => {
          element.setAttribute('data-reveal-pending', '');
          observer.observe(element);
        });
        gsap.registerPlugin(ScrollTrigger);
        const context = gsap.context(() => {
          gsap.utils.toArray<HTMLElement>(PHOTOS).filter(belowFold).forEach(revealPhoto);
          gsap.utils.toArray<HTMLElement>(HEADINGS).filter(belowFold).forEach(riseHeading);
          const items = gsap.utils.toArray<HTMLElement>(CASCADES).filter(belowFold);
          gsap.set(items, { autoAlpha: 0, y: 36 });
          ScrollTrigger.batch(items, {
            start: 'top 92%',
            once: true,
            onEnter: (batch) =>
              gsap.to(batch, {
                autoAlpha: 1,
                y: 0,
                duration: 0.9,
                ease: 'power3.out',
                stagger: 0.09,
                clearProps: 'opacity,visibility,transform',
              }),
          });
          gsap.utils.toArray<HTMLElement>(INK_FILL).forEach(inkFill);
          if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
            gsap.utils.toArray<HTMLElement>(MAGNETIC).forEach(magnetize);
          }
        });
        revertGsap = () => context.revert();

        function inkFill(element: HTMLElement) {
          element.setAttribute('data-ink-fill', '');
          inked.push(element);
          gsap.fromTo(
            element,
            { backgroundPosition: '0% 100%' },
            {
              backgroundPosition: '0% 0%',
              ease: 'none',
              scrollTrigger: { trigger: element, start: 'top 85%', end: 'bottom 50%', scrub: 0.6 },
            },
          );
        }

        function magnetize(button: HTMLElement) {
          const toX = gsap.quickTo(button, 'x', { duration: 0.5, ease: 'power3.out' });
          const toY = gsap.quickTo(button, 'y', { duration: 0.5, ease: 'power3.out' });
          const clamp = gsap.utils.clamp(-MAGNET_MAX_PX, MAGNET_MAX_PX);
          const onMove = (event: PointerEvent) => {
            const rect = button.getBoundingClientRect();
            toX(clamp((event.clientX - rect.left - rect.width / 2) * MAGNET_STRENGTH));
            toY(clamp((event.clientY - rect.top - rect.height / 2) * MAGNET_STRENGTH));
          };
          const onLeave = () => {
            gsap.to(button, { x: 0, y: 0, duration: 0.8, ease: 'elastic.out(1, 0.4)' });
          };
          button.addEventListener('pointermove', onMove);
          button.addEventListener('pointerleave', onLeave);
          detachMagnets.push(() => {
            button.removeEventListener('pointermove', onMove);
            button.removeEventListener('pointerleave', onLeave);
          });
        }

        function revealPhoto(frame: HTMLElement) {
          const radius = getComputedStyle(frame).borderTopLeftRadius || '0px';
          const image = frame.querySelector('img');
          const timeline = gsap.timeline({
            scrollTrigger: { trigger: frame, start: 'top 88%', once: true },
          });
          timeline.fromTo(
            frame,
            { clipPath: `inset(100% 0% 0% 0% round ${radius})` },
            {
              clipPath: `inset(0% 0% 0% 0% round ${radius})`,
              duration: 1.3,
              ease: 'expo.out',
              clearProps: 'clipPath',
            },
          );
          // Home photos already drift with scroll (data-parallax); don't fight their transform.
          if (image && !image.hasAttribute('data-parallax')) {
            timeline.fromTo(
              image,
              { scale: 1.22 },
              { scale: 1, duration: 1.7, ease: 'expo.out', clearProps: 'transform' },
              0,
            );
          }
        }

        function riseHeading(heading: HTMLElement) {
          gsap.fromTo(
            heading,
            { clipPath: 'inset(0% 0% 100% 0%)', yPercent: 40 },
            {
              // Negative bottom inset leaves room for descenders while the mask opens.
              clipPath: 'inset(0% 0% -20% 0%)',
              yPercent: 0,
              duration: 1.1,
              ease: 'expo.out',
              clearProps: 'clipPath,transform',
              scrollTrigger: { trigger: heading, start: 'top 90%', once: true },
            },
          );
        }
      });

    return () => {
      cancelled = true;
      observer.disconnect();
      blocks.forEach((element) => element.removeAttribute('data-reveal-pending'));
      detachMagnets.forEach((detach) => detach());
      revertGsap?.();
      inked.forEach((element) => element.removeAttribute('data-ink-fill'));
    };
  }, [pathname]);

  return null;
}
