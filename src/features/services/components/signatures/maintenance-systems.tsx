'use client';

import { useState } from 'react';

const SYSTEMS = [
  {
    id: 'ac',
    label: 'Air conditioning',
    zone: { x: 8, y: 10, w: 40, h: 36 },
    signs: ['Weak cooling', 'Water dripping indoors', 'Unusual noise or smell'],
    work: 'Servicing, cleaning, gas top-up, drainage and repair.',
  },
  {
    id: 'electrical',
    label: 'Electrical',
    zone: { x: 52, y: 10, w: 40, h: 36 },
    signs: ['Tripping breakers', 'Warm or loose sockets', 'Flickering lights'],
    work: 'Fault finding, sockets, switches, fittings and distribution board checks.',
  },
  {
    id: 'plumbing',
    label: 'Plumbing',
    zone: { x: 8, y: 54, w: 26, h: 38 },
    signs: ['Low water pressure', 'Dripping taps', 'Slow or blocked drains'],
    work: 'Leak repair, taps and mixers, drainage, tanks and pumps.',
  },
  {
    id: 'leakage',
    label: 'Water leakage',
    zone: { x: 37, y: 54, w: 26, h: 38 },
    signs: ['Damp patches', 'Peeling paint', 'Stains on ceilings'],
    work: 'Trace the source, repair and treat affected surfaces.',
  },
  {
    id: 'finishes',
    label: 'Paint & walls',
    zone: { x: 66, y: 54, w: 26, h: 18 },
    signs: ['Scuffs and stains', 'Hairline cracks', 'Faded paint'],
    work: 'Crack filling, touch-ups and repainting.',
  },
  {
    id: 'openings',
    label: 'Doors & windows',
    zone: { x: 66, y: 74, w: 26, h: 18 },
    signs: ['Sticking doors', 'Faulty locks', 'Draughts and gaps'],
    work: 'Alignment, hinges, locks, handles and seals.',
  },
] as const;

export function MaintenanceSystems() {
  const [activeId, setActiveId] = useState<(typeof SYSTEMS)[number]['id']>('ac');
  const active = SYSTEMS.find((system) => system.id === activeId) ?? SYSTEMS[0];

  return (
    <div className="signature signature--maintenance">
      <div className="signature-visual systems-plan">
        <svg viewBox="0 0 100 100" aria-hidden="true">
          {SYSTEMS.map((system) => (
            <rect
              key={system.id}
              x={system.zone.x}
              y={system.zone.y}
              width={system.zone.w}
              height={system.zone.h}
              className="system-zone"
              data-active={system.id === activeId || undefined}
            />
          ))}
        </svg>
        <span className="illustrative-tag">Home systems</span>
      </div>
      <div className="signature-controls">
        <div className="system-tabs" role="tablist" aria-label="Home systems">
          {SYSTEMS.map((system) => (
            <button
              key={system.id}
              type="button"
              role="tab"
              id={`tab-${system.id}`}
              aria-selected={system.id === activeId}
              aria-controls="system-panel"
              tabIndex={system.id === activeId ? 0 : -1}
              onClick={() => setActiveId(system.id)}
              onKeyDown={(event) => {
                if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
                const index = SYSTEMS.findIndex((item) => item.id === activeId);
                const step = event.key === 'ArrowRight' ? 1 : -1;
                const next = SYSTEMS[(index + step + SYSTEMS.length) % SYSTEMS.length];
                setActiveId(next.id);
                document.getElementById(`tab-${next.id}`)?.focus();
              }}
            >
              {system.label}
            </button>
          ))}
        </div>
        <div id="system-panel" role="tabpanel" aria-labelledby={`tab-${active.id}`}>
          <h3>{active.label}</h3>
          <p className="eyebrow">Common signs</p>
          <ul className="sign-list">
            {active.signs.map((sign) => (
              <li key={sign}>{sign}</li>
            ))}
          </ul>
          <p>
            <strong>What we do: </strong>
            {active.work}
          </p>
        </div>
      </div>
    </div>
  );
}
