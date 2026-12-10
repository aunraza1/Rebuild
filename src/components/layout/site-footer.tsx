import Link from 'next/link';
import { phone, whatsapp } from '@/config/contact';
import { services } from '@/features/services/services';

export function SiteFooter() {
  return (
    <footer className="footer">
      <div className="footer-lead">
        <Link className="brand" href="/">
          rebuild <small>Design &amp; Realty</small>
        </Link>
        <p>Property. Possibility. Peace of mind.</p>
      </div>
      <nav aria-label="Services" className="footer-col">
        <span className="eyebrow">Services</span>
        {services.map((service) => (
          <Link key={service.slug} href={`/services/${service.slug}`}>
            {service.title}
          </Link>
        ))}
      </nav>
      <div className="footer-col">
        <span className="eyebrow">Contact</span>
        <a href={whatsapp}>WhatsApp ↗</a>
        <a href={`tel:${phone}`}>0323 2970705</a>
        <span>Serving Bahria Town Karachi</span>
      </div>
      <small className="footer-note">
        Illustrative photography and architectural study. Not property listings.
      </small>
    </footer>
  );
}
