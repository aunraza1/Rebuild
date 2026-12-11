import Link from 'next/link';
import { whatsapp } from '@/config/contact';
import { consultationLink } from '@/config/navigation';

const STEPS = [
  ['Tell us about your property', 'Location, the help you need and your timeline.'],
  ['Agree a clear plan', 'Scope, visit where needed and a written quote.'],
  ['One team delivers', 'Work coordinated through a single point of contact.'],
  ['Stay informed', 'Photographs and updates until the job is done.'],
] as const;

/** How an enquiry runs: intro and contact links beside four numbered step cards. */
export function ProcessSection() {
  return (
    <section className="band process" aria-labelledby="process-title">
      <div className="process-layout">
        <div className="process-intro">
          <p className="eyebrow">How it works</p>
          <h2 id="process-title">
            Simple from <span className="accent">the first message.</span>
          </h2>
          <p>Every enquiry follows the same four steps, so you always know what happens next.</p>
          <div className="process-links">
            <a className="text-link" href={whatsapp}>
              WhatsApp us <span aria-hidden="true">↗</span>
            </a>
            <Link className="text-link" href={consultationLink.href}>
              {consultationLink.label} <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
        <ol className="process-steps">
          {STEPS.map(([title, description], index) => (
            <li key={title}>
              <span className="process-no" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3>{title}</h3>
              <p>{description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
