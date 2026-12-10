import Link from 'next/link';
import { whatsapp } from '@/config/contact';

const navigation = [
  { href: '/services', label: 'Services' },
  { href: '/move-in-package', label: 'Move-in package' },
  { href: '/contact', label: 'Contact' },
] as const;

export function SiteHeader() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className="header">
        <Link href="/" className="brand" aria-label="Rebuild Design & Realty home">
          <span className="brand-icon" aria-hidden="true">
            R
          </span>
          <span>
            rebuild<small>Design &amp; Realty</small>
          </span>
        </Link>
        <nav aria-label="Main navigation">
          {navigation.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
        <a className="nav-cta" href={whatsapp}>
          Let’s talk <span aria-hidden="true">↗</span>
        </a>
      </header>
    </>
  );
}
