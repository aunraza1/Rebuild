'use client';

import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import type { JsonFormState } from '@/hooks/use-json-form';
import './toast.css';

type ToastProps = {
  tone: 'success' | 'error';
  message: string;
  onClose: () => void;
};

/** A message pinned to the viewport. Success closes itself; errors stay until dismissed. */
export function Toast({ tone, message, onClose }: ToastProps) {
  useEffect(() => {
    if (tone !== 'success') return;
    const timer = window.setTimeout(onClose, 7000);
    return () => window.clearTimeout(timer);
  }, [tone, onClose]);

  // Portal: a transformed ancestor would otherwise trap `position: fixed`.
  return createPortal(
    <div className="toast" data-tone={tone} role={tone === 'error' ? 'alert' : 'status'}>
      <p>{message}</p>
      <button type="button" onClick={onClose} aria-label="Dismiss message">
        ×
      </button>
    </div>,
    document.body,
  );
}

/** Toast for the outcome of a `useJsonForm` submission. */
export function FormToast({ state, success }: { state: JsonFormState; success: string }) {
  // Each submission produces a new state object, so a dismissed toast can appear again.
  const [dismissed, setDismissed] = useState<JsonFormState | null>(null);
  if (state.status === 'idle' || state === dismissed) return null;
  return (
    <Toast
      key={state.status}
      tone={state.status}
      message={state.status === 'success' ? success : state.message}
      onClose={() => setDismissed(state)}
    />
  );
}
