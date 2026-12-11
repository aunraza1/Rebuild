'use client';

import { useState } from 'react';
import { RoomIllustration } from '../room-illustration';

const CHANGES = [
  ['Flooring', 'Worn tiles', 'Warm timber-look planks'],
  ['Walls', 'Yellowed paint', 'Soft neutral finish'],
  ['Lighting', 'Single ceiling light', 'Layered pendants'],
  ['Window', 'Heavy drapes', 'Light linen curtains'],
] as const;

export function RenovationCompare() {
  const [split, setSplit] = useState(50);

  return (
    <div className="signature signature--renovation">
      <div className="signature-visual compare">
        <div className="compare-layer">
          <RoomIllustration
            title="Illustration of the room before renovation"
            layers={{
              clean: true,
              furniture: true,
              assembled: true,
              curtains: true,
              lights: true,
              style: 'dated',
            }}
          />
        </div>
        <div className="compare-layer compare-after" style={{ clipPath: `inset(0 0 0 ${split}%)` }}>
          <RoomIllustration
            title="Illustration of the room after renovation"
            layers={{
              clean: true,
              furniture: true,
              assembled: true,
              curtains: true,
              lights: true,
              styled: true,
              tv: true,
              style: 'modern',
            }}
          />
        </div>
        <div className="compare-handle" style={{ left: `${split}%` }} aria-hidden="true" />
        <span className="compare-label compare-label--before">Before</span>
        <span className="compare-label compare-label--after">After</span>
        <label className="compare-range">
          <span className="sr-only">Compare before and after</span>
          <input
            type="range"
            min={0}
            max={100}
            value={split}
            onChange={(event) => setSplit(Number(event.target.value))}
            aria-valuetext={`${100 - split}% after shown`}
          />
        </label>
        <span className="illustrative-tag">Illustration</span>
      </div>
      <div className="signature-controls">
        <p className="eyebrow">Material transformation</p>
        <h3>Same room. A different way to live.</h3>
        <p>Drag the divider to compare. Typical changes we plan with you:</p>
        <dl className="change-list">
          {CHANGES.map(([area, before, after]) => (
            <div key={area}>
              <dt>{area}</dt>
              <dd>
                <s>{before}</s> → {after}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
