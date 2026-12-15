'use client';

import { startTransition, useActionState, useEffect, useId, useRef, type FormEvent } from 'react';
import { LISTING_PURPOSES, LISTING_TYPES, SIZE_UNITS } from '@/lib/server/db/schema';
import { submitListing } from './actions';
import { LISTING_PURPOSE_LABELS, LISTING_TYPE_LABELS, SIZE_UNIT_LABELS } from './labels';
import type { ListingField, ListingFormState } from './schema';

const INITIAL: ListingFormState = { status: 'idle' };

/** Public "list your property" form. Saved for review; nothing is published automatically. */
export function ListingForm() {
  const id = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const [state, formAction, pending] = useActionState(submitListing, INITIAL);
  const errors = state.status === 'error' ? (state.fieldErrors ?? {}) : {};

  useEffect(() => {
    if (state.status === 'success') formRef.current?.reset();
    if (state.status === 'error') {
      formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
    }
  }, [state]);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const data = new FormData(event.currentTarget);
    startTransition(() => formAction(data));
  }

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
      onSubmit={onSubmit}
      noValidate
      aria-labelledby={`${id}-title`}
      aria-busy={pending || undefined}
    >
      <h3 id={`${id}-title`}>Property details</h3>
      <div className="form-honeypot" aria-hidden="true">
        <label>
          Company
          <input name="company" tabIndex={-1} autoComplete="off" />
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
      </div>
      <button className="button button--primary" type="submit" disabled={pending}>
        {pending ? 'Sending…' : 'Submit property'} <span aria-hidden="true">→</span>
      </button>
      <p className="form-note" role="status">
        {state.status === 'success'
          ? 'Thank you. Your property has been submitted for review. Our team will contact you before anything is published.'
          : null}
        {state.status === 'error' ? state.message : null}
      </p>
    </form>
  );
}
