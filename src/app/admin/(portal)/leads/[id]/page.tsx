import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { z } from 'zod';
import { requireAdmin } from '@/lib/server/auth/session';
import { LEAD_STATUSES } from '@/lib/server/db/schema';
import { getLead } from '@/features/leads/service';
import { formatDate, STATUS_LABELS } from '@/features/leads/labels';
import { updateLeadStatus } from '@/features/admin/actions';

export const metadata: Metadata = { title: 'Lead' };

export default function LeadPage({ params }: PageProps<'/admin/leads/[id]'>) {
  return (
    <Suspense fallback={<p className="admin-loading">Loading lead…</p>}>
      <LeadDetail params={params} />
    </Suspense>
  );
}

async function LeadDetail({ params }: { params: PageProps<'/admin/leads/[id]'>['params'] }) {
  await requireAdmin();
  const { id } = await params;
  if (!z.string().uuid().safeParse(id).success) notFound();
  const lead = await getLead(id);
  if (!lead) notFound();

  const rows: [string, string | null][] = [
    ['Phone', lead.phone],
    ['Inquiry', lead.subject],
    ['Property location', lead.location],
    ['Preferred date', lead.preferredDate],
    ...Object.entries(lead.details),
    ['Submitted from', lead.sourcePath],
    ['Received', formatDate(lead.createdAt)],
    ['Last updated', formatDate(lead.updatedAt)],
  ];

  return (
    <>
      <main className="admin-main admin-detail">
        <Link className="admin-back" href="/admin/leads">
          ← All leads
        </Link>
        <div className="admin-head">
          <div>
            <h1>{lead.name}</h1>
            <span className="admin-status" data-status={lead.status}>
              {STATUS_LABELS[lead.status]}
            </span>
          </div>
          <form action={updateLeadStatus} className="admin-status-form">
            <input type="hidden" name="id" value={lead.id} />
            <label htmlFor="status">Status</label>
            <select id="status" name="status" defaultValue={lead.status} key={lead.status}>
              {LEAD_STATUSES.map((status) => (
                <option key={status} value={status}>
                  {STATUS_LABELS[status]}
                </option>
              ))}
            </select>
            <button className="button button--primary" type="submit">
              Update
            </button>
          </form>
        </div>

        <div className="admin-detail-grid">
          <dl className="admin-fields">
            {rows.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value || '—'}</dd>
              </div>
            ))}
          </dl>
          <section className="admin-message" aria-labelledby="message-title">
            <h2 id="message-title">Message</h2>
            <p>{lead.message}</p>
          </section>
        </div>
      </main>
    </>
  );
}
