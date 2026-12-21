import Link from 'next/link';
import { WorkReel } from './work-reel';

/** Our work: copy on the left, a full-bleed slider of spaces running off the right edge. */
export function HomeWork({
  showAllLink = true,
  withFilters = false,
  initialFilter,
}: {
  showAllLink?: boolean;
  withFilters?: boolean;
  initialFilter?: string;
}) {
  return (
    <section className="band reel-band" aria-labelledby="home-work-title">
      <div className="reel-layout">
        <header className="reel-intro">
          <p className="eyebrow">Our work</p>
          <h2 id="home-work-title">
            Spaces we have <span className="accent">worked on.</span>
          </h2>
          <p>
            {withFilters
              ? 'Filter by kind of space, then slide through the photographs. Choose one to see it large.'
              : 'Slide through the kinds of space we work on. Choose one to see every photograph.'}
          </p>
          {showAllLink && (
            <Link className="reel-all" href="/projects">
              View all work
            </Link>
          )}
        </header>
        <WorkReel withFilters={withFilters} initialFilter={initialFilter} />
      </div>
    </section>
  );
}
