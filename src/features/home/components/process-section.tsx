import { JourneyRail } from '@/components/shared/journey-rail';
import Link from 'next/link';
import { consultationLink } from '@/config/navigation';

const STEPS = [
  ['Tell us about your property', 'Location, the help you need and your timeline.'],
  ['Agree a clear plan', 'Scope, visit where needed and a written quote.'],
  ['One team delivers', 'Work coordinated through a single point of contact.'],
  ['Stay informed', 'Photographs and updates until the job is done.'],
] as const;

/** How an enquiry runs: intro and contact links beside the four steps. */
export function ProcessSection() {
  return (
    <section className="band band--tint" aria-labelledby="process-title">
      <div className="split-head">
        <p className="eyebrow">How it works</p>
        <h2 id="process-title">
          Simple from <span className="accent">the first message.</span>
        </h2>
        <p>Every enquiry follows the same four steps, so you always know what happens next.</p>
        <div>
          <Link className="button button--primary" href={consultationLink.href}>
            {consultationLink.label} <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
      <JourneyRail steps={STEPS.map(([title, description]) => ({ title, description }))} />
    </section>
  );
}
