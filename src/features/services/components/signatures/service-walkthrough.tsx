'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import type { Walkthrough } from '@/features/services/walkthroughs';

export function ServiceWalkthrough({ walkthrough }: { walkthrough: Walkthrough }) {
  const STEPS = walkthrough.steps;
  const [active, setActive] = useState(0);
  const stepRefs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const index = Number((entry.target as HTMLElement).dataset.index);
          if (!Number.isNaN(index)) setActive(index);
        }
      },
      // A thin band decides which step is current: mid-screen on desktop, lower on phones where
      // the sticky photo covers the top half of the viewport.
      {
        rootMargin: window.matchMedia('(max-width: 900px)').matches
          ? '-68% 0px -24% 0px'
          : '-45% 0px -45% 0px',
      },
    );
    stepRefs.current.forEach((node) => node && observer.observe(node));
    return () => observer.disconnect();
  }, []);

  const current = STEPS[active];

  return (
    <section className="insp-walk" aria-labelledby="insp-walk-title">
      <header className="insp-walk-head">
        <p className="eyebrow">{walkthrough.eyebrow}</p>
        <h2 id="insp-walk-title">
          {walkthrough.title[0]}
          <em>{walkthrough.title[1]}</em>
          {walkthrough.title[2]}
        </h2>
        <p>{walkthrough.intro}</p>
      </header>

      <div className="insp-walk-body">
        <div className="insp-stage" aria-hidden="true">
          {STEPS.map((step, index) => (
            <div key={step.id} className="insp-frame" data-active={index === active || undefined}>
              <Image src={step.photo.src} alt="" fill sizes="(max-width: 900px) 100vw, 60vw" />
            </div>
          ))}
          <div className="insp-grid" />
          <div className="insp-scan" />
          <span className="insp-corner insp-corner--tl" />
          <span className="insp-corner insp-corner--tr" />
          <span className="insp-corner insp-corner--bl" />
          <span className="insp-corner insp-corner--br" />
          <div
            key={current.id}
            className="insp-pin"
            style={{ left: `${current.pin.x}%`, top: `${current.pin.y}%` }}
          >
            <span className="insp-pin-ring" />
            <span className="insp-pin-dot" />
            <span className="insp-pin-label">{current.pin.label}</span>
          </div>
          <div className="insp-hud">
            <span className="insp-rec">{walkthrough.hud}</span>
            <span>
              {String(active + 1).padStart(2, '0')} / {String(STEPS.length).padStart(2, '0')}
            </span>
          </div>
          <div className="insp-progress">
            <span style={{ transform: `scaleX(${(active + 1) / STEPS.length})` }} />
          </div>
          <p className="insp-credit">Photo: {current.photo.credit} / Unsplash · illustrative</p>
        </div>

        <ol className="insp-steps">
          {STEPS.map((step, index) => (
            <li
              key={step.id}
              ref={(node) => {
                stepRefs.current[index] = node;
              }}
              data-index={index}
              data-active={index === active || undefined}
            >
              <span className="insp-step-num" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3>{step.title}</h3>
              <p>{step.check}</p>
              <div className="insp-finding">
                <span>{walkthrough.sampleLabel}</span>
                <p>{step.sample}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
