'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { photos, type Photo } from '@/config/photos';

type Pin = { x: number; y: number; label: string };

type Step = {
  id: string;
  title: string;
  check: string;
  sample: string;
  photo: Photo;
  /** Focus point on the photo, in percent, where the scan reticle settles. */
  pin: Pin;
};

const STEPS: readonly Step[] = [
  {
    id: 'walk',
    title: 'Site walk & brief',
    check: 'We walk the whole property with you, agree the scope and note visible concerns first.',
    sample: 'Owner flagged a ceiling stain upstairs; added to the priority list.',
    photo: photos.inspectTeamPointing,
    pin: { x: 58, y: 52, label: 'Scope agreed' },
  },
  {
    id: 'walls',
    title: 'Walls & cracks',
    check: 'Crack width, direction and location around openings, joints and block walls.',
    sample: 'Diagonal hairline crack above a window — monitor and re-plaster.',
    photo: photos.inspectMeasuringWall,
    pin: { x: 46, y: 44, label: 'Measuring' },
  },
  {
    id: 'structure',
    title: 'Structure & slab',
    check: 'Reinforcement, cover, slab levels and workmanship on under-construction homes.',
    sample: 'Spacer blocks missing in one bay; corrected before the pour.',
    photo: photos.inspectRebar,
    pin: { x: 45, y: 56, label: 'Steel check' },
  },
  {
    id: 'seepage',
    title: 'Seepage & dampness',
    check: 'Damp patches, efflorescence, peeling paint, roof drains and wet-area walls.',
    sample: 'Damp patch behind a bathroom wall, consistent with a concealed pipe leak.',
    photo: photos.wallCrack,
    pin: { x: 50, y: 48, label: 'Moisture' },
  },
  {
    id: 'services',
    title: 'Electrical, doors & fittings',
    check: 'Distribution board, earthing, sockets, door alignment, locks and window seals.',
    sample: 'Unlabelled breakers and a main door rubbing its frame.',
    photo: photos.inspectDoorCheck,
    pin: { x: 64, y: 30, label: 'Fitting check' },
  },
  {
    id: 'report',
    title: 'Clear written report',
    check: 'Photos, findings ranked by urgency and recommended next steps, shared with you.',
    sample: '3 urgent, 6 routine, 4 cosmetic items — with suggested fixes.',
    photo: photos.inspectEngineersPlans,
    pin: { x: 80, y: 34, label: 'Report' },
  },
];

export function InspectionWalkthrough() {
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
        <p className="eyebrow">On site</p>
        <h2 id="insp-walk-title">
          How our team <em>inspects</em> a property.
        </h2>
        <p>Scroll through a typical visit, from the first walk-through to the written report.</p>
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
            <span className="insp-rec">Inspection in progress</span>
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
                <span>Sample finding (illustrative)</span>
                <p>{step.sample}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
