'use client';

import { useRouter } from 'next/navigation';
import { useState, useTransition } from 'react';
import { sendJson } from '@/lib/api-client';

type Option = { value: string; label: string };

function useStatusUpdate(url: string) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [refreshing, startTransition] = useTransition();

  async function update(status: string) {
    setSaving(true);
    setError(null);
    const result = await sendJson(url, { status }, 'PATCH');
    setSaving(false);
    if (!result.ok) {
      setError(result.error);
      return;
    }
    startTransition(() => router.refresh());
  }

  return { update, error, busy: saving || refreshing };
}

/** Lead status dropdown + Update button (PATCH /api/admin/leads/[id]). */
export function LeadStatusForm({
  id,
  current,
  options,
}: {
  id: string;
  current: string;
  options: readonly Option[];
}) {
  const { update, error, busy } = useStatusUpdate(`/api/admin/leads/${id}`);
  const [value, setValue] = useState(current);

  return (
    <form
      className="admin-status-form"
      onSubmit={(event) => {
        event.preventDefault();
        void update(value);
      }}
    >
      <label htmlFor="status">Status</label>
      <select id="status" value={value} onChange={(event) => setValue(event.target.value)}>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <button className="button button--primary" type="submit" disabled={busy || value === current}>
        {busy ? 'Saving…' : 'Update'}
      </button>
      {error ? (
        <p className="field-error" role="alert">
          {error}
        </p>
      ) : null}
    </form>
  );
}

/** Approve / reject / pending buttons (PATCH /api/admin/listings/[id]). */
export function ListingStatusActions({
  id,
  actions,
  compact = false,
}: {
  id: string;
  actions: readonly (Option & { primary?: boolean })[];
  compact?: boolean;
}) {
  const { update, error, busy } = useStatusUpdate(`/api/admin/listings/${id}`);
  return (
    <div className={compact ? 'admin-actions admin-actions--compact' : 'admin-actions'}>
      {actions.map((action) => (
        <button
          key={action.value}
          type="button"
          className={action.primary ? 'button button--primary' : 'button'}
          disabled={busy}
          onClick={() => void update(action.value)}
        >
          {action.label}
        </button>
      ))}
      {error ? (
        <p className="field-error" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
