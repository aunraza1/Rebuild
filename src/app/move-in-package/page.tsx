import type { Metadata } from 'next';
import Link from 'next/link';
import { PageIntro } from '@/components/shared/page-intro';
import { inquiryUrl } from '@/config/contact';
import { services } from '@/features/services/services';

export const metadata: Metadata = {
  title: 'Move-in Package',
  description:
    'Plan property inspection, shifting and home setup together with a tailored move-in package in Bahria Town Karachi.',
};

export default function PackagePage() {
  return (
    <main id="main">
      <PageIntro
        title="Your move-in package"
        description="Bring inspection, moving and home setup into one plan. Choose the help you need around your property and moving date."
      />
      <section className="section page-content detail-layout">
        <div>
          <h2>From handover to moving day</h2>
          <ol className="package-stages">
            {services.slice(0, 3).map((service) => (
              <li key={service.slug}>
                <h3>
                  <Link href={`/services/${service.slug}`}>{service.title} →</Link>
                </h3>
                <p>{service.description}</p>
              </li>
            ))}
          </ol>
          <p>
            Repairs and finishing work can be discussed alongside your move. Your quote confirms the
            agreed work, materials, timing and pricing.
          </p>
        </div>
        <aside className="inquiry-panel">
          <h2>Build a plan for your home</h2>
          <p>
            Share your property location, moving date, property condition and the services you want
            included. Mention any access restrictions or installations you need.
          </p>
          <a className="button" href={inquiryUrl('a tailored move-in package')}>
            Discuss my package ↗
          </a>
          <Link className="text-link" href="/services">
            View individual services →
          </Link>
        </aside>
      </section>
    </main>
  );
}
