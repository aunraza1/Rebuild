'use client';

import Image from 'next/image';
import { useCallback, useRef } from 'react';
import { SceneDots } from './scene-dots';
import { useScrollScene } from './use-scroll-scene';
import './scenes.css';

const STAGES = [
  {
    name: 'Foundation',
    problem: 'Scope that keeps changing',
    answer: 'Scope and materials are agreed in writing before work starts.',
  },
  {
    name: 'Grey structure',
    problem: 'Disconnected phases',
    answer: 'Structure, services and finishing scheduled as one programme.',
  },
  {
    name: 'Masonry',
    problem: 'Supervision from a distance',
    answer: 'Work is supervised on site, with progress shared with you.',
  },
  {
    name: 'Finished home',
    problem: 'Handover',
    answer: 'Completion walkthrough and next steps for finishing.',
  },
];

export function BuildScene() {
  const layers = useRef<(HTMLDivElement | null)[]>([]);
  const line = useRef<HTMLSpanElement>(null);

  const paint = useCallback((progress: number) => {
    let current = 0;
    let scan: number | null = null;
    layers.current.forEach((layer, index) => {
      if (!layer || index === 0) return;
      const t = Math.min(1, Math.max(0, (progress * 3 - (index - 1)) * 1.3 - 0.15));
      const top = t <= 0 ? 100 : t >= 1 ? 0 : 90 - t * 80;
      layer.style.clipPath = `inset(${top}% 0 0 0)`;
      if (t > 0.5) current = index;
      if (t > 0 && t < 1) scan = top;
    });
    if (line.current) {
      line.current.style.opacity = scan === null ? '0' : '1';
      if (scan !== null) line.current.style.translate = `0 ${scan}%`;
    }
    return current;
  }, []);

  const { track, step, jumpTo } = useScrollScene(paint);

  return (
    <section className="band band--tint scene scene--light" aria-labelledby="problems-title">
      <div className="scene-track" ref={track}>
        <div className="scene-pin">
          <div className="scene-copy">
            <p className="eyebrow">Scroll to build</p>
            <h2 id="problems-title">
              Planned, supervised, <span className="accent">delivered.</span>
            </h2>
            <ol className="scene-steps">
              {STAGES.map((stage, index) => (
                <li key={stage.name} data-active={index === step || undefined}>
                  <button type="button" onClick={() => jumpTo(index / 3)}>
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
                data-finished={index === 3 || undefined}
                style={index ? { clipPath: 'inset(100% 0 0 0)' } : undefined}
                ref={(node) => {
                  layers.current[index] = node;
                }}
              >
                <Image
                  src={`/images/scenes/build-${index + 1}.jpg`}
                  alt={index === step ? `3D model of a house: ${stage.name.toLowerCase()}` : ''}
                  fill
                  sizes="(max-width: 900px) 100vw, 65vw"
                />
              </div>
            ))}
            <span className="scene-scan" ref={line} aria-hidden="true" />
          </div>
          <SceneDots count={STAGES.length} step={step} onJump={(index) => jumpTo(index / 3)} />
        </div>
      </div>
    </section>
  );
}
