import type { Metadata } from 'next';
import Link from 'next/link';
import { Suspense } from 'react';
import { requireAdmin } from '@/lib/server/auth/session';
import { LISTING_STATUSES, type ListingStatus } from '@/lib/server/db/schema';
import { listingCounts, listListings } from '@/features/listings/service';
import {
  formatReference,
  formatSize,
  LISTING_PURPOSE_LABELS,
  LISTING_STATUS_LABELS,
  LISTING_TYPE_LABELS,
} from '@/features/listings/labels';
import { formatDate } from '@/features/leads/labels';

export const metadata: Metadata = { title: 'Listings' };

export default function ListingsPage({ searchParams }: PageProps<'/admin/listings'>) {
  return (
    <Suspense fallback={<p className="admin-loading">Loading listings…</p>}>
      <Listings searchParams={searchParams} />
    </Suspense>
  );
}

async function Listings({
  searchParams,
}: {
  searchParams: PageProps<'/admin/listings'>['searchParams'];
}) {
  await requireAdmin();
  const raw = (await searchParams).status;
  const status = LISTING_STATUSES.find((s) => s === raw) as ListingStatus | undefined;
  const [rows, counts] = await Promise.all([listListings(status), listingCounts()]);
  const all = Object.values(counts).reduce((sum, n) => sum + n, 0);

  return (
    <>
      <main className="admin-main">
        <div className="admin-head">
          <div>
            <h1>Property listings</h1>
            <p>
              Submitted from the website. Approved listings appear publicly with type and size only.
            </p>
          </div>
        </div>

        <nav className="admin-tabs" aria-label="Filter by status">
          <Link href="/admin/listings" aria-current={!status ? 'page' : undefined}>
            All <span>{all}</span>
          </Link>
          {LISTING_STATUSES.map((s) => (
            <Link
              key={s}
              href={`/admin/listings?status=${s}`}
              aria-current={status === s ? 'page' : undefined}
            >
              {LISTING_STATUS_LABELS[s]} <span>{counts[s]}</span>
            </Link>
          ))}
        </nav>

        {rows.length === 0 ? (
          <p className="admin-empty">
            {all === 0
              ? 'No property submissions yet. They will appear here from /list-your-property.'
              : 'No listings with this status.'}
          </p>
        ) : (
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th scope="col">Ref</th>
                  <th scope="col">Received</th>
                  <th scope="col">Property</th>
                  <th scope="col">Size</th>
                  <th scope="col">Location</th>
                  <th scope="col">Owner</th>
                  <th scope="col">Status</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((listing) => (
                  <tr key={listing.id}>
                    <td>
                      <Link href={`/admin/listings/${listing.id}`}>
                        {formatReference(listing.reference)}
                      </Link>
                    </td>
                    <td>{formatDate(listing.createdAt)}</td>
                    <td>
                      {LISTING_TYPE_LABELS[listing.type]} ·{' '}
                      {LISTING_PURPOSE_LABELS[listing.purpose]}
                    </td>
                    <td>{formatSize(listing.size, listing.sizeUnit)}</td>
                    <td>{listing.location}</td>
                    <td>{listing.ownerName}</td>
                    <td>
                      <span className="admin-status" data-status={listing.status}>
                        {LISTING_STATUS_LABELS[listing.status]}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </>
  );
}
