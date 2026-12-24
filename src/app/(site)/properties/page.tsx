import type { Metadata } from 'next';
import Link from 'next/link';
import { Suspense } from 'react';
import { ListPropertyCta } from '@/components/shared/list-property-cta';
import { PageHero } from '@/components/shared/page-hero';
import { photos } from '@/config/photos';
import { hasRealListings } from '@/features/listings/indexability';
import { publicListings } from '@/features/listings/service';
import {
  formatReference,
  formatSize,
  LISTING_PURPOSE_LABELS,
  LISTING_TYPE_LABELS,
} from '@/features/listings/labels';
import { LISTING_TYPES } from '@/lib/server/db/schema';
import { pageMetadata } from '@/config/site';

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata({
    title: 'Property Listings',
    description:
      'Properties for sale and rent in Bahria Town Karachi listed by Rebuild Design & Realty.',
    path: '/properties',
    robots: (await hasRealListings()) ? undefined : { index: false, follow: true },
  });
}

function single(value: string | string[] | undefined): string | undefined {
  return typeof value === 'string' && value ? value : undefined;
}

async function Listings({
  searchParams,
}: {
  searchParams: PageProps<'/properties'>['searchParams'];
}) {
  const params = await searchParams;
  const purpose = single(params.purpose);
  const type = single(params.type);
  const listings = (await publicListings(LISTING_TYPES.find((value) => value === type))).filter(
    (listing) => !purpose || listing.purpose === purpose,
  );

  return (
    <>
      <form className="filters" method="get" aria-label="Filter properties">
        <label className="field">
          <span>Purpose</span>
          <select name="purpose" defaultValue={purpose ?? ''}>
            <option value="">Any</option>
            {Object.entries(LISTING_PURPOSE_LABELS).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </label>
        <label className="field">
          <span>Type</span>
          <select name="type" defaultValue={type ?? ''}>
            <option value="">Any</option>
            {Object.entries(LISTING_TYPE_LABELS).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </label>
        <button className="button button--primary" type="submit">
          Apply filters
        </button>
      </form>
      {listings.length > 0 ? (
        <ul className="owner-listings" aria-label="Owner listings">
          {listings.map((listing) => (
            <li key={listing.id}>
              <span className="owner-listing-meta">
                {LISTING_PURPOSE_LABELS[listing.purpose]} · Ref {formatReference(listing.reference)}
              </span>
              <strong>{LISTING_TYPE_LABELS[listing.type]}</strong>
              <span className="owner-listing-size">
                {formatSize(listing.size, listing.sizeUnit)}
              </span>
              <span className="owner-listing-area">Bahria Town Karachi</span>
              <Link className="owner-listing-link" href="/contact#inquiry">
                Ask about this property <span aria-hidden="true">→</span>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <div className="empty-state">
          <h2>No published listings{purpose || type ? ' match these filters' : ' yet'}.</h2>
          <p>
            Listings are added here once they are verified. Share your requirements and we will
            contact you with suitable options.
          </p>
          <Link className="button button--accent" href="/real-estate#requirements">
            Share my requirements →
          </Link>
        </div>
      )}
    </>
  );
}

export default function PropertiesPage({ searchParams }: PageProps<'/properties'>) {
  return (
    <main id="main">
      <PageHero
        image={photos.managementFamilyHouse}
        title="Properties in Bahria Town Karachi."
        lead="Filter by purpose and property type. Listings appear here once verified — share your requirements for current options."
      />
      <section className="band" aria-label="Listings">
        <Suspense fallback={<p className="loading">Loading listings…</p>}>
          <Listings searchParams={searchParams} />
        </Suspense>
      </section>
      <ListPropertyCta tinted />
    </main>
  );
}
