'use client';

import Image from 'next/image';
import { useState, type CSSProperties, type ReactNode } from 'react';
import './problem-solver.css';

export type SolverItem = {
  title: string;
  description: string;
  answerTitle: string;
  answer: string;
  photo?: { src: string; alt: string };
};

const RESTING_SPLIT = 56;

/**
 * One photo, two readings: what goes wrong, and behind the divider how it is handled.
 * The divider is a native range input, so it works with touch and the keyboard.
 */
export function ProblemSolver({
  heading,
  items,
}: {
  heading: ReactNode;
  items: readonly SolverItem[];
}) {
  const [active, setActive] = useState(0);
  const [split, setSplit] = useState(RESTING_SPLIT);
  const current = items[active];

  return (
    <div className="solver">
      {heading}
      <ol className="solver-list">
        {items.map((item, index) => (
          <li key={item.title} data-active={index === active || undefined}>
            <button
              type="button"
              aria-pressed={index === active}
              onClick={() => {
                setActive(index);
                setSplit(RESTING_SPLIT);
              }}
            >
              <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
              {item.title}
            </button>
            <div className="solver-detail">
              <p>{item.description}</p>
              <p>
                <strong>{item.answerTitle}.</strong> {item.answer}
              </p>
            </div>
          </li>
        ))}
      </ol>

      <div className="solver-stage" style={{ '--split': `${split}%` } as CSSProperties}>
        {current.photo && (
          <Image
            key={current.photo.src}
            src={current.photo.src}
            alt={current.photo.alt}
            fill
            sizes="(max-width: 1000px) 100vw, 60vw"
          />
        )}
        <span className="solver-tag">The problem</span>
        <div className="solver-answer" key={active} aria-hidden="true">
          {current.photo && <Image src={current.photo.src} alt="" fill sizes="30vw" />}
          <div>
            <span>How we handle it</span>
            <strong>{current.answerTitle}</strong>
            <p>{current.answer}</p>
          </div>
        </div>
        <input
          type="range"
          min={4}
          max={96}
          value={split}
          onChange={(event) => setSplit(Number(event.target.value))}
          aria-label="Drag to compare the problem with how we handle it"
        />
        <span className="solver-handle" aria-hidden="true">
          ‹ ›
        </span>
      </div>
    </div>
  );
}
