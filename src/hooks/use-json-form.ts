'use client';

import { useRef, useState, type FormEvent } from 'react';
import { formValues, sendJson } from '@/lib/api-client';

export type JsonFormState =
  | { status: 'idle' }
  | { status: 'success' }
  | { status: 'error'; message: string; fieldErrors: Record<string, string> };

/**
 * Submits a form as JSON, keeps typed values on failure, resets it on success and focuses the
 * first invalid field.
 */
export function useJsonForm(
  url: string,
  toBody: (values: Record<string, string>) => unknown | Promise<unknown> = (values) => values,
  onSuccess?: () => void,
) {
  const formRef = useRef<HTMLFormElement>(null);
  const [state, setState] = useState<JsonFormState>({ status: 'idle' });
  const [pending, setPending] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const form = event.currentTarget;
    setPending(true);
    let body: unknown;
    try {
      body = await toBody(formValues(form));
    } catch (error) {
      setPending(false);
      const message = error instanceof Error ? error.message : 'Something went wrong.';
      setState({ status: 'error', message, fieldErrors: {} });
      return;
    }
    const result = await sendJson(url, body);
    setPending(false);
    if (result.ok) {
      form.reset();
      onSuccess?.();
      setState({ status: 'success' });
      return;
    }
    setState({ status: 'error', message: result.error, fieldErrors: result.fieldErrors ?? {} });
    requestAnimationFrame(() => form.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus());
  }

  const errors = state.status === 'error' ? state.fieldErrors : {};
  return { formRef, state, pending, errors, onSubmit };
}
