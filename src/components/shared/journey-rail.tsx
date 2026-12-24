import Link from 'next/link';
import './journey-rail.css';

export type RailStep = { title: string; description?: string; kicker?: string; href?: string };

/** Numbered stops on one line that draws itself as the section scrolls into view. */
export function JourneyRail({
  steps,
  vertical,
  heading,
}: {
  steps: readonly RailStep[];
  vertical?: boolean;
  /** Screen-reader heading for a rail with no visible section heading above it. */
  heading?: string;
}) {
  const list = (
    <ol className={vertical ? 'journey-rail journey-rail--vertical' : 'journey-rail'}>
      {steps.map((step, index) => {
        const body = (
          <>
            <span className="journey-rail-num" aria-hidden="true">
              {String(index + 1).padStart(2, '0')}
            </span>
            {step.kicker && <small>{step.kicker}</small>}
            <h3>{step.title}</h3>
            {step.description && <p>{step.description}</p>}
          </>
        );
        return <li key={step.title}>{step.href ? <Link href={step.href}>{body}</Link> : body}</li>;
      })}
    </ol>
  );
  return (
    <>
      {heading && <h2 className="sr-only">{heading}</h2>}
      {list}
    </>
  );
}
