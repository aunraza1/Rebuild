'use client';

import { useState } from 'react';

type Hotspot = {
  id: string;
  x: number;
  y: number;
  title: string;
  check: string;
  sample: string;
};

const HOTSPOTS: readonly Hotspot[] = [
  {
    id: 'roof',
    x: 50,
    y: 14,
    title: 'Roof waterproofing',
    check: 'Roof slope, drainage outlets, cracked screed and signs of ponding.',
    sample: 'Blocked roof drain; water marks on the ceiling below.',
  },
  {
    id: 'crack',
    x: 24,
    y: 40,
    title: 'Wall cracks',
    check: 'Crack width, direction and location around openings and joints.',
    sample: 'Diagonal hairline crack above the bedroom window — monitor and re-plaster.',
  },
  {
    id: 'seepage',
    x: 78,
    y: 42,
    title: 'Seepage & dampness',
    check: 'Damp patches, efflorescence, peeling paint and musty smell near wet areas.',
    sample: 'Damp patch behind the bathroom wall, consistent with a concealed pipe leak.',
  },
  {
    id: 'electrical',
    x: 12,
    y: 70,
    title: 'Electrical',
    check: 'Distribution board, breakers, earthing, sockets and visible wiring.',
    sample: 'Unlabelled breakers and one loose socket plate in the lounge.',
  },
  {
    id: 'plumbing',
    x: 62,
    y: 76,
    title: 'Plumbing',
    check: 'Water pressure, taps, mixers, under-sink connections and drainage speed.',
    sample: 'Slow drain in the kitchen sink; minor drip at the mixer connection.',
  },
  {
    id: 'openings',
    x: 40,
    y: 66,
    title: 'Doors & windows',
    check: 'Alignment, locks, hinges, seals and glass condition.',
    sample: 'Main door rubs the frame; window seal gap on the west side.',
  },
  {
    id: 'flooring',
    x: 86,
    y: 88,
    title: 'Flooring',
    check: 'Hollow or cracked tiles, uneven levels and grout condition.',
    sample: 'Two hollow-sounding tiles near the balcony door.',
  },
];

export function InspectionHotspots() {
  const [activeId, setActiveId] = useState(HOTSPOTS[0].id);
  const active = HOTSPOTS.find((hotspot) => hotspot.id === activeId) ?? HOTSPOTS[0];

  return (
    <div className="signature signature--inspection">
      <div className="signature-visual inspection-plan">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <polygon points="6,24 50,6 94,24" fill="none" stroke="currentColor" strokeWidth="0.6" />
          <rect
            x="6"
            y="24"
            width="88"
            height="70"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.6"
          />
          <line x1="6" y1="58" x2="94" y2="58" stroke="currentColor" strokeWidth="0.4" />
          <line x1="50" y1="24" x2="50" y2="94" stroke="currentColor" strokeWidth="0.4" />
          <rect
            x="16"
            y="32"
            width="16"
            height="16"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.4"
          />
          <rect
            x="66"
            y="32"
            width="16"
            height="16"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.4"
          />
          <rect
            x="36"
            y="74"
            width="10"
            height="20"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.4"
          />
        </svg>
        {HOTSPOTS.map((hotspot, index) => (
          <button
            key={hotspot.id}
            type="button"
            className="hotspot"
            style={{ left: `${hotspot.x}%`, top: `${hotspot.y}%` }}
            aria-pressed={hotspot.id === activeId}
            aria-controls="inspection-detail"
            onClick={() => setActiveId(hotspot.id)}
          >
            <span aria-hidden="true">{index + 1}</span>
            <span className="sr-only">{hotspot.title}</span>
          </button>
        ))}
        <span className="illustrative-tag">Illustrative section</span>
      </div>
      <div className="signature-controls" id="inspection-detail" aria-live="polite">
        <p className="eyebrow">Inspection point</p>
        <h3>{active.title}</h3>
        <p>
          <strong>What we check: </strong>
          {active.check}
        </p>
        <div className="sample-finding">
          <span>Sample finding (illustrative)</span>
          <p>{active.sample}</p>
        </div>
        <ul className="chip-list">
          {HOTSPOTS.map((hotspot) => (
            <li key={hotspot.id}>
              <button
                type="button"
                aria-pressed={hotspot.id === activeId}
                onClick={() => setActiveId(hotspot.id)}
              >
                {hotspot.title}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
