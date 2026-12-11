'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

const TARGETS =
  '.band > *, .showcase-head, .showcase-row, .page-hero-inner > *, .service-hero-inner > *, .footer-statement, .footer-grid > *';

/**
 * Fades sections in as they enter the viewport. Only elements this component is watching
 * (`data-reveal-pending`) start hidden, so content without JavaScript, for reduced-motion users,
 * or streamed in later (Suspense) is never left invisible.
 */
export function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const elements = Array.from(document.querySelectorAll<HTMLElement>(TARGETS));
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
    elements.forEach((element) => {
      const { top } = element.getBoundingClientRect();
      // Anything already on screen shows immediately, so the first paint never flashes empty.
      if (top < window.innerHeight) return;
      element.setAttribute('data-reveal-pending', '');
      observer.observe(element);
    });
    return () => {
      observer.disconnect();
      elements.forEach((element) => element.removeAttribute('data-reveal-pending'));
    };
  }, [pathname]);

  return null;
}
