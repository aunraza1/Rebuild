import type { Metadata } from 'next';
import Link from 'next/link';
import { PageIntro } from '@/components/shared/page-intro';
import { inquiryUrl, phone } from '@/config/contact';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Contact Rebuild Design & Realty about your home, moving plans or property needs in Bahria Town Karachi.',
};

export default function ContactPage() {
  return (
    <main id="main">
      <PageIntro
        title="Let’s talk about your home"
        description="Tell us what you need help with in Bahria Town Karachi. We’ll discuss the scope and arrange a visit where needed."
      />
      <section className="section page-content detail-layout">
        <div>
          <h2>Start a conversation</h2>
          <p>
            Contact Rebuild Design & Realty directly to discuss your property, services and
            preferred dates.
          </p>
          <div className="contact-options">
            <a className="button" href={inquiryUrl('help with my home')}>
              Message on WhatsApp ↗
            </a>
            <a className="text-link" href={`tel:${phone}`}>
              Call 0323 2970705
            </a>
          </div>
          <p>Work is confirmed after we agree on your scope, quote and schedule.</p>
        </div>
        <aside className="inquiry-panel">
          <h2>What to share</h2>
          <ul className="scope-list">
            <li>Your property location</li>
            <li>The service or issue you need help with</li>
            <li>Your preferred date or moving timeline</li>
            <li>Photos or access details where relevant</li>
          </ul>
          <Link className="text-link" href="/services">
            Find the right service →
          </Link>
        </aside>
      </section>
    </main>
  );
}
