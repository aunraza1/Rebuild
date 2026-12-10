import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PageIntro } from '@/components/shared/page-intro';
import { inquiryUrl } from '@/config/contact';
import { getService } from '@/features/services/services';

export function ServiceDetail({ slug }: { slug: string }) {
  const service = getService(slug);
  if (!service) notFound();

  return (
    <main id="main">
      <PageIntro
        title={service.title}
        description={service.description}
        parent={{ href: '/services', label: 'Services' }}
      />
      <section className="section page-content detail-layout">
        <div>
          <h2>{service.subtitle}</h2>
          <h3>Scope to discuss</h3>
          <ul className="scope-list">
            {service.scope.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p>
            Work, materials, pricing and timing are agreed in your quote before work begins. The
            final scope depends on your property and requirements.
          </p>
        </div>
        <aside className="inquiry-panel">
          <h2>Plan your {service.title.toLowerCase()}</h2>
          <p>{service.preparation}</p>
          <a className="button" href={inquiryUrl(service.title)}>
            Discuss this service ↗
          </a>
          <Link className="text-link" href="/contact">
            Other ways to contact us →
          </Link>
        </aside>
      </section>
      <section className="contact">
        <h2>Moving into a new home?</h2>
        <p>Combine inspection, shifting and setup in a tailored move-in package.</p>
        <Link className="button" href="/move-in-package">
          Explore the package →
        </Link>
      </section>
    </main>
  );
}
