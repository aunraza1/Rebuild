import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { PageHero } from '@/components/shared/page-hero';
import { InquiryForm } from '@/components/shared/inquiry-form';
import {
  getProperty,
  properties,
  purposeLabels,
  typeLabels,
} from '@/features/properties/properties';

export function generateStaticParams() {
  return properties.map((property) => ({ slug: property.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<'/properties/[slug]'>): Promise<Metadata> {
  const property = getProperty((await params).slug);
  if (!property) return { robots: { index: false } };
  return {
    title: property.title,
    description: property.summary,
    alternates: { canonical: `/properties/${property.slug}` },
    // Sample listings are examples, not available properties; keep them out of search results.
    robots: property.sample ? { index: false, follow: true } : undefined,
  };
}

async function PropertyContent({ params }: { params: PageProps<'/properties/[slug]'>['params'] }) {
  const property = getProperty((await params).slug);
  if (!property) notFound();
  const [cover, ...rest] = property.images;
  const others = properties.filter((item) => item.slug !== property.slug).slice(0, 3);

  return (
    <>
      <PageHero
        image={cover ? { src: cover.src, alt: cover.alt } : undefined}
        title={property.title}
        lead={property.summary}
      >
        <a className="button button--primary" href="#enquire">
          Ask about this property ↓
        </a>
      </PageHero>

      {property.sample && (
        <p className="sample-note">
          <span className="sample-badge">Sample listing</span>
          An example listing with illustrative imagery — not an available property. Share your
          requirements and we will send current options.
        </p>
      )}

      <section className="band" aria-labelledby="details-title">
        <div className="detail-grid">
          <div>
            <p className="eyebrow">Details</p>
            <h2 id="details-title">
              About the <span className="accent">property.</span>
            </h2>
            <p className="lead">{property.description}</p>
            <ul className="sign-list">
              {property.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </div>
          <dl className="detail-facts">
            <div>
              <dt>For</dt>
              <dd>{purposeLabels[property.purpose]}</dd>
            </div>
            <div>
              <dt>Type</dt>
              <dd>{typeLabels[property.type]}</dd>
            </div>
            <div>
              <dt>Price</dt>
              <dd>{property.priceLabel}</dd>
            </div>
            <div>
              <dt>Area</dt>
              <dd>{property.areaLabel}</dd>
            </div>
            {property.bedrooms !== undefined && (
              <div>
                <dt>Bedrooms</dt>
                <dd>{property.bedrooms}</dd>
              </div>
            )}
            {property.bathrooms !== undefined && (
              <div>
                <dt>Bathrooms</dt>
                <dd>{property.bathrooms}</dd>
              </div>
            )}
            <div>
              <dt>Location</dt>
              <dd>{property.location}</dd>
            </div>
          </dl>
        </div>
      </section>

      {rest.length > 0 && (
        <section className="band band--tint" aria-labelledby="gallery-title">
          <div className="split-head">
            <p className="eyebrow">Gallery</p>
            <h2 id="gallery-title">
              Inside <span className="accent">and out.</span>
            </h2>
          </div>
          <div className="detail-gallery">
            {rest.map((image) => (
              <figure key={image.src}>
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(max-width: 700px) 100vw, 50vw"
                />
              </figure>
            ))}
          </div>
        </section>
      )}

      <section className="band" aria-labelledby="support-title">
        <div className="split-head">
          <p className="eyebrow">Before you decide</p>
          <h2 id="support-title">
            Support from <span className="accent">one team.</span>
          </h2>
        </div>
        <ul className="related">
          <li>
            <Link href="/services/property-inspection">
              <span>Inspection</span>
              <strong>Pre-purchase inspection</strong>
              <small>Condition report, repair estimate and market valuation.</small>
            </Link>
          </li>
          <li>
            <Link href="/services/renovation">
              <span>Renovation</span>
              <strong>Renovation & interiors</strong>
              <small>Upgrade or furnish the property after purchase.</small>
            </Link>
          </li>
          <li>
            <Link href="/services/property-management">
              <span>Management</span>
              <strong>Property management</strong>
              <small>Caretaking and upkeep, including for owners abroad.</small>
            </Link>
          </li>
        </ul>
      </section>

      <section className="band band--navy" id="enquire" aria-labelledby="enquire-title">
        <div className="inquiry-layout">
          <div>
            <p className="eyebrow">Enquire</p>
            <h2 id="enquire-title">
              Ask about <span className="accent">this property.</span>
            </h2>
            <p>Share a few details and we will get back to you.</p>
          </div>
          <InquiryForm subject={`the property "${property.title}"`} heading="Property enquiry" />
        </div>
      </section>

      {others.length > 0 && (
        <section className="band" aria-labelledby="more-title">
          <div className="split-head">
            <p className="eyebrow">More listings</p>
            <h2 id="more-title">
              Other <span className="accent">properties.</span>
            </h2>
          </div>
          <ul className="related">
            {others.map((item) => (
              <li key={item.slug}>
                <Link href={`/properties/${item.slug}`}>
                  <span>{typeLabels[item.type]}</span>
                  <strong>{item.title}</strong>
                  <small>{item.summary}</small>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}

export default function PropertyPage({ params }: PageProps<'/properties/[slug]'>) {
  return (
    <main id="main">
      <Suspense fallback={<p className="loading band">Loading property…</p>}>
        <PropertyContent params={params} />
      </Suspense>
    </main>
  );
}
