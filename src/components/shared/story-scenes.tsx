'use client';

import Image from 'next/image';
import Link from 'next/link';
import { type ReactNode, useCallback, useRef } from 'react';
import { consultationLink } from '@/config/navigation';
import { useScrollScene } from '@/features/services/components/scenes/use-scroll-scene';
import './story-scenes.css';

/** One client, one consultant: worried, planning, being helped, relaxed. */
const SCENES = [
  {
    name: 'listen',
    mood: 'Worried',
    alt: 'A client shows photos of a damaged wall while a consultant listens and takes notes',
    ask: 'The walls are damp and cracking. Where do I even start?',
    reply: 'Send us the location and a few photos. We will take it from there.',
  },
  {
    name: 'plan',
    mood: 'Reassured',
    alt: 'The consultant walks the client through a floor plan on a tablet',
    ask: 'What will the work involve?',
    reply: 'Here is the scope, with a written quote.',
  },
  {
    name: 'solve',
    mood: 'Looked after',
    alt: 'Painters repair the wall while the consultant checks the list beside the client',
    ask: 'Who do I call while the work is going on?',
    reply: 'Just us. One point of contact for the whole team.',
  },
  {
    name: 'relax',
    mood: 'Relaxed',
    alt: 'The client relaxes on a sofa in the finished room as the consultant waves goodbye',
    ask: 'So I only have to check the updates?',
    reply: 'Yes. Photographs and updates until the job is done.',
  },
] as const;

type StoryScenesProps = {
  titleId: string;
  title: ReactNode;
  steps: readonly { title: string; description: string }[];
};

/** A four-step process told as a chat that grows with the scroll, beside the picture it is about. */
export function StoryScenes({ titleId, title, steps }: StoryScenesProps) {
  const bars = useRef<(HTMLElement | null)[]>([]);
  const paint = useCallback((progress: number) => {
    bars.current.forEach((bar, index) => {
      if (bar) bar.style.scale = `${Math.min(1, Math.max(0, progress * 4 - index))} 1`;
    });
    return Math.min(SCENES.length - 1, Math.floor(progress * SCENES.length));
  }, []);
  const { track, step, jumpTo } = useScrollScene(paint);

  return (
    <section className="band band--tint story" aria-labelledby={titleId}>
      <div className="story-track" ref={track}>
        <div className="story-pin">
          <div className="story-side">
            <header>
              <p className="eyebrow">How it works</p>
              <h2 id={titleId}>{title}</h2>
            </header>

            <div className="story-chat">
              <p className="story-chat-head">
                <span aria-hidden="true">R</span>
                <strong>Rebuild</strong>
                <small>Illustrative conversation</small>
              </p>
              <ol className="story-thread">
                {SCENES.map((scene, index) => (
                  <li
                    key={scene.name}
                    data-shown={index <= step || undefined}
                    data-current={index === step || undefined}
                  >
                    <div>
                      <p className="story-day">
                        <strong>
                          {String(index + 1).padStart(2, '0')} · {steps[index]?.title}
                        </strong>
                        {steps[index]?.description}
                      </p>
                      <p className="story-bubble story-bubble--ask">
                        <small>Client</small>
                        {scene.ask}
                      </p>
                      <p className="story-bubble story-bubble--reply">
                        <small>Rebuild</small>
                        <span className="story-typing" aria-hidden="true">
                          <i />
                          <i />
                          <i />
                        </span>
                        <span className="story-reply-text">{scene.reply}</span>
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
              <Link className="button button--primary" href={consultationLink.href}>
                {consultationLink.label} <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>

          <div className="story-view">
            <figure className="story-stage">
              {SCENES.map((scene, index) => (
                <div
                  key={scene.name}
                  className="story-scene"
                  data-shown={index <= step || undefined}
                >
                  <Image
                    src={`/images/model/${scene.name}.jpg`}
                    alt={index === step ? scene.alt : ''}
                    fill
                    sizes="(max-width: 900px) 100vw, 62vw"
                  />
                </div>
              ))}
            </figure>
            <p className="story-mood" data-step={step}>
              <span>
                Client: <strong key={step}>{SCENES[step].mood}</strong>
              </span>
              <span className="story-mood-meter" aria-hidden="true">
                {SCENES.map((scene, index) => (
                  <i key={scene.name} data-on={index <= step || undefined} />
                ))}
              </span>
            </p>

            <ol className="story-steps">
              {steps.map((item, index) => (
                <li key={item.title} data-active={index === step || undefined}>
                  <button
                    type="button"
                    aria-label={`Step ${index + 1}: ${item.title}`}
                    aria-current={index === step ? 'step' : undefined}
                    onClick={() => jumpTo((index + 0.5) / steps.length)}
                  >
                    <i
                      ref={(node) => {
                        bars.current[index] = node;
                      }}
                    />
                  </button>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
