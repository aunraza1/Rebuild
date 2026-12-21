'use client';

import Image from 'next/image';
import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from 'react';
import { cutaway, hiddenFindings } from './xray-content';
import { XrayLayer } from './xray-layer';

/** How close (in % of the stage width) the lens centre must be for a defect to count as found. */
const FOUND_DISTANCE = 9;
const TOUR_STEP_MS = 2600;
/** Glide on a laptop; a finger or pen takes the lens straight to where it points. */
const EASING = 0.12;
const KEY_STEP = 4;
/** Share of the house that must be on screen before the lens appears. */
const NEAR_FROM = 0.4;

const clamp = (value: number) => Math.min(100, Math.max(0, value));

/**
 * "Fresh paint" section: a lens the visitor drags across a finished house to see what an inspection
 * looks for behind it. The lens position lives in CSS variables so moving it never re-renders.
 */
export function XrayStage({ heading }: { heading: ReactNode }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const target = useRef({ x: hiddenFindings[1].x, y: hiddenFindings[1].y });
  const touched = useRef(false);
  const ease = useRef(EASING);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [found, setFound] = useState<ReadonlySet<string>>(new Set());
  const [showAll, setShowAll] = useState(false);
  const active = hiddenFindings.find((finding) => finding.id === activeId);

  function discover(id: string) {
    setActiveId(id);
    setFound((previous) => (previous.has(id) ? previous : new Set(previous).add(id)));
  }

  function aim(x: number, y: number) {
    touched.current = true;
    target.current = { x: clamp(x), y: clamp(y) };
    const hit = hiddenFindings.find(
      // The stage is about 1.15:1, so vertical distance is scaled to match horizontal percentages.
      (finding) => Math.hypot(finding.x - x, (finding.y - y) / 1.15) < FOUND_DISTANCE,
    );
    if (hit) discover(hit.id);
  }

  function onPointer(event: PointerEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    ease.current = event.pointerType === 'mouse' ? EASING : 1;
    aim(
      ((event.clientX - rect.left) / rect.width) * 100,
      ((event.clientY - rect.top) / rect.height) * 100,
    );
  }

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const position = { ...target.current };
    let frame = 0;
    let stop = 1;
    let visible = true;
    let lastStep = 0;

    const tick = (now: number) => {
      // Until the visitor takes over, the lens tours the defects so the idea is obvious.
      if (!touched.current && !reduced.matches && now - lastStep > TOUR_STEP_MS) {
        stop = (stop + 1) % hiddenFindings.length;
        target.current = { x: hiddenFindings[stop].x, y: hiddenFindings[stop].y };
        lastStep = now;
      }
      const step = reduced.matches ? 1 : ease.current;
      position.x += (target.current.x - position.x) * step;
      position.y += (target.current.y - position.y) * step;
      stage.style.setProperty('--x', `${position.x.toFixed(2)}%`);
      stage.style.setProperty('--y', `${position.y.toFixed(2)}%`);
      frame = visible ? requestAnimationFrame(tick) : 0;
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        // The lens only shows while the house is in view: hidden on arrival until the visitor reaches it.
        stage.toggleAttribute('data-near', entry.intersectionRatio >= NEAR_FROM);
        if (visible && !frame) frame = requestAnimationFrame(tick);
      },
      { threshold: [0, 0.2, 0.4, 0.6] },
    );
    observer.observe(stage);
    frame = requestAnimationFrame(tick);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="xray">
      {heading}
      <div
        ref={stageRef}
        className="xray-stage"
        data-all={showAll || undefined}
        role="group"
        aria-label="Inspection lens over a finished house. Use the numbered points or arrow keys."
        tabIndex={0}
        onPointerMove={onPointer}
        onPointerDown={onPointer}
        onKeyDown={(event) => {
          const moves: Record<string, [number, number]> = {
            ArrowLeft: [-KEY_STEP, 0],
            ArrowRight: [KEY_STEP, 0],
            ArrowUp: [0, -KEY_STEP],
            ArrowDown: [0, KEY_STEP],
          };
          const move = moves[event.key];
          if (!move) return;
          event.preventDefault();
          aim(target.current.x + move[0], target.current.y + move[1]);
        }}
      >
        <Image
          className="xray-photo"
          src={cutaway.src}
          alt={cutaway.alt}
          fill
          sizes="(max-width: 1000px) 100vw, 60vw"
        />
        <div className="xray-behind" aria-hidden="true">
          <Image
            className="xray-photo"
            src={cutaway.src}
            alt=""
            fill
            sizes="(max-width: 1000px) 100vw, 60vw"
          />
          <div className="xray-grid" />
          <XrayLayer />
        </div>
        <span className="xray-lens" aria-hidden="true" />
        {active && (
          <p
            key={active.id}
            className="xray-callout"
            aria-hidden="true"
            style={{ left: `${active.x}%`, top: `${active.y}%` }}
            data-side={active.side}
          >
            {active.title}
          </p>
        )}
        {hiddenFindings.map((finding, index) => (
          <button
            key={finding.id}
            type="button"
            className="xray-pin"
            style={{ left: `${finding.x}%`, top: `${finding.y}%` }}
            data-found={found.has(finding.id) || undefined}
            data-active={finding.id === activeId || undefined}
            aria-label={`Show finding: ${finding.title}`}
            onPointerDown={(event) => event.stopPropagation()}
            onClick={() => {
              aim(finding.x, finding.y);
              discover(finding.id);
            }}
          >
            {index + 1}
          </button>
        ))}
      </div>

      <div className="xray-rail">
        <p className="xray-count">
          <strong>{found.size}</strong> / {hiddenFindings.length} found
        </p>
        <ol className="xray-list">
          {hiddenFindings.map((finding, index) => (
            <li key={finding.id} data-active={finding.id === activeId || undefined}>
              <button
                type="button"
                aria-pressed={finding.id === activeId}
                onClick={() => {
                  aim(finding.x, finding.y);
                  discover(finding.id);
                }}
              >
                <span data-found={found.has(finding.id) || undefined}>{index + 1}</span>
                {finding.title}
              </button>
              <p>{finding.note}</p>
            </li>
          ))}
        </ol>
        <p className="sr-only" aria-live="polite">
          {active ? `${active.title}. ${active.note}` : ''}
        </p>
        <button
          type="button"
          className="xray-toggle"
          aria-pressed={showAll}
          onClick={() => setShowAll((value) => !value)}
        >
          {showAll ? 'Back to fresh paint' : 'See behind it all'}
        </button>
      </div>
      <p className="xray-credit">
        AI-generated concept illustration. Defects are drawn for illustration; this is not a real
        project or an inspected property.
      </p>
    </div>
  );
}
