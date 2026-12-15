'use client';

import { useEffect, useId, useRef, useState, type ChangeEvent } from 'react';
import { MAX_PHOTO_BYTES, MAX_PHOTOS, PHOTO_TYPES } from './photos';

export type PickedPhoto = { id: string; file: File; preview: string };

type Props = {
  photos: readonly PickedPhoto[];
  onChange: (photos: PickedPhoto[]) => void;
  error?: string;
};

/** Optional photo picker with previews; files upload only when the form is submitted. */
export function PhotoPicker({ photos, onChange, error }: Props) {
  const id = useId();
  const [notice, setNotice] = useState<string | null>(null);

  // Release remaining preview URLs when the form unmounts.
  const latest = useRef(photos);
  useEffect(() => {
    latest.current = photos;
  }, [photos]);
  useEffect(() => () => latest.current.forEach((photo) => URL.revokeObjectURL(photo.preview)), []);

  function onPick(event: ChangeEvent<HTMLInputElement>) {
    const files = Array.from(event.target.files ?? []);
    event.target.value = '';
    const accepted: PickedPhoto[] = [];
    const problems: string[] = [];
    for (const file of files) {
      if (!PHOTO_TYPES.includes(file.type as (typeof PHOTO_TYPES)[number])) {
        problems.push(`${file.name}: use JPG, PNG or WebP.`);
      } else if (file.size > MAX_PHOTO_BYTES) {
        problems.push(`${file.name}: larger than 5 MB.`);
      } else if (photos.length + accepted.length >= MAX_PHOTOS) {
        problems.push(`Only ${MAX_PHOTOS} photos can be added.`);
        break;
      } else {
        accepted.push({ id: crypto.randomUUID(), file, preview: URL.createObjectURL(file) });
      }
    }
    setNotice(problems.length ? problems.join(' ') : null);
    if (accepted.length) onChange([...photos, ...accepted]);
  }

  function remove(photoId: string) {
    const removed = photos.find((photo) => photo.id === photoId);
    if (removed) URL.revokeObjectURL(removed.preview);
    onChange(photos.filter((photo) => photo.id !== photoId));
  }

  const message = error ?? notice;
  return (
    <div className="field field--wide photo-picker">
      <span>Photos (optional)</span>
      <p className="photo-picker-hint">
        Up to {MAX_PHOTOS} photos, JPG, PNG or WebP, 5 MB each. Photos are only seen by our team.
      </p>
      <ul className="photo-picker-grid">
        {photos.map((photo, index) => (
          <li key={photo.id}>
            {/* eslint-disable-next-line @next/next/no-img-element -- local blob preview */}
            <img src={photo.preview} alt={`Selected photo ${index + 1}`} />
            <button
              type="button"
              onClick={() => remove(photo.id)}
              aria-label={`Remove photo ${index + 1}`}
            >
              ×
            </button>
          </li>
        ))}
        {photos.length < MAX_PHOTOS ? (
          <li>
            <label className="photo-picker-add" htmlFor={id}>
              <span aria-hidden="true">+</span>
              Add photos
            </label>
            <input
              id={id}
              className="sr-only"
              type="file"
              accept={PHOTO_TYPES.join(',')}
              multiple
              onChange={onPick}
            />
          </li>
        ) : null}
      </ul>
      {message ? (
        <span className="field-error" role="alert">
          {message}
        </span>
      ) : null}
    </div>
  );
}
