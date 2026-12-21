import Image from 'next/image';
import { photos, servicePhotos } from '@/config/photos';
import { type Service } from '@/features/services/services';
import { JourneyRail } from '@/components/shared/journey-rail';
import { StatementList } from '@/components/shared/statement-list';
import { InspectionPage } from './inspection/inspection-page';
import { BuildScene } from './scenes/build-scene';
import { FacilityScene } from './scenes/facility-scene';
import { ManagementScene } from './scenes/management-scene';
import { RenovationScene } from './scenes/renovation-scene';
import { solverItems } from './solver-items';
import { ServiceClosing } from './service-closing';
import { ServiceWork } from './service-work';
import { ServiceHero } from './service-hero';
import { ServiceWalkthrough } from './signatures/service-walkthrough';
import { walkthroughs } from '@/features/services/walkthroughs';

export function ServiceDetail({ service }: { service: Service }) {
  if (service.signature === 'inspection') return <InspectionPage service={service} />;

  const walkthrough = walkthroughs[service.slug];
  const breakPhoto =
    servicePhotos[service.slug] === photos.modernVillaPool
      ? photos.heroHouseDusk
      : photos.modernVillaPool;
  return (
    <main id="main" className="service-page" data-signature={service.signature}>
      <ServiceHero service={service} />

      {service.signature === 'construction' && <BuildScene />}
      {service.signature === 'renovation' && <RenovationScene items={solverItems(service)} />}
      {service.signature === 'facility' && <FacilityScene />}
      {service.signature === 'management' && <ManagementScene />}

      {walkthrough ? (
        <ServiceWalkthrough walkthrough={walkthrough} />
      ) : (
        <figure className="image-break" aria-hidden="true">
          <Image src={breakPhoto.src} alt="" fill sizes="100vw" />
          <figcaption>{service.title}</figcaption>
        </figure>
      )}

      <section className="band band--tint" aria-labelledby="inclusions-title">
        <div className="inclusions">
          <div>
            <p className="eyebrow">What is included</p>
            <h2 id="inclusions-title">
              Scope <span className="accent">we can cover.</span>
            </h2>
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
            <h2 id="industries-title">
              Built <span className="accent">for organizations.</span>
            </h2>
          </div>
          <ul className="industry-list">
            {service.industries.map((industry) => (
              <li key={industry}>{industry}</li>
            ))}
          </ul>
        </section>
      )}

      {service.slug === 'renovation' && <ServiceWork />}

      <section className="band" aria-labelledby="benefits-title">
        <div className="split-head">
          <p className="eyebrow">Why Rebuild</p>
          <h2 id="benefits-title">
            What working <span className="accent">with us changes.</span>
          </h2>
        </div>
        <StatementList
          items={service.benefits.map((benefit) => [benefit.title, benefit.description])}
        />
      </section>

      <section className="band process-band" aria-labelledby="process-title">
        <div className="split-head">
          <p className="eyebrow">How it works</p>
          <h2 id="process-title">
            From first <span className="accent">message to done.</span>
          </h2>
        </div>
        <JourneyRail steps={service.process} />
      </section>

      <ServiceClosing service={service} />
    </main>
  );
}
