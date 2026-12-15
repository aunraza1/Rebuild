'use client';

import { useActionState, useEffect, useId, useRef, startTransition, type FormEvent } from 'react';
import { submitInquiry } from '@/features/leads/actions';
import type { InquiryField, InquiryState } from '@/features/leads/schema';

export type SelectField = { name: string; label: string; options: readonly string[] };

type Props = {
  /** Stored with the lead, e.g. "a property inspection". */
  subject: string;
  heading?: string;
  selects?: readonly SelectField[];
  messageLabel?: string;
  submitLabel?: string;
};

const INITIAL: InquiryState = { status: 'idle' };

/** Inquiry form: validated and stored on the server, then shown in the admin portal. */
export function InquiryForm({
  subject,
  heading = 'Send an inquiry',
  selects = [],
  messageLabel = 'Tell us what you need',
  submitLabel = 'Submit',
}: Props) {
  const id = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const [state, formAction, pending] = useActionState(submitInquiry, INITIAL);
  const errors = state.status === 'error' ? (state.fieldErrors ?? {}) : {};

  useEffect(() => {
    if (state.status === 'success') formRef.current?.reset();
    if (state.status === 'error') {
      formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
    }
  }, [state]);

  // Submitting manually (instead of `action=`) keeps the typed values if the server rejects them.
  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const data = new FormData(event.currentTarget);
    data.set('sourcePath', window.location.pathname);
    startTransition(() => formAction(data));
  }

  const field = (name: InquiryField) => ({
    id: `${id}-${name}`,
    name,
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `${id}-${name}-error` : undefined,
  });
  const error = (name: InquiryField) =>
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
      <h3 id={`${id}-title`}>{heading}</h3>
      <input type="hidden" name="subject" value={subject} />
      <div className="form-honeypot" aria-hidden="true">
        <label>
          Company
          <input name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <div className="form-grid">
        <label className="field">
          <span>Full name *</span>
          <input {...field('name')} autoComplete="name" required />
          {error('name')}
        </label>
        <label className="field">
          <span>Phone *</span>
          <input {...field('phone')} type="tel" autoComplete="tel" inputMode="tel" required />
          {error('phone')}
        </label>
        <label className="field">
          <span>Property location</span>
          <input
            id={`${id}-location`}
            name="location"
            placeholder="e.g. Precinct 10, Bahria Town"
          />
        </label>
        <label className="field">
          <span>Preferred date</span>
          <input id={`${id}-date`} name="date" type="date" />
        </label>
        {selects.map((select) => (
          <label className="field" key={select.name}>
            <span>{select.label}</span>
            <select id={`${id}-${select.name}`} name={`detail:${select.label}`} defaultValue="">
              <option value="">Select…</option>
              {select.options.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </label>
        ))}
        <label className="field field--wide">
          <span>{messageLabel} *</span>
          <textarea {...field('message')} rows={4} required />
          {error('message')}
        </label>
      </div>
      <button className="button button--primary" type="submit" disabled={pending}>
        {pending ? 'Sending…' : submitLabel} <span aria-hidden="true">→</span>
      </button>
      <p className="form-note" role="status">
        {state.status === 'success'
          ? 'Thank you. Your inquiry has been received and our team will contact you shortly.'
          : null}
        {state.status === 'error' ? state.message : null}
      </p>
    </form>
  );
}
