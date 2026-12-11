'use client';

import { useState, type FormEvent } from 'react';
import { whatsappMessageUrl } from '@/config/contact';

const HOME_SIZES = ['Apartment / 1–2 bed', 'House / 3 bed', 'Villa / 4–5 bed', 'Larger home'];
const EXTRAS = [
  'Packing',
  'Deep cleaning',
  'Pest control',
  'AC installation',
  'TV & appliances',
  'Curtains & blinds',
  'Light fittings',
  'Unpacking & organizing',
];
const STEPS = ['Your move', 'Your home', 'Setup services', 'Your details'] as const;

type Estimate = {
  from: string;
  to: string;
  date: string;
  size: string;
  extras: string[];
  name: string;
  phone: string;
};

const EMPTY: Estimate = { from: '', to: '', date: '', size: '', extras: [], name: '', phone: '' };

/** Multi-step request that hands a structured moving brief to WhatsApp for a quote. */
export function MovingEstimate() {
  const [step, setStep] = useState(0);
  const [data, setData] = useState<Estimate>(EMPTY);
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const update = (patch: Partial<Estimate>) => setData((current) => ({ ...current, ...patch }));

  function validate(): string {
    if (step === 0 && (!data.from.trim() || !data.to.trim()))
      return 'Please add both moving-from and moving-to locations.';
    if (step === 1 && !data.size) return 'Please choose a home size.';
    if (step === 3 && (data.name.trim().length < 2 || !/^[+\d][\d\s-]{6,18}$/.test(data.phone)))
      return 'Please enter your name and a valid phone number.';
    return '';
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    const message = validate();
    setError(message);
    if (message) return;
    if (step < STEPS.length - 1) {
      setStep(step + 1);
      return;
    }
    const text = [
      'Hi Rebuild, I would like a moving estimate.',
      `Name: ${data.name}`,
      `Phone: ${data.phone}`,
      `From: ${data.from}`,
      `To: ${data.to}`,
      data.date && `Moving date: ${data.date}`,
      `Home size: ${data.size}`,
      data.extras.length > 0 && `Setup services: ${data.extras.join(', ')}`,
    ]
      .filter(Boolean)
      .join('\n');
    window.open(whatsappMessageUrl(text), '_blank', 'noopener,noreferrer');
    setSent(true);
  }

  return (
    <form className="estimate" onSubmit={onSubmit} noValidate aria-labelledby="estimate-title">
      <div className="estimate-head">
        <h3 id="estimate-title">Request a moving estimate</h3>
        <ol className="estimate-steps">
          {STEPS.map((label, index) => (
            <li
              key={label}
              aria-current={index === step ? 'step' : undefined}
              data-done={index < step || undefined}
            >
              {label}
            </li>
          ))}
        </ol>
      </div>

      {step === 0 && (
        <fieldset>
          <legend>Where are you moving?</legend>
          <label className="field">
            <span>Moving from *</span>
            <input value={data.from} onChange={(event) => update({ from: event.target.value })} />
          </label>
          <label className="field">
            <span>Moving to *</span>
            <input
              value={data.to}
              placeholder="e.g. Precinct 8, Bahria Town Karachi"
              onChange={(event) => update({ to: event.target.value })}
            />
          </label>
          <label className="field">
            <span>Preferred moving date</span>
            <input
              type="date"
              value={data.date}
              onChange={(event) => update({ date: event.target.value })}
            />
          </label>
        </fieldset>
      )}

      {step === 1 && (
        <fieldset className="option-grid">
          <legend>What size is your home?</legend>
          {HOME_SIZES.map((size) => (
            <label key={size} className="option">
              <input
                type="radio"
                name="size"
                checked={data.size === size}
                onChange={() => update({ size })}
              />
              <span>{size}</span>
            </label>
          ))}
        </fieldset>
      )}

      {step === 2 && (
        <fieldset className="option-grid">
          <legend>Which setup services should we include?</legend>
          {EXTRAS.map((extra) => (
            <label key={extra} className="option">
              <input
                type="checkbox"
                checked={data.extras.includes(extra)}
                onChange={(event) =>
                  update({
                    extras: event.target.checked
                      ? [...data.extras, extra]
                      : data.extras.filter((item) => item !== extra),
                  })
                }
              />
              <span>{extra}</span>
            </label>
          ))}
        </fieldset>
      )}

      {step === 3 && (
        <fieldset>
          <legend>Where should we send your estimate?</legend>
          <label className="field">
            <span>Full name *</span>
            <input
              autoComplete="name"
              value={data.name}
              onChange={(event) => update({ name: event.target.value })}
            />
          </label>
          <label className="field">
            <span>Phone / WhatsApp *</span>
            <input
              type="tel"
              autoComplete="tel"
              value={data.phone}
              onChange={(event) => update({ phone: event.target.value })}
            />
          </label>
        </fieldset>
      )}

      {error && (
        <p className="field-error" role="alert">
          {error}
        </p>
      )}
      <div className="estimate-actions">
        {step > 0 && (
          <button type="button" className="text-link" onClick={() => setStep(step - 1)}>
            ← Back
          </button>
        )}
        <button type="submit" className="button button--primary">
          {step < STEPS.length - 1 ? 'Continue →' : 'Send on WhatsApp ↗'}
        </button>
      </div>
      <p className="form-note" role="status">
        {sent
          ? 'WhatsApp opened with your moving brief. Send it to receive your quote.'
          : 'Estimates are confirmed after a survey where needed.'}
      </p>
    </form>
  );
}
