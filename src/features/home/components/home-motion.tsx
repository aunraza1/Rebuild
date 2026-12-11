'use client';

import { useEffect } from 'react';

/**
 * Light, scroll-linked parallax on the service photographs. Transform-only, no pinning, no
 * scroll hijacking; skipped entirely for reduced-motion users and cleaned up on unmount.
 */
export function HomeMotion() {
  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motion.matches) return;
    let revert: (() => void) | undefined;
    let cancelled = false;

    void Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(
      ([{ gsap }, { ScrollTrigger }]) => {
        if (cancelled) return;
        gsap.registerPlugin(ScrollTrigger);
        const context = gsap.context(() => {
          gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((image) => {
            gsap.fromTo(
              image,
              { yPercent: -6, scale: 1.12 },
              {
                yPercent: 6,
                scale: 1.12,
                ease: 'none',
                scrollTrigger: {
                  trigger: image.parentElement,
                  start: 'top bottom',
                  end: 'bottom top',
                  scrub: true,
                },
              },
            );
          });
        });
        revert = () => context.revert();
      },
    );

    return () => {
      cancelled = true;
      revert?.();
    };
  }, []);

  return null;
}
