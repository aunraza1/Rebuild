'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

/** Height of the fixed site header the pinned scene sits under. */
const HEADER = 80;

/** Share of the viewport before the pin where the steps already start advancing. */
const LEAD = 0.35;

/** Scroll progress (0–1) through a tall track whose content stays pinned. */
export function useScrollScene(onProgress: (progress: number) => number) {
  const track = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);

  useEffect(() => {
    const node = track.current;
    if (!node) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const pin = node.firstElementChild as HTMLElement;
      const range = node.offsetHeight - pin.offsetHeight;
      const lead = window.innerHeight * LEAD;
      const passed = HEADER - node.getBoundingClientRect().top + lead;
      setStep(onProgress(Math.min(1, Math.max(0, range > 0 ? passed / (range + lead) : 1))));
    };
    const schedule = () => {
      frame ||= requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [onProgress]);

  const jumpTo = useCallback((progress: number) => {
    const node = track.current;
    if (!node) return;
    const pin = node.firstElementChild as HTMLElement;
    const top = node.getBoundingClientRect().top + window.scrollY - HEADER;
    const lead = window.innerHeight * LEAD;
    window.scrollTo({ top: top - lead + (node.offsetHeight - pin.offsetHeight + lead) * progress });
  }, []);

  return { track, step, jumpTo };
}
