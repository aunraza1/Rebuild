import Link from 'next/link';
import { services } from '@/features/services/services';

export function ServiceGrid({ exclude }: { exclude?: string }) {
  return (
    <div className="services">
      {services
        .filter((service) => service.slug !== exclude)
        .map((service) => (
          <Link className="service" href={`/services/${service.slug}`} key={service.slug}>
            <div className="service-top">
              <span>{service.id}</span>
              <span aria-hidden="true">↗</span>
            </div>
            <h3>{service.title}</h3>
            <strong>{service.subtitle}</strong>
            <p>{service.description}</p>
            <span className="text-link">Explore service →</span>
          </Link>
        ))}
    </div>
  );
}
