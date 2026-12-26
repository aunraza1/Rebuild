import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { FaqList } from '@/components/shared/faq-list';
import { InquiryForm } from '@/components/shared/inquiry-form';
import { PageHero } from '@/components/shared/page-hero';
import { ServiceIndex } from '@/components/shared/service-index';
import { StatementList } from '@/components/shared/statement-list';
import { contactEmail, offices } from '@/config/contact';
import { photos } from '@/config/photos';
import { pageMetadata } from '@/config/site';
import { getLocation, locations } from '@/features/locations/locations';

export function generateStaticParams() {
  return locations.map((location) => ({ slug: location.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<'/locations/[slug]'>): Promise<Metadata> {
  const location = getLocation((await params).slug);
  if (!location) return {};
  return pageMetadata({
    title: location.metaTitle,
    description: location.metaDescription,
    path: `/locations/${location.slug}`,
  });
}

export default async function LocationPage({ params }: PageProps<'/locations/[slug]'>) {
  const location = getLocation((await params).slug);
  const office = offices.find((item) => item.slug === location?.slug);
  if (!location || !office) notFound();
  const other = offices.find((item) => item.slug !== office.slug);

  return (
    <main id="main">
      <PageHero
        image={
          location.slug === 'dha-karachi'
            ? photos.renovationLivingKitchen
            : photos.realEstateAerialCommunity
        }
        kicker={location.heading}
        title={location.title}
        lead={location.lead}
      >
        <a className="button button--primary" href="#inquiry">
          Send your details <span aria-hidden="true">→</span>
        </a>
      </PageHero>

      <section className="band" aria-labelledby="local-services-title">
        <div className="split-head">
          <p className="eyebrow">What to ask us about</p>
          <h2 id="local-services-title">
            {location.servicesTitle.text}{' '}
            <span className="accent">{location.servicesTitle.accent}</span>
          </h2>
        </div>
        <ServiceIndex rows={location.services} />
      </section>

      <section className="band band--tint" aria-labelledby="prepare-title">
        <div className="split-head">
          <p className="eyebrow">Before you write</p>
          <h2 id="prepare-title">
            Details that <span className="accent">help us quote.</span>
          </h2>
        </div>
        <StatementList items={location.prepare} />
      </section>

      <section className="band contact-ways" aria-labelledby="office-title">
        <div className="split-head">
          <p className="eyebrow">Visit us</p>
          <h2 id="office-title">
            {office.area} <span className="accent">office.</span>
          </h2>
        </div>
        <div className="office-detail">
          <p>
            Email <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
          </p>
          <address>{office.address}</address>
          <a
            className="contact-ways-link"
            href={office.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Open in Google Maps <span aria-hidden="true">↗</span>
          </a>
          {other && (
            <p>
              We also have an office in <Link href={`/locations/${other.slug}`}>{other.area}</Link>.
            </p>
          )}
        </div>
      </section>

      <section className="band band--navy" id="inquiry" aria-labelledby="inquiry-title">
        <div className="inquiry-layout">
          <div>
            <p className="eyebrow">Start here</p>
            <h2 id="inquiry-title">
              Tell us about <span className="accent">your property.</span>
            </h2>
            <p>We reply to discuss the scope and arrange a visit where needed.</p>
          </div>
          <InquiryForm
            subject={`property services in ${office.area}`}
            heading={`Inquiry: ${office.area}`}
            locationPlaceholder={location.locationPlaceholder}
          />
        </div>
      </section>

      <section className="band faq-band" aria-labelledby="faq-title">
        <div className="split-head">
          <p className="eyebrow">Questions</p>
          <h2 id="faq-title">
            Frequently <span className="accent">asked.</span>
          </h2>
        </div>
        <FaqList faqs={location.faqs} />
      </section>
    </main>
  );
}
