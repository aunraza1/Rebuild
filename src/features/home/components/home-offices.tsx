import Link from 'next/link';
import { offices, parentCompany } from '@/config/contact';
import { ServiceIcon } from '@/features/services/components/service-icon';

/** The two offices with map links. Contact is by office, never by phone number. */
export function HomeOffices() {
  return (
    <section className="band contact-ways" aria-labelledby="home-offices-title">
      <div className="split-head">
        <p className="eyebrow">Visit us</p>
        <h2 id="home-offices-title">
          Two offices, <span className="accent">both in Karachi.</span>
        </h2>
        <p>Rebuild Design &amp; Realty is a subsidiary of {parentCompany}.</p>
      </div>
      <ul className="contact-ways-grid">
        {offices.map((office) => (
          <li key={office.name}>
            <span className="card-icon" aria-hidden="true">
              <ServiceIcon text="building" />
            </span>
            <h3>{office.name}</h3>
            <address>{office.address}</address>
            <Link className="contact-ways-link" href={`/locations/${office.slug}`}>
              Services in {office.area} <span aria-hidden="true">→</span>
            </Link>
            <a
              className="contact-ways-link"
              href={office.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open in Google Maps <span aria-hidden="true">↗</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
