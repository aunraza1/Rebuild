import Link from 'next/link';
import { offices, parentCompany } from '@/config/contact';
import { primaryNavigation } from '@/config/navigation';
import { services } from '@/features/services/services';

export function SiteFooter() {
  return (
    <footer className="footer">
      <div className="footer-statement">
        <p className="footer-big">
          One property. One partner.
          <br />
          <span>Every possibility.</span>
        </p>
      </div>
      <div className="footer-grid">
        <div className="footer-brand">
          <p>
            Inspection, renovation, construction, property and facility management and real estate
            in Karachi, with offices in Bahria Town and DHA.
          </p>
          <p className="footer-parent">
            A subsidiary of <strong>{parentCompany}</strong>
          </p>
        </div>
        <nav aria-label="Footer services" className="footer-col">
          <span className="eyebrow">Services</span>
          {services.map((service) => (
            <Link key={service.slug} href={`/services/${service.slug}`}>
              {service.navLabel}
            </Link>
          ))}
        </nav>
        <nav aria-label="Footer company" className="footer-col">
          <span className="eyebrow">Company</span>
          {primaryNavigation.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
          <Link href="/list-your-property">Share your property</Link>
          {offices.map((office) => (
            <Link key={office.slug} href={`/locations/${office.slug}`}>
              Services in {office.area}
            </Link>
          ))}
        </nav>
        <div className="footer-col">
          <span className="eyebrow">Contact</span>
          {offices.map((office) => (
            <a key={office.name} href={office.mapUrl} target="_blank" rel="noopener noreferrer">
              {office.name} <span aria-hidden="true">↗</span>
            </a>
          ))}
          <Link href="/contact">Contact us</Link>
        </div>
      </div>
      <small className="footer-note">
        © Rebuild Design &amp; Realty, a subsidiary of {parentCompany}. Stock photography, the home
        film and 3D visuals are illustrative and are not property listings or completed client
        projects.
      </small>
    </footer>
  );
}
