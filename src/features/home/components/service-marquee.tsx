const WORDS = [
  'Inspection',
  'Renovation',
  'Interiors',
  'Construction',
  'Property Management',
  'Facility Management',
  'Real Estate',
] as const;

/** Slow, endless strip of service names between the film and the services. Decorative only. */
export function ServiceMarquee() {
  const row = (hidden: boolean) => (
    <ul className="marquee-row" aria-hidden={hidden || undefined}>
      {WORDS.map((word, index) => (
        <li key={word} data-outline={index % 2 === 1 || undefined}>
          {word}
        </li>
      ))}
    </ul>
  );
  return (
    <div className="marquee" aria-label="Our services">
      <div className="marquee-track">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
