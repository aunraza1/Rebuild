import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { z } from 'zod';
import { requireAdmin } from '@/lib/server/auth/session';
import type { Listing, ListingStatus } from '@/lib/server/db/schema';
import { getListing } from '@/features/listings/service';
import {
  formatReference,
  formatSize,
  LISTING_PURPOSE_LABELS,
  LISTING_STATUS_LABELS,
  LISTING_TYPE_LABELS,
} from '@/features/listings/labels';
import { formatDate } from '@/features/leads/labels';
import { photoUrl } from '@/features/listings/photos';
import { ListingStatusActions } from '@/features/admin/shell/status-controls';

export const metadata: Metadata = { title: 'Listing' };

const ACTIONS: { status: ListingStatus; label: string; primary?: boolean }[] = [
  { status: 'approved', label: 'Approve & publish', primary: true },
  { status: 'rejected', label: 'Reject' },
  { status: 'pending', label: 'Move back to pending' },
];

/** Second timeline step: what happened at review and when. */
function reviewStep(listing: Listing): { label: string; date: string } {
  if (listing.status === 'approved') {
    return {
      label: 'Approved & published',
      date: formatDate(listing.approvedAt ?? listing.updatedAt),
    };
  }
  if (listing.status === 'rejected') {
    return { label: 'Rejected', date: formatDate(listing.updatedAt) };
  }
  return { label: 'Awaiting review', date: 'Pending' };
}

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
  const reference = formatReference(listing.reference);
  const decided = listing.status !== 'pending';
  const review = reviewStep(listing);

  const property: [string, string | null][] = [
    ['Type', LISTING_TYPE_LABELS[listing.type]],
    ['Purpose', LISTING_PURPOSE_LABELS[listing.purpose]],
    ['Size', size],
    ['Location', listing.location],
    ['Expected price / rent', listing.demand],
  ];

  return (
    <main className="admin-main listing-detail">
      <Link className="admin-back" href="/admin/listings">
        ← All listings
      </Link>

      <header className="listing-detail-head">
        <div>
          <p className="listing-detail-kicker">
            {LISTING_TYPE_LABELS[listing.type]} · {LISTING_PURPOSE_LABELS[listing.purpose]}
          </p>
          <h1>
            {reference} <span>{size}</span>
          </h1>
          <div className="listing-detail-meta">
            <span className="admin-status" data-status={listing.status}>
              {LISTING_STATUS_LABELS[listing.status]}
            </span>
            <span>Received {formatDate(listing.createdAt)}</span>
          </div>
        </div>
        <ListingStatusActions
          id={listing.id}
          actions={ACTIONS.filter((action) => action.status !== listing.status).map((action) => ({
            value: action.status,
            label: action.label,
            primary: action.primary,
          }))}
        />
      </header>

      <section className="listing-public" aria-label="Public preview">
        <p>
          {listing.status === 'approved'
            ? 'Live on /properties as'
            : 'If approved, the website shows only'}
        </p>
        <div className="listing-public-card">
          <span>
            {LISTING_PURPOSE_LABELS[listing.purpose]} · Ref {reference}
          </span>
          <strong>{LISTING_TYPE_LABELS[listing.type]}</strong>
          <em>{size}</em>
          <small>Bahria Town Karachi</small>
        </div>
      </section>

      <div className="listing-detail-grid">
        <div className="listing-detail-main">
          <section className="admin-card" aria-labelledby="photos-title">
            <h2 id="photos-title">
              Photos <span>{listing.photos.length}</span>
            </h2>
            {listing.photos.length ? (
              <ul className="listing-gallery">
                {listing.photos.map((path, index) => (
                  <li key={path}>
                    <a href={photoUrl(path)} target="_blank" rel="noopener noreferrer">
                      {/* eslint-disable-next-line @next/next/no-img-element -- private, auth-gated photo */}
                      <img src={photoUrl(path)} alt={`Owner photo ${index + 1}`} loading="lazy" />
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="admin-muted">The owner did not upload photos.</p>
            )}
          </section>

          <section className="admin-card" aria-labelledby="property-title">
            <h2 id="property-title">Property</h2>
            <dl className="admin-dl">
              {property.map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value || '—'}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="admin-card" aria-labelledby="notes-title">
            <h2 id="notes-title">Owner notes</h2>
            <p className="admin-notes">{listing.description || 'No additional notes.'}</p>
          </section>
        </div>

        <aside className="listing-detail-side">
          <section className="admin-card" aria-labelledby="owner-title">
            <h2 id="owner-title">Owner</h2>
            <p className="listing-owner-name">{listing.ownerName}</p>
            <ul className="listing-contact">
              <li>
                <span>Phone</span>
                <span className="listing-phone">{listing.phone}</span>
              </li>
              <li>
                <span>Email</span>
                {listing.email ? <a href={`mailto:${listing.email}`}>{listing.email}</a> : '—'}
              </li>
            </ul>
          </section>

          <section className="admin-card" aria-labelledby="timeline-title">
            <h2 id="timeline-title">Timeline</h2>
            <ol className="listing-timeline">
              <li data-done>
                <strong>Submitted</strong>
                <span>{formatDate(listing.createdAt)}</span>
              </li>
              <li data-done={decided || undefined}>
                <strong>{review.label}</strong>
                <span>{review.date}</span>
              </li>
            </ol>
          </section>
        </aside>
      </div>
    </main>
  );
}
