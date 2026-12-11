import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Suspense } from 'react';
import { PageHero } from '@/components/shared/page-hero';
import { photos } from '@/config/photos';
import { filterProperties, purposeLabels, typeLabels } from '@/features/properties/properties';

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
      {results.length === 0 ? (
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
      ) : (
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
      )}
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
    </main>
  );
}
