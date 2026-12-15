import Image from 'next/image';
import Link from 'next/link';
import { Suspense } from 'react';
import { SiteNav, type NavService } from '@/components/layout/site-nav';
import { consultationLink } from '@/config/navigation';
import { services } from '@/features/services/services';

const navServices: NavService[] = services.map((service) => ({
  id: service.id,
  href: `/services/${service.slug}`,
  label: service.navLabel,
  summary: service.summary,
}));
navServices.push({
  id: '06',
  href: '/real-estate',
  label: 'Real Estate',
  summary: 'Property buying and selling and property investment consultancy.',
});

/** Static bar shown while the route-aware navigation streams in on dynamic routes. */
function NavFallback() {
  return (
    <header className="nav" data-scrolled>
      <div className="nav-bar">
        <Link href="/" className="nav-logo" aria-label="Rebuild Design and Realty — home">
          <Image
            src="/brand/rebuild-logo.svg"
            alt="Rebuild Design and Realty"
            width={666}
            height={227}
            unoptimized
            sizes="160px"
          />
        </Link>
        <Link
          className="button button--accent nav-cta nav-cta--always"
          href={consultationLink.href}
        >
          {consultationLink.label}
        </Link>
      </div>
    </header>
  );
}

export function SiteHeader() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Suspense fallback={<NavFallback />}>
        <SiteNav services={navServices} />
      </Suspense>
    </>
  );
}
