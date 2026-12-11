'use client';

import { useId, useState, type FormEvent } from 'react';
import { whatsappMessageUrl } from '@/config/contact';

export type SelectField = { name: string; label: string; options: readonly string[] };

type Props = {
  /** Used in the WhatsApp message, e.g. "a property inspection". */
  subject: string;
  heading?: string;
  selects?: readonly SelectField[];
  messageLabel?: string;
  submitLabel?: string;
};

type Errors = Partial<Record<'name' | 'phone' | 'message', string>>;

const PHONE_PATTERN = /^[+\d][\d\s-]{6,18}$/;

/**
 * There is no inquiry backend. The form validates input and opens a prefilled WhatsApp
 * conversation with the business; nothing is stored on this website.
 */
export function InquiryForm({
  subject,
  heading = 'Send an inquiry',
  selects = [],
  messageLabel = 'Tell us what you need',
  submitLabel = 'Continue on WhatsApp',
}: Props) {
  const id = useId();
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const value = (key: string) => String(data.get(key) ?? '').trim();
    const next: Errors = {};
    if (value('name').length < 2) next.name = 'Please enter your name.';
    if (!PHONE_PATTERN.test(value('phone'))) next.phone = 'Please enter a valid phone number.';
    if (value('message').length < 5) next.message = 'Please add a short description.';
    setErrors(next);
    if (Object.keys(next).length > 0) {
      event.currentTarget.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
      return;
    }
    const lines = [
      `Hi Rebuild, I would like to discuss ${subject}.`,
      `Name: ${value('name')}`,
      `Phone: ${value('phone')}`,
      value('location') && `Property location: ${value('location')}`,
      ...selects.map((field) => value(field.name) && `${field.label}: ${value(field.name)}`),
      value('date') && `Preferred date: ${value('date')}`,
      `Details: ${value('message')}`,
    ].filter(Boolean);
    window.open(whatsappMessageUrl(lines.join('\n')), '_blank', 'noopener,noreferrer');
    setSent(true);
  }

  const field = (name: keyof Errors) => ({
    id: `${id}-${name}`,
    name,
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `${id}-${name}-error` : undefined,
  });
  const error = (name: keyof Errors) =>
    errors[name] && (
      <span className="field-error" id={`${id}-${name}-error`}>
        {errors[name]}
      </span>
    );

  return (
    <form className="inquiry-form" onSubmit={onSubmit} noValidate aria-labelledby={`${id}-title`}>
      <h3 id={`${id}-title`}>{heading}</h3>
      <div className="form-grid">
        <label className="field">
          <span>Full name *</span>
          <input {...field('name')} autoComplete="name" required />
          {error('name')}
        </label>
        <label className="field">
          <span>Phone / WhatsApp *</span>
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
            <select id={`${id}-${select.name}`} name={select.name} defaultValue="">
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
      <button className="button button--primary" type="submit">
        {submitLabel} <span aria-hidden="true">↗</span>
      </button>
      <p className="form-note" role="status">
        {sent
          ? 'WhatsApp opened in a new tab with your details. Send the message there to reach us.'
          : 'Your details open in WhatsApp; nothing is stored on this website.'}
      </p>
    </form>
  );
}
