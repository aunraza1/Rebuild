'use client';

import { HONEYPOT_FIELD } from '@/features/leads/honeypot';
import { useId } from 'react';
import { trackLead } from '@/lib/analytics';
import { FormToast } from '@/components/shared/toast';
import { useHydrated } from '@/hooks/use-hydrated';
import { useJsonForm } from '@/hooks/use-json-form';
import type { InquiryField } from '@/features/leads/schema';

export type SelectField = { name: string; label: string; options: readonly string[] };

type Props = {
  /** Stored with the lead, e.g. "a property inspection". */
  subject: string;
  heading?: string;
  selects?: readonly SelectField[];
  messageLabel?: string;
  submitLabel?: string;
  locationPlaceholder?: string;
};

/** Inquiry form: validated and stored on the server, then shown in the admin portal. */
export function InquiryForm({
  subject,
  heading = 'Send an inquiry',
  selects = [],
  messageLabel = 'Tell us what you need',
  submitLabel = 'Submit',
  locationPlaceholder = 'e.g. Precinct 10, Bahria Town',
}: Props) {
  const id = useId();
  const hydrated = useHydrated();
  const toBody = (values: Record<string, string>) => {
    const details: Record<string, string> = {};
    for (const [key, value] of Object.entries(values)) {
      if (key.startsWith('detail:')) details[key.slice(7)] = value;
    }
    return {
      [HONEYPOT_FIELD]: values[HONEYPOT_FIELD],
      subject,
      name: values.name,
      phone: values.phone,
      location: values.location,
      preferredDate: values.date,
      message: values.message,
      sourcePath: window.location.pathname,
      details,
    };
  };
  const { formRef, state, pending, errors, onSubmit } = useJsonForm('/api/inquiries', toBody, () =>
    trackLead(subject === 'booking a consultation' ? 'consultation' : 'property_inquiry'),
  );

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
      // A submit before hydration must not put personal details in the URL.
      method="post"
      onSubmit={onSubmit}
      noValidate
      aria-labelledby={`${id}-title`}
      aria-busy={pending || undefined}
    >
      <h3 id={`${id}-title`}>{heading}</h3>
      <div className="form-honeypot" aria-hidden="true">
        <label>
          Leave this empty
          <input name={HONEYPOT_FIELD} tabIndex={-1} autoComplete="new-password" defaultValue="" />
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
          <input id={`${id}-location`} name="location" placeholder={locationPlaceholder} />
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
      <button className="button button--primary" type="submit" disabled={pending || !hydrated}>
        {pending ? 'Sending…' : submitLabel} <span aria-hidden="true">→</span>
      </button>
      <FormToast
        state={state}
        success="Thank you. Your inquiry has been received and our team will contact you shortly."
      />
    </form>
  );
}
