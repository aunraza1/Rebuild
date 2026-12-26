'use client';

import { useRouter } from 'next/navigation';
import { useCallback, useId, useRef, useState, useTransition } from 'react';
import { Toast } from '@/components/shared/toast';
import { sendJson } from '@/lib/api-client';

/** Permanently deletes a lead after confirmation (DELETE /api/admin/leads/[id]). */
export function DeleteLeadButton({
  id,
  name,
  redirectTo,
}: {
  id: string;
  name: string;
  /** Where to go once the lead is gone; omit to stay and refresh the list. */
  redirectTo?: string;
}) {
  const router = useRouter();
  const titleId = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [refreshing, startTransition] = useTransition();
  const busy = deleting || refreshing;
  const clearError = useCallback(() => setError(null), []);

  async function remove() {
    setDeleting(true);
    setError(null);
    const result = await sendJson(`/api/admin/leads/${id}`, {}, 'DELETE');
    setDeleting(false);
    dialog.current?.close();
    if (!result.ok) {
      setError(result.error);
      return;
    }
    startTransition(() => {
      if (redirectTo) router.push(redirectTo);
      router.refresh();
    });
  }

  return (
    <>
      <button
        type="button"
        className="button admin-delete"
        aria-label={`Delete lead from ${name}`}
        disabled={busy}
        onClick={() => dialog.current?.showModal()}
      >
        Delete
      </button>
      <dialog ref={dialog} className="admin-confirm" aria-labelledby={titleId}>
        <h2 id={titleId}>Delete this lead?</h2>
        <p>The lead from {name} will be removed permanently. This cannot be undone.</p>
        <div>
          <button type="button" className="button" onClick={() => dialog.current?.close()}>
            Cancel
          </button>
          <button type="button" className="button admin-delete" disabled={busy} onClick={remove}>
            {busy ? 'Deleting…' : 'Delete permanently'}
          </button>
        </div>
      </dialog>
      {error && <Toast tone="error" message={error} onClose={clearError} />}
    </>
  );
}
