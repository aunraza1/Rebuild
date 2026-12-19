'use client';

import Image from 'next/image';
import { useState, type PointerEvent } from 'react';
import { type SolverItem } from '../problem-solver';
import './scenes.css';

export function RenovationScene({ items }: { items: SolverItem[] }) {
  const [view, setView] = useState<'torch' | 'before' | 'after'>('torch');

  const move = (event: PointerEvent<HTMLDivElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty('--x', `${event.clientX - box.left}px`);
    event.currentTarget.style.setProperty('--y', `${event.clientY - box.top}px`);
  };

  return (
    <section className="band band--tint scene scene--room" aria-labelledby="problems-title">
      <header className="scene-head">
        <p className="eyebrow">Move over the old room to see the new one</p>
        <h2 id="problems-title">Designed first, then built.</h2>
      </header>
      <div className="lens" data-view={view} onPointerMove={move} onPointerDown={move}>
        <Image src="/images/scenes/room-new.jpg" alt="Renovated living room" fill sizes="100vw" />
        <div className="lens-old">
          <Image
            src="/images/scenes/room-old.jpg"
            alt="The same room before renovation"
            fill
            sizes="100vw"
          />
        </div>
        <span className="lens-ring" aria-hidden="true" />
      </div>
      <div className="lens-switch" role="group" aria-label="Choose what to show">
        {(['before', 'torch', 'after'] as const).map((option) => (
          <button
            key={option}
            type="button"
            aria-pressed={view === option}
            onClick={() => setView(option)}
          >
            {option === 'before' ? 'Before' : option === 'after' ? 'After' : 'Torch'}
          </button>
        ))}
      </div>
      <ul className="scene-answers">
        {items.map((item) => (
          <li key={item.title}>
            <strong>{item.title}</strong>
            <span>
              {item.answerTitle}. {item.answer}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
