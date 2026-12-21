'use client';

import Image from 'next/image';
import { useCallback, useRef } from 'react';
import { SceneDots } from './scene-dots';
import { useScrollScene } from './use-scroll-scene';
import './scenes.css';

const STAGES = [
  {
    name: 'Keys & handover',
    problem: 'No one on the ground',
    answer: 'We take the keys, record the condition and agree what you need.',
  },
  {
    name: 'Regular visits',
    problem: 'Nobody checking in',
    answer: 'Scheduled checks of the exterior, garden, roof, tanks and every room.',
  },
  {
    name: 'Repairs handled',
    problem: 'Small issues become big repairs',
    answer: 'AC, plumbing, electrical and civil repairs arranged and supervised for you.',
  },
  {
    name: 'Upkeep & prevention',
    problem: 'Scattered expenses',
    answer: 'Wear fixed early, with expenses and updates kept in one place.',
  },
];

/** Four renders of the same house cross-fade as the visitor scrolls through a year of care. */
export function ManagementScene() {
  const layers = useRef<(HTMLDivElement | null)[]>([]);

  const paint = useCallback((progress: number) => {
    const position = progress * (STAGES.length - 1);
    layers.current.forEach((layer, index) => {
      if (!layer || index === 0) return;
      layer.style.opacity = String(Math.min(1, Math.max(0, position - (index - 1))));
    });
    return Math.min(STAGES.length - 1, Math.round(position));
  }, []);

  const { track, step, jumpTo } = useScrollScene(paint);

  return (
    <section
      className="band band--tint scene scene--light scene--care"
      aria-labelledby="problems-title"
    >
      <div className="scene-track" ref={track}>
        <div className="scene-pin">
          <div className="scene-copy">
            <p className="eyebrow">Scroll through the care</p>
            <h2 id="problems-title">
              Cared for, <span className="accent">from afar.</span>
            </h2>
            <ol className="scene-steps">
              {STAGES.map((stage, index) => (
                <li key={stage.name} data-active={index === step || undefined}>
                  <button type="button" onClick={() => jumpTo(index / (STAGES.length - 1))}>
                    <span>{String(index + 1).padStart(2, '0')}</span>
                    {stage.name}
                  </button>
                  <p>
                    <strong>{stage.problem}.</strong> {stage.answer}
                  </p>
                </li>
              ))}
            </ol>
          </div>
          <div className="scene-stage">
            {STAGES.map((stage, index) => (
              <div
                key={stage.name}
                className="scene-layer"
                style={index ? { opacity: 0 } : undefined}
                ref={(node) => {
                  layers.current[index] = node;
                }}
              >
                <Image
                  src={`/images/scenes/pm-${index + 1}.jpg`}
                  alt={index === step ? `3D model of a house: ${stage.name.toLowerCase()}` : ''}
                  fill
                  sizes="(max-width: 900px) 100vw, 65vw"
                />
              </div>
            ))}
          </div>
          <SceneDots
            count={STAGES.length}
            step={step}
            onJump={(index) => jumpTo(index / (STAGES.length - 1))}
          />
        </div>
      </div>
    </section>
  );
}
