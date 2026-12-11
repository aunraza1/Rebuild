'use client';

import { useState } from 'react';
import Image from 'next/image';
import { photos, type Photo } from '@/config/photos';

const STAGES: readonly { label: string; detail: string; photo: Photo }[] = [
  {
    label: 'Empty property',
    detail: 'Handover day: dust, debris and bare walls.',
    photo: photos.movingBoxes,
  },
  {
    label: 'Cleaning & preparation',
    detail: 'Deep cleaning and pest control before anything arrives.',
    photo: photos.movingBoxes,
  },
  {
    label: 'Furniture arrival',
    detail: 'Packed items unloaded room by room.',
    photo: photos.movingBoxes,
  },
  {
    label: 'Assembly & placement',
    detail: 'Furniture assembled and placed to your layout.',
    photo: photos.movingCouple,
  },
  {
    label: 'AC installation',
    detail: 'Indoor units mounted, piping and drainage checked.',
    photo: photos.acTechnician,
  },
  {
    label: 'TV & appliances',
    detail: 'TV mounted, appliances connected and tested.',
    photo: photos.livingRoom,
  },
  {
    label: 'Curtains & blinds',
    detail: 'Rods fixed, curtains hung and adjusted.',
    photo: photos.livingRoom,
  },
  {
    label: 'Lighting & electrical',
    detail: 'Light fittings installed and electrical points checked.',
    photo: photos.livingRoom,
  },
  {
    label: 'Move-in ready',
    detail: 'Organized, styled and ready for your first evening at home.',
    photo: photos.livingRoom,
  },
];

export function RelocationStory() {
  const [stage, setStage] = useState(0);
  const current = STAGES[stage];

  return (
    <div className="signature signature--relocation">
      <div className="signature-visual signature-visual--photo">
        {[...new Set(STAGES.map((item) => item.photo))].map((photo) => (
          <Image
            key={photo.src}
            src={photo.src}
            alt={photo === current.photo ? photo.alt : ''}
            aria-hidden={photo !== current.photo || undefined}
            fill
            sizes="(max-width: 1000px) 100vw, 60vw"
            data-active={photo === current.photo || undefined}
          />
        ))}
        <span className="illustrative-tag">
          Illustrative · Photo: {current.photo.credit} / Unsplash
        </span>
      </div>
      <div className="signature-controls">
        <p className="eyebrow">
          Stage {stage + 1} of {STAGES.length}
        </p>
        <h3>{current.label}</h3>
        <p>{current.detail}</p>
        <label className="range">
          <span className="sr-only">Move-in stage</span>
          <input
            type="range"
            min={0}
            max={STAGES.length - 1}
            value={stage}
            onChange={(event) => setStage(Number(event.target.value))}
            aria-valuetext={current.label}
          />
        </label>
        <ol className="stage-list">
          {STAGES.map((item, index) => (
            <li key={item.label}>
              <button
                type="button"
                aria-pressed={index === stage}
                data-done={index < stage || undefined}
                onClick={() => setStage(index)}
              >
                {item.label}
              </button>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
