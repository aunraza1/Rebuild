import Link from 'next/link';

/** Invites owners to submit a property. `tinted` sets the section on the alternate surface. */
export function ListPropertyCta({ tinted = false }: { tinted?: boolean }) {
  return (
    <section
      className={tinted ? 'band band--tint list-cta' : 'band list-cta'}
      aria-labelledby="list-cta-title"
    >
      <div className="list-cta-inner">
        <div>
          <p className="eyebrow">Property owners</p>
          <h2 id="list-cta-title">
            Selling or renting out? <span className="accent">Leave it with us.</span>
          </h2>
          <p>
            Share your plot, villa or apartment. We keep the details with our team and connect you
            directly with suitable buyers and tenants.
          </p>
        </div>
        <Link className="button button--primary" href="/list-your-property">
          Share your property <span aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  );
}
