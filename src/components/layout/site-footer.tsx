import Link from 'next/link';

export function SiteFooter() {
  return (
    <footer>
      <Link className="brand" href="/">
        rebuild <small>Design & Realty</small>
      </Link>
      <p>Property. Possibility. Peace of mind.</p>
      <span>Serving Bahria Town Karachi</span>
      <small>Illustrative photography. Not property listings.</small>
    </footer>
  );
}
