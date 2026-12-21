'use client';

import Image from 'next/image';
import { useCallback, useRef } from 'react';
import { type SolverItem } from '../problem-solver';
import { SceneDots } from './scene-dots';
import { useScrollScene } from './use-scroll-scene';
import './scenes.css';

/** Scroll progress before the first stroke, so the old room is seen first. */
const LEAD = 0.06;
const SPAN = 0.9;
/** Uneven wet-paint edge: offsets (in % of height) sampled left to right across one stroke. */
const EDGE = [0, 2.4, 0.8, 3.6, 1.2, 2.8, 0.4, 3, 1];

/** Area of the new room painted by stroke `index` of `count`, down to `y` percent. */
function stroke(index: number, count: number, y: number) {
  const width = 100 / count;
  const left = index * width;
  const right = left + width + 0.3;
  const edge = EDGE.map((offset, point) => {
    const x = right - ((right - left) * point) / (EDGE.length - 1);
    return `${x}% ${y + offset}%`;
  });
  return `polygon(${left}% 0%, ${right}% 0%, ${edge.join(', ')})`;
}

export function RenovationScene({ items }: { items: SolverItem[] }) {
  const layers = useRef<(HTMLDivElement | null)[]>([]);
  const count = items.length;

  const paint = useCallback(
    (progress: number) => {
      const done = Math.min(1, Math.max(0, (progress - LEAD) / SPAN)) * count;
      const current = Math.min(count - 1, Math.max(0, Math.ceil(done - 0.001) - 1));
      layers.current.forEach((layer, index) => {
        if (!layer) return;
        const t = Math.min(1, Math.max(0, done - index));
        layer.style.clipPath = stroke(index, count, -4 + t * 104);
      });
      return current;
    },
    [count],
  );

  const { track, step, jumpTo } = useScrollScene(paint);

  return (
    <section className="band band--tint scene scene--room" aria-labelledby="problems-title">
      <div className="scene-track" ref={track}>
        <div className="scene-pin">
          <div className="scene-copy">
            <p className="eyebrow">Scroll to repaint the room</p>
            <h2 id="problems-title">
              Designed first, <span className="accent">then built.</span>
            </h2>
            <ol className="scene-steps">
              {items.map((item, index) => (
                <li key={item.title} data-active={index === step || undefined}>
                  <button type="button" onClick={() => jumpTo(LEAD + (SPAN * (index + 1)) / count)}>
                    <span>{String(index + 1).padStart(2, '0')}</span>
                    {item.title}
                  </button>
                  <p>
                    <strong>{item.answerTitle}.</strong> {item.answer}
                  </p>
                </li>
              ))}
            </ol>
          </div>
          <figure className="scene-stage">
            <div className="scene-layer">
              <Image
                src="/images/scenes/room-old.jpg"
                alt="Concept illustration of a worn living room before renovation"
                fill
                sizes="(max-width: 900px) 100vw, 65vw"
              />
            </div>
            {items.map((item, index) => (
              <div
                key={item.title}
                className="scene-layer"
                style={{ clipPath: stroke(index, count, -4) }}
                ref={(node) => {
                  layers.current[index] = node;
                }}
              >
                <Image
                  src="/images/scenes/room-new.jpg"
                  alt={index === 0 ? 'The same room after renovation' : ''}
                  fill
                  sizes="(max-width: 900px) 100vw, 65vw"
                />
              </div>
            ))}
          </figure>
          <SceneDots
            count={count}
            step={step}
            onJump={(index) => jumpTo(LEAD + (SPAN * (index + 1)) / count)}
          />
        </div>
      </div>
    </section>
  );
}
