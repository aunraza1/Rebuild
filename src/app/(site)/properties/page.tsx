import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Suspense } from 'react';
import { PageHero } from '@/components/shared/page-hero';
import { photos } from '@/config/photos';
import { filterProperties, purposeLabels, typeLabels } from '@/features/properties/properties';
import { publicListings } from '@/features/listings/service';
import {
  formatReference,
  formatSize,
  LISTING_PURPOSE_LABELS,
  LISTING_TYPE_LABELS,
} from '@/features/listings/labels';
import type { ListingType } from '@/lib/server/db/schema';

/** Maps the sample-listing type filter onto owner-listing types. */
const OWNER_TYPE: Record<string, ListingType> = {
  house: 'villa',
  plot: 'plot',
  apartment: 'apartment',
  commercial: 'commercial',
};

export const metadata: Metadata = {
  title: 'Property Listings',
  description:
    'Properties for sale and investment in Bahria Town Karachi listed by Rebuild Design & Realty.',
  alternates: { canonical: '/properties' },
};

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
  const results = filterProperties({ purpose, type });
  // Owner listings are for sale or rent only, so an "investment" filter excludes them.
  const ownerListings =
    purpose === 'investment'
      ? []
      : (await publicListings(type ? OWNER_TYPE[type] : undefined)).filter(
          (listing) => !purpose || listing.purpose === purpose,
        );

  return (
    <>
      <form className="filters" method="get" aria-label="Filter properties">
        <label className="field">
          <span>Purpose</span>
          <select name="purpose" defaultValue={purpose ?? ''}>
            <option value="">Any</option>
            {Object.entries(purposeLabels).map(([value, label]) => (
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
            {Object.entries(typeLabels).map(([value, label]) => (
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
      {ownerListings.length > 0 ? (
        <ul className="owner-listings" aria-label="Owner listings">
          {ownerListings.map((listing) => (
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
                Enquire about this property <span aria-hidden="true">→</span>
              </Link>
            </li>
          ))}
        </ul>
      ) : null}
      {results.length === 0 && ownerListings.length === 0 ? (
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
      ) : null}
      {results.length > 0 ? (
        <ul className="listing-cards">
          {results.map((property) => (
            <li key={property.slug}>
              <Link href={`/properties/${property.slug}`}>
                <span className="listing-media" aria-hidden="true">
                  {property.images[0] && (
                    <Image
                      src={property.images[0].src}
                      alt=""
                      fill
                      sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw"
                    />
                  )}
                  {property.sample && <span className="sample-badge">Sample listing</span>}
                </span>
                <span className="listing-body">
                  <span className="listing-meta">
                    {purposeLabels[property.purpose]} · {typeLabels[property.type]}
                  </span>
                  <strong>{property.title}</strong>
                  <span className="listing-facts">
                    {[
                      property.areaLabel,
                      property.bedrooms !== undefined && `${property.bedrooms} bed`,
                      property.bathrooms !== undefined && `${property.bathrooms} bath`,
                    ]
                      .filter(Boolean)
                      .join(' · ')}
                  </span>
                  <span className="listing-summary">{property.summary}</span>
                  <span className="listing-more">
                    {property.priceLabel} <span aria-hidden="true">→</span>
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      ) : null}
    </>
  );
}

export default function PropertiesPage({ searchParams }: PageProps<'/properties'>) {
  return (
    <main id="main">
      <PageHero
        image={photos.managementFamilyHouse}
        crumbs={[{ href: '/real-estate', label: 'Real Estate' }, { label: 'Property Listings' }]}
        eyebrow="Property listings"
        title="Properties in Bahria Town Karachi."
        lead="Filter by purpose and property type. Entries marked “Sample listing” are examples with illustrative imagery, not available properties — share your requirements for current options."
      />
      <section className="band" aria-label="Listings">
        <Suspense fallback={<p className="loading">Loading listings…</p>}>
          <Listings searchParams={searchParams} />
        </Suspense>
      </section>
      <section className="band band--tint list-cta" aria-labelledby="list-cta-title">
        <div className="list-cta-inner">
          <div>
            <p className="eyebrow">Property owners</p>
            <h2 id="list-cta-title">
              Selling or renting out? <span className="accent">List it with us.</span>
            </h2>
            <p>
              Share your plot, villa or apartment. We review every submission, and only its type and
              size are shown publicly.
            </p>
          </div>
          <Link className="button button--primary" href="/list-your-property">
            List your property <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
