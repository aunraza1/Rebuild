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
        <p className="lead">
          It may have moved. Return to the homepage and explore our services from the menu.
        </p>
        <div className="actions">
          <Link className="button button--primary" href="/">
            Back to the homepage →
          </Link>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
