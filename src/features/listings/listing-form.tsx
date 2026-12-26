'use client';

import { HONEYPOT_FIELD } from '@/features/leads/honeypot';
import { upload } from '@vercel/blob/client';
import { useId, useState } from 'react';
import { LISTING_PURPOSES, LISTING_TYPES, SIZE_UNITS } from '@/lib/server/db/schema';
import { trackLead } from '@/lib/analytics';
import { FormToast } from '@/components/shared/toast';
import { useHydrated } from '@/hooks/use-hydrated';
import { useJsonForm } from '@/hooks/use-json-form';
import { LISTING_PURPOSE_LABELS, LISTING_TYPE_LABELS, SIZE_UNIT_LABELS } from './labels';
import type { ListingField } from './schema';
import { PhotoPicker, type PickedPhoto } from './photo-picker';

/** Uploads picked photos straight to private Blob storage and returns their pathnames. */
async function uploadPhotos(photos: readonly PickedPhoto[]): Promise<string[]> {
  if (photos.length === 0) return [];
  const draft = crypto.randomUUID();
  try {
    const results = await Promise.all(
      photos.map((photo) => {
        const name = photo.file.name.replace(/[^\w.-]+/g, '-').slice(-80) || 'photo.jpg';
        return upload(`listings/${draft}/${name}`, photo.file, {
          access: 'private',
          handleUploadUrl: '/api/listings/upload',
          contentType: photo.file.type,
        });
      }),
    );
    return results.map((result) => result.pathname);
  } catch {
    throw new Error('Photos could not be uploaded. Remove them or try again.');
  }
}

/** Public "list your property" form. Saved for review; nothing is published automatically. */
export function ListingForm() {
  const id = useId();
  const hydrated = useHydrated();
  const [photos, setPhotos] = useState<PickedPhoto[]>([]);
  const { formRef, state, pending, errors, onSubmit } = useJsonForm(
    '/api/listings',
    async (values) => ({ ...values, photos: await uploadPhotos(photos) }),
    () => {
      photos.forEach((photo) => URL.revokeObjectURL(photo.preview));
      setPhotos([]);
      trackLead('property_listing');
    },
  );

  const field = (name: ListingField) => ({
    id: `${id}-${name}`,
    name,
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `${id}-${name}-error` : undefined,
  });
  const error = (name: ListingField) =>
    errors[name] && (
      <span className="field-error" id={`${id}-${name}-error`}>
        {errors[name]}
      </span>
    );

  return (
    <form
      ref={formRef}
      className="inquiry-form"
      // A submit before hydration must not put personal details in the URL.
      method="post"
      onSubmit={onSubmit}
      noValidate
      aria-labelledby={`${id}-title`}
      aria-busy={pending || undefined}
    >
      <h3 id={`${id}-title`}>Property details</h3>
      <div className="form-honeypot" aria-hidden="true">
        <label>
          Leave this empty
          <input name={HONEYPOT_FIELD} tabIndex={-1} autoComplete="new-password" defaultValue="" />
        </label>
      </div>
      <div className="form-grid">
        <label className="field">
          <span>Property type *</span>
          <select {...field('type')} defaultValue="" required>
            <option value="" disabled>
              Select…
            </option>
            {LISTING_TYPES.map((type) => (
              <option key={type} value={type}>
                {LISTING_TYPE_LABELS[type]}
              </option>
            ))}
          </select>
          {error('type')}
        </label>
        <label className="field">
          <span>Purpose *</span>
          <select {...field('purpose')} defaultValue="" required>
            <option value="" disabled>
              Select…
            </option>
            {LISTING_PURPOSES.map((purpose) => (
              <option key={purpose} value={purpose}>
                {LISTING_PURPOSE_LABELS[purpose]}
              </option>
            ))}
          </select>
          {error('purpose')}
        </label>
        <label className="field">
          <span>Size *</span>
          <input
            {...field('size')}
            inputMode="decimal"
            placeholder="e.g. 250"
            autoComplete="off"
            required
          />
          {error('size')}
        </label>
        <label className="field">
          <span>Unit *</span>
          <select {...field('sizeUnit')} defaultValue="sq_yd" required>
            {SIZE_UNITS.map((unit) => (
              <option key={unit} value={unit}>
                {SIZE_UNIT_LABELS[unit]}
              </option>
            ))}
          </select>
          {error('sizeUnit')}
        </label>
        <label className="field field--wide">
          <span>Location *</span>
          <input {...field('location')} placeholder="e.g. Precinct 10, Bahria Town" required />
          {error('location')}
        </label>
        <label className="field">
          <span>Your name *</span>
          <input {...field('ownerName')} autoComplete="name" placeholder="Full name" required />
          {error('ownerName')}
        </label>
        <label className="field">
          <span>Phone *</span>
          <input
            {...field('phone')}
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            placeholder="03xx xxxxxxx"
            required
          />
          {error('phone')}
        </label>
        <label className="field">
          <span>Email</span>
          <input {...field('email')} type="email" autoComplete="email" placeholder="Optional" />
          {error('email')}
        </label>
        <label className="field">
          <span>Expected price / rent</span>
          <input {...field('demand')} placeholder="Optional" />
          {error('demand')}
        </label>
        <label className="field field--wide">
          <span>Anything else we should know</span>
          <textarea
            {...field('description')}
            rows={4}
            placeholder="Condition, corner/park facing, possession status…"
          />
          {error('description')}
        </label>
        <PhotoPicker photos={photos} onChange={setPhotos} error={errors.photos} />
      </div>
      <button className="button button--primary" type="submit" disabled={pending || !hydrated}>
        {pending ? (photos.length ? 'Uploading…' : 'Sending…') : 'Submit property'}{' '}
        <span aria-hidden="true">→</span>
      </button>
      <FormToast
        state={state}
        success="Thank you. Your property has been submitted for review. Our team will contact you before anything is published."
      />
    </form>
  );
}
