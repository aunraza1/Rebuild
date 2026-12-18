import Link from 'next/link';
import { SiteHeader } from '@/components/layout/site-header';
import { SiteFooter } from '@/components/layout/site-footer';

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      {/* <SiteHeader /> */}

      <main id="main" className="not-found">
        <p className="eyebrow">Page not found</p>
        <h1>We couldn’t find that page.</h1>
        <p className="lead">It may have moved. Explore our services or return to the homepage.</p>
        <div className="actions">
          <Link className="button button--primary" href="/services">
            Explore services →
          </Link>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
