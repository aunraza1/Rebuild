import Link from 'next/link';

export default function NotFound() {
  return (
    <main id="main" className="section page-intro">
      <div className="eyebrow">Page not found</div>
      <h1>We couldn’t find that page.</h1>
      <p>Explore our home and property services or return to the homepage.</p>
      <Link className="button button--brass" href="/services">
        Explore services →
      </Link>
    </main>
  );
}
