'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useCallback, useRef } from 'react';
import { SceneDots } from '@/features/services/components/scenes/scene-dots';
import { useScrollScene } from '@/features/services/components/scenes/use-scroll-scene';
import '@/features/services/components/scenes/scenes.css';
import './deal-scene.css';

const STAGES = [
  {
    name: 'Visit our office',
    src: '/images/scenes/re-1.jpg',
    problem: 'Not sure where to start',
    answer: 'Walk into our office and meet your property dealer in person.',
    alt: 'A client walks into the Rebuild Design & Realty office, where the dealer is waiting.',
  },
  {
    name: 'Tell us what you need',
    src: '/images/scenes/re-2-office.jpg',
    problem: 'Too many options',
    answer: 'We listen first: your budget, area, purpose and the size you need.',
    alt: 'Inside the Rebuild office, the dealer and the client talk at a table.',
  },
  {
    name: 'See the property',
    src: '/images/scenes/re-3-iso.jpg',
    problem: 'Photos can mislead',
    answer: 'Your dealer takes you to the property so you can judge it in person.',
    alt: 'The client and the dealer stand in front of a villa, talking about it.',
  },
  {
    name: 'Deal done',
    src: '/images/scenes/re-4-iso.jpg',
    problem: 'Handover',
    answer: 'The owner, you and your dealer meet at the property for the handover.',
    alt: 'The owner, the client and the dealer at the villa for the handover.',
  },
];

/** The buying story as four pictures that cross-fade while the visitor scrolls. */
export function DealScene() {
  const layers = useRef<(HTMLDivElement | null)[]>([]);

  const paint = useCallback((progress: number) => {
    const position = progress * (STAGES.length - 1);
    // Each picture holds, fades out, then the next fades in: the pictures differ a lot, so
    // overlapping them looks like a ghost. The pause between is the stage's own plain backdrop.
    layers.current.forEach((layer, index) => {
      if (!layer) return;
      const distance = Math.abs(position - index);
      layer.style.opacity = String(Math.min(1, Math.max(0, (0.5 - distance) / 0.2)));
    });
    return Math.min(STAGES.length - 1, Math.round(position));
  }, []);

  const { track, step, jumpTo } = useScrollScene(paint);

  return (
    <section className="band band--tint scene scene--deal" aria-labelledby="deal-title">
      <div className="scene-track" ref={track}>
        <div className="scene-pin">
          <div className="scene-copy">
            <p className="eyebrow">Scroll through a purchase</p>
            <h2 id="deal-title">
              From our office <span className="accent">to your keys.</span>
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
            <Link className="button button--primary deal-cta" href="/contact">
              Plan an office visit <span aria-hidden="true">→</span>
            </Link>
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
                  src={stage.src}
                  alt={index === step ? stage.alt : ''}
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
