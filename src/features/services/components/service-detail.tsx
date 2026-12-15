import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { Breadcrumbs } from '@/components/shared/breadcrumbs';
import { FaqList } from '@/components/shared/faq-list';
import { InquiryForm } from '@/components/shared/inquiry-form';
import { phone, phoneDisplay } from '@/config/contact';
import { photos, problemPhotos, servicePhotos } from '@/config/photos';
import { services, type Service, type Signature } from '@/features/services/services';
import { ServiceIcon } from './service-icon';
import { InspectionWalkthrough } from './signatures/inspection-walkthrough';
import { MaintenanceSystems } from './signatures/maintenance-systems';
import { OverseasReport } from './signatures/overseas-report';
import { RenovationCompare } from './signatures/renovation-compare';

const SIGNATURES: Record<Signature, { title: string; node?: ReactNode }> = {
  renovation: { title: 'Before and after', node: <RenovationCompare /> },
  inspection: { title: 'Thorough, on site, documented.' },
  construction: { title: 'Planned, supervised, delivered.' },
  management: { title: 'What an owner update covers', node: <OverseasReport /> },
  facility: { title: 'Every system in the building', node: <MaintenanceSystems /> },
};

export function ServiceDetail({ service }: { service: Service }) {
  const signature = SIGNATURES[service.signature];
  const backdrop = servicePhotos[service.slug] ?? photos.heroHouseDusk;
  const breakPhoto =
    backdrop === photos.heroHouseDusk ? photos.modernVillaPool : photos.heroHouseDusk;
  const related = services.filter((item) => item.slug !== service.slug).slice(0, 3);

  return (
    <main id="main" className="service-page" data-signature={service.signature}>
      <section className="service-hero" data-variant="cinema">
        <div className="cinema-backdrop" aria-hidden="true">
          <Image src={backdrop.src} alt="" fill priority sizes="100vw" />
        </div>
        <div className="service-hero-inner">
          <Breadcrumbs
            items={[{ href: '/services', label: 'Services' }, { label: service.navLabel }]}
          />
          <span className="service-hero-index" aria-hidden="true">
            {service.id}
          </span>
          <p className="eyebrow">{service.title}</p>
          <h1>{service.headline}</h1>
          <p className="lead">{service.intro}</p>
          <div className="actions">
            <a className="button button--primary" href="#inquiry">
              {service.cta} <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
        <p className="cinema-note">Photo: {backdrop.credit} / Unsplash</p>
      </section>

      <section className="band" aria-labelledby="problems-title">
        <div className="split-head">
          <p className="eyebrow">The challenge</p>
          <h2 id="problems-title">What usually goes wrong.</h2>
        </div>
        <ol className="problem-cards">
          {service.problems.map((problem, index) => {
            const photo = problemPhotos[problem.title];
            return (
              <li key={problem.title} data-photo={photo ? '' : undefined}>
                {photo ? (
                  <div className="problem-media">
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, 33vw"
                    />
                  </div>
                ) : null}
                <div className="problem-body">
                  <span className="problem-badge" aria-hidden="true">
                    <ServiceIcon text={problem.title} />
                  </span>
                  <span className="problem-num" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3>{problem.title}</h3>
                  <p>{problem.description}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </section>

      {service.signature === 'inspection' ? (
        <InspectionWalkthrough />
      ) : (
        <figure className="image-break" aria-hidden="true">
          <Image src={breakPhoto.src} alt="" fill sizes="100vw" />
          <figcaption>{service.title}</figcaption>
        </figure>
      )}

      <section className="band band--tint" aria-labelledby="signature-title">
        <div className="split-head">
          <p className="eyebrow">Our approach</p>
          <h2 id="signature-title">{signature.title}</h2>
        </div>
        <ul className="solution-cards">
          {service.solutions.map((solution, index) => (
            <li key={solution.title}>
              <span className="card-icon" aria-hidden="true">
                <ServiceIcon text={solution.title} />
              </span>
              <span className="card-num" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3>{solution.title}</h3>
              <p>{solution.description}</p>
            </li>
          ))}
        </ul>
        {signature.node}
      </section>

      <section className="band band--navy" aria-labelledby="inclusions-title">
        <div className="inclusions">
          <div>
            <p className="eyebrow">What is included</p>
            <h2 id="inclusions-title">Scope we can cover.</h2>
            <p>
              Choose what you need. Final scope, materials, timing and pricing are confirmed in your
              quote.
            </p>
          </div>
          <ul className="inclusion-list">
            {service.inclusions.map((item) => (
              <li key={item.title}>
                <strong>{item.title}</strong>
                <span>{item.description}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {service.industries && (
        <section className="band" aria-labelledby="industries-title">
          <div className="split-head">
            <p className="eyebrow">Industries we serve</p>
            <h2 id="industries-title">Built for organizations.</h2>
          </div>
          <ul className="industry-list">
            {service.industries.map((industry) => (
              <li key={industry}>{industry}</li>
            ))}
          </ul>
        </section>
      )}

      <section className="band" aria-labelledby="benefits-title">
        <div className="split-head">
          <p className="eyebrow">Why Rebuild</p>
          <h2 id="benefits-title">What working with us changes.</h2>
        </div>
        <div className="benefit-row">
          {service.benefits.map((benefit, index) => (
            <article key={benefit.title}>
              <div className="benefit-top" aria-hidden="true">
                <span className="benefit-icon">
                  <ServiceIcon text={benefit.title} />
                </span>
                <span className="benefit-num">{String(index + 1).padStart(2, '0')}</span>
              </div>
              <h3>{benefit.title}</h3>
              <p>{benefit.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="band band--tint" aria-labelledby="process-title">
        <div className="split-head">
          <p className="eyebrow">How it works</p>
          <h2 id="process-title">From first message to done.</h2>
        </div>
        <ol className="svc-process">
          {service.process.map((step, index) => (
            <li key={step.title}>
              <span className="process-node" aria-hidden="true">
                <ServiceIcon text={step.title} />
                <small>{index + 1}</small>
              </span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="band faq-band" aria-labelledby="faq-title">
        <div className="split-head">
          <p className="eyebrow">Questions</p>
          <h2 id="faq-title">Frequently asked.</h2>
        </div>
        <FaqList faqs={service.faqs} />
      </section>

      <section className="band band--navy" id="inquiry" aria-labelledby="inquiry-title">
        <div className="inquiry-layout">
          <div>
            <p className="eyebrow">Start here</p>
            <h2 id="inquiry-title">{service.cta}.</h2>
            <p>Share a few details and we will get back to you.</p>
            <a className="text-link text-link--light" href={`tel:${phone}`}>
              Prefer to talk? Call {phoneDisplay}
            </a>
          </div>
          <InquiryForm subject={service.inquirySubject} heading={`Inquiry: ${service.navLabel}`} />
        </div>
      </section>

      <section className="band" aria-labelledby="related-title">
        <div className="split-head">
          <p className="eyebrow">Also from Rebuild</p>
          <h2 id="related-title">Related services.</h2>
        </div>
        <ul className="related">
          {related.map((item) => (
            <li key={item.slug}>
              <Link href={`/services/${item.slug}`}>
                <span>{item.id}</span>
                <strong>{item.navLabel}</strong>
                <small>{item.summary}</small>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
