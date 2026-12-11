import Link from 'next/link';
import { phone, phoneDisplay, serviceArea, whatsapp } from '@/config/contact';
import { primaryNavigation } from '@/config/navigation';
import { photos } from '@/config/photos';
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
            in {serviceArea}.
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
          <Link href="/properties">Property listings</Link>
        </nav>
        <div className="footer-col">
          <span className="eyebrow">Contact</span>
          <a href={whatsapp}>WhatsApp ↗</a>
          <a href={`tel:${phone}`}>{phoneDisplay}</a>
          <span>{serviceArea}</span>
        </div>
      </div>
      <small className="footer-note">
        © Rebuild Design &amp; Realty. Photography and 3D visuals on this site are illustrative and
        are not property listings or completed client projects.
      </small>
    </footer>
  );
}
