import Link from 'next/link';
import { whatsapp } from '@/config/contact';

export function SiteHeader() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <div className="announcement">
        Your home. Every detail taken care of. <span>Bahria Town Karachi</span>
      </div>
      <header className="header">
        <Link href="/" className="brand">
          <span className="brand-icon">R</span>
          <span>
            rebuild<small>Design & Realty</small>
          </span>
        </Link>
        <nav aria-label="Main navigation">
          <Link href="/services">Our services</Link>
          <Link href="/move-in-package">Move-in package</Link>
          <Link href="/contact">Contact</Link>
        </nav>
        <a className="nav-cta" href={whatsapp}>
          Let’s talk <span>↗</span>
        </a>
      </header>
    </>
  );
}
