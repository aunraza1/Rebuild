'use client';

import Image from 'next/image';
import { useCallback } from 'react';
import { SceneDots } from './scene-dots';
import { useScrollScene } from './use-scroll-scene';
import './scenes.css';

/** Ground floor first. `top` and `bottom` are each floor's inset within the cutaway, in percent. */
const FLOORS = [
  {
    name: 'Site operations & supervision',
    text: 'Staffing gaps: operations supervised and reported to your team.',
    top: 67.5,
    bottom: 12.5,
  },
  {
    name: 'Housekeeping & janitorial',
    text: 'Too many vendors: manpower, housekeeping and maintenance under one agreement.',
    top: 49.5,
    bottom: 32.5,
  },
  {
    name: 'Technical & support manpower',
    text: 'Technicians and support staff for your facility.',
    top: 31.5,
    bottom: 50.5,
  },
  {
    name: 'Electrical, plumbing & HVAC',
    text: 'Reactive maintenance: routine upkeep scheduled to reduce breakdowns.',
    top: 11.5,
    bottom: 68.5,
  },
];

export function FacilityScene() {
  const paint = useCallback(
    (progress: number) => Math.min(FLOORS.length - 1, Math.floor(progress * FLOORS.length)),
    [],
  );
  const { track, step, jumpTo } = useScrollScene(paint);

  return (
    <section className="band band--tint scene scene--facility" aria-labelledby="problems-title">
      <div className="scene-track" ref={track}>
        <div className="scene-pin">
          <div className="scene-copy">
            <p className="eyebrow">Scroll to switch on each floor</p>
            <h2 id="problems-title">
              Every system <span className="accent">in the building.</span>
            </h2>
            <ol className="scene-steps">
              {FLOORS.map((floor, index) => (
                <li key={floor.name} data-active={index === step || undefined}>
                  <button type="button" onClick={() => jumpTo((index + 0.5) / FLOORS.length)}>
                    <span>{String(index + 1).padStart(2, '0')}</span>
                    {floor.name}
                  </button>
                  <p>{floor.text}</p>
                </li>
              ))}
            </ol>
          </div>
          <div className="scene-stage">
            <div className="scene-layer">
              <Image
                src="/images/scenes/facility-off.jpg"
                alt="Cutaway of a four-storey office building"
                fill
                sizes="(max-width: 900px) 100vw, 65vw"
              />
            </div>
            {FLOORS.map((floor, index) => (
              <div
                key={floor.name}
                className="scene-layer scene-light"
                data-on={index <= step || undefined}
                style={{ clipPath: `inset(${floor.top}% 17% ${floor.bottom}% 17%)` }}
              >
                <Image
                  src="/images/scenes/facility-on.jpg"
                  alt=""
                  fill
                  sizes="(max-width: 900px) 100vw, 65vw"
                />
              </div>
            ))}
          </div>
          <SceneDots
            count={FLOORS.length}
            step={step}
            onJump={(index) => jumpTo((index + 0.5) / FLOORS.length)}
          />
        </div>
      </div>
    </section>
  );
}
