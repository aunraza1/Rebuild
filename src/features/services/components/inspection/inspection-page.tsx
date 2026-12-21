import { JourneyRail } from '@/components/shared/journey-rail';
import type { Service } from '@/features/services/services';
import { walkthroughs } from '@/features/services/walkthroughs';
import { ServiceClosing } from '../service-closing';
import { ServiceHero } from '../service-hero';
import { ServiceWalkthrough } from '../signatures/service-walkthrough';
import { ReportPreview } from './report-preview';
import { XrayStage } from './xray-stage';
import './inspection.css';

export function InspectionPage({ service }: { service: Service }) {
  const walkthrough = walkthroughs[service.slug];

  return (
    <main id="main" className="service-page inspection-page" data-signature={service.signature}>
      <ServiceHero service={service} />

      <section className="xray-section" aria-labelledby="xray-title">
        <XrayStage
          heading={
            <header className="xray-head">
              <p className="eyebrow">Look closer</p>
              <h2 id="xray-title">
                Fresh paint <em>hides a lot.</em>
              </h2>
              <p>Move the lens over the house to see what an inspection looks for.</p>
            </header>
          }
        />
      </section>

      {walkthrough && <ServiceWalkthrough walkthrough={walkthrough} />}

      <section className="band band--tint" aria-labelledby="report-title">
        <div className="report-layout">
          <div>
            <p className="eyebrow">What you receive</p>
            <h2 id="report-title">
              A report <span className="accent">you can act on.</span>
            </h2>
            <ul className="report-scope">
              {service.inclusions.map((item) => (
                <li key={item.title}>
                  <strong>{item.title}</strong>
                  <span>{item.description}</span>
                </li>
              ))}
            </ul>
          </div>
          <ReportPreview />
        </div>
        <ul className="report-benefits">
          {service.benefits.map((benefit) => (
            <li key={benefit.title}>
              <h3>{benefit.title}</h3>
              <p>{benefit.description}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="band process-band" aria-labelledby="process-title">
        <div className="split-head">
          <p className="eyebrow">How it works</p>
          <h2 id="process-title">
            From first <span className="accent">message to report.</span>
          </h2>
        </div>
        <JourneyRail steps={service.process} />
      </section>

      <ServiceClosing service={service} />
    </main>
  );
}
