import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { z } from 'zod';
import { requireAdmin } from '@/lib/server/auth/session';
import type { ListingStatus } from '@/lib/server/db/schema';
import { getListing } from '@/features/listings/service';
import {
  formatReference,
  formatSize,
  LISTING_PURPOSE_LABELS,
  LISTING_STATUS_LABELS,
  LISTING_TYPE_LABELS,
} from '@/features/listings/labels';
import { formatDate } from '@/features/leads/labels';
import { updateListingStatus } from '@/features/admin/actions';

export const metadata: Metadata = { title: 'Listing' };

const ACTIONS: { status: ListingStatus; label: string; primary?: boolean }[] = [
  { status: 'approved', label: 'Approve & publish', primary: true },
  { status: 'rejected', label: 'Reject' },
  { status: 'pending', label: 'Move back to pending' },
];

export default function ListingPage({ params }: PageProps<'/admin/listings/[id]'>) {
  return (
    <Suspense fallback={<p className="admin-loading">Loading listing…</p>}>
      <ListingDetail params={params} />
    </Suspense>
  );
}

async function ListingDetail({ params }: { params: PageProps<'/admin/listings/[id]'>['params'] }) {
  await requireAdmin();
  const { id } = await params;
  if (!z.string().uuid().safeParse(id).success) notFound();
  const listing = await getListing(id);
  if (!listing) notFound();

  const size = formatSize(listing.size, listing.sizeUnit);
  const rows: [string, string | null][] = [
    ['Type', LISTING_TYPE_LABELS[listing.type]],
    ['Purpose', LISTING_PURPOSE_LABELS[listing.purpose]],
    ['Size', size],
    ['Location', listing.location],
    ['Expected price / rent', listing.demand],
    ['Owner', listing.ownerName],
    ['Phone', listing.phone],
    ['Email', listing.email],
    ['Received', formatDate(listing.createdAt)],
    ['Approved', listing.approvedAt ? formatDate(listing.approvedAt) : null],
  ];

  return (
    <>
      <main className="admin-main admin-detail">
        <Link className="admin-back" href="/admin/listings">
          ← All listings
        </Link>
        <div className="admin-head">
          <div>
            <h1>{formatReference(listing.reference)}</h1>
            <span className="admin-status" data-status={listing.status}>
              {LISTING_STATUS_LABELS[listing.status]}
            </span>
          </div>
          <div className="admin-actions">
            {ACTIONS.filter((action) => action.status !== listing.status).map((action) => (
              <form key={action.status} action={updateListingStatus}>
                <input type="hidden" name="id" value={listing.id} />
                <input type="hidden" name="status" value={action.status} />
                <button
                  className={action.primary ? 'button button--primary' : 'button'}
                  type="submit"
                >
                  {action.label}
                </button>
              </form>
            ))}
          </div>
        </div>

        <p className="admin-public-preview">
          <strong>Public listing shows only:</strong> {LISTING_TYPE_LABELS[listing.type]} ·{' '}
          {LISTING_PURPOSE_LABELS[listing.purpose]} · {size} · Ref{' '}
          {formatReference(listing.reference)}
        </p>

        <div className="admin-detail-grid">
          <dl className="admin-fields">
            {rows.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value || '—'}</dd>
              </div>
            ))}
          </dl>
          <section className="admin-message" aria-labelledby="notes-title">
            <h2 id="notes-title">Owner notes</h2>
            <p>{listing.description || 'No additional notes.'}</p>
          </section>
        </div>
      </main>
    </>
  );
}
