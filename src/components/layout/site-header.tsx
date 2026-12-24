import Image from 'next/image';
import Link from 'next/link';
import { Suspense } from 'react';
import { SiteNav, type NavService } from '@/components/layout/site-nav';
import { consultationLink } from '@/config/navigation';
import { realEstate, services } from '@/features/services/services';

const navServices: NavService[] = services.map((service) => ({
  id: service.id,
  href: `/services/${service.slug}`,
  label: service.navLabel,
  summary: service.summary,
}));
navServices.push({
  id: realEstate.id,
  href: realEstate.href,
  label: realEstate.navLabel,
  summary: realEstate.summary,
});

/** Static bar shown while the route-aware navigation streams in on dynamic routes. */
function NavFallback() {
  return (
    <header className="nav" data-scrolled>
      <div className="nav-bar">
        <Link href="/" className="nav-logo" aria-label="Rebuild Design & Realty — home">
          <Image
            src="/brand/rebuild-logo.svg"
            alt="Rebuild Design & Realty"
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
