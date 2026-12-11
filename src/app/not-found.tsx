import Link from 'next/link';

export default function NotFound() {
  return (
    <main id="main" className="not-found">
      <p className="eyebrow">Page not found</p>
      <h1>We couldn’t find that page.</h1>
      <p className="lead">It may have moved. Explore our services or return to the homepage.</p>
      <div className="actions">
        <Link className="button button--primary" href="/services">
          Explore services →
        </Link>
        <Link className="text-link" href="/">
          Back to home
        </Link>
      </div>
    </main>
  );
}
