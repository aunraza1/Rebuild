import Link from 'next/link';
import { services } from '@/features/services/services';

export function ServiceGrid({ exclude }: { exclude?: string }) {
  return (
    <ul className="services">
      {services
        .filter((service) => service.slug !== exclude)
        .map((service) => (
          <li key={service.slug}>
            <Link className="service" href={`/services/${service.slug}`}>
              <span className="service-index">{service.id}</span>
              <div className="service-name">
                <h3>{service.title}</h3>
                <strong>{service.subtitle}</strong>
              </div>
              <p>{service.description}</p>
              <span className="service-arrow" aria-hidden="true">
                →
              </span>
            </Link>
          </li>
        ))}
    </ul>
  );
}
