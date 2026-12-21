import { StatementList } from '@/components/shared/statement-list';

const POINTS = [
  [
    'One team, one contact',
    'Inspection, renovation, construction and management are coordinated through a single point of contact.',
  ],
  [
    'Scope before work',
    'We discuss the job first, visit where needed and confirm everything in a written quote.',
  ],
  [
    'Local to Bahria Town',
    'Offices in Bahria Town Karachi and DHA, so a site visit is never far away.',
  ],
] as const;

/** Why Rebuild: only commitments the services pages already make. No figures or claims. */
export function HomeWhy() {
  return (
    <section className="band" aria-labelledby="home-why-title">
      <div className="split-head">
        <p className="eyebrow">Why Rebuild</p>
        <h2 id="home-why-title">
          One partner for the <span className="accent">whole property.</span>
        </h2>
      </div>
      <StatementList items={POINTS} />
    </section>
  );
}
