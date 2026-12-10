import Image from 'next/image';
import { ScrollHome } from '@/features/home/components/scroll-home';
import Link from 'next/link';
import { ServiceGrid } from '@/features/services/components/service-grid';
import { inquiryUrl, phone, whatsapp } from '@/config/contact';

export default function Home() {
  return (
    <>
      <main id="main">
        <ScrollHome />
        <section id="services" className="section">
          <div className="section-heading">
            <div className="eyebrow">Your home, from start to settled</div>
            <h2>
              Six services.
              <br />
              One familiar team.
            </h2>
            <p>
              Buying a place, moving the family or giving a room a fresh start? Bring it all to
              Rebuild Design & Realty.
            </p>
          </div>
          <ServiceGrid />
          <Link className="text-link section-more" href="/services">
            Compare all services →
          </Link>
        </section>
        <section id="package" className="package">
          <div className="package-image">
            <Image
              src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85"
              alt="Bright furnished living room illustrating a home after moving in"
              fill
              sizes="(max-width: 800px) 100vw, 50vw"
            />
          </div>
          <div className="package-copy">
            <div className="eyebrow">The complete move-in package</div>
            <h2>
              You bring the family.
              <br />
              We handle the details.
            </h2>
            <p>
              Shifting ke baad bhi bohat kuch baqi hota hai. Let’s make a plan for all of it, before
              moving day.
            </p>
            <ul className="package-list">
              {[
                'Pre-move property inspection & repair checklist',
                'Packing, transport & furniture placement',
                'Deep cleaning & pest-control coordination',
                'Electrical, plumbing & appliance setup',
                'Curtains, locks & finishing touches',
              ].map((x) => (
                <li key={x}>
                  <span>✓</span>
                  {x}
                </li>
              ))}
            </ul>
            <Link className="text-link text-link--light" href="/move-in-package">
              See what the package covers →
            </Link>
            <p className="fine">
              Your package is tailored to your property and needs. Work, materials, timing and
              pricing are confirmed in your quote.
            </p>
            <a className="button button--brass" href={inquiryUrl('a tailored move-in package')}>
              Build my package ↗
            </a>
          </div>
        </section>
        <section id="process" className="section process">
          <div>
            <div className="eyebrow">A simpler way home</div>
            <h2>
              Tell us what’s next.
              <br />
              We’ll plan the rest.
            </h2>
          </div>
          <div className="steps">
            {[
              [
                '01',
                'Tell us about your home',
                'Share your property location, the help you need and your preferred date.',
              ],
              [
                '02',
                'Agree on a clear plan',
                'We discuss the scope, arrange a visit where needed and provide a tailored quote.',
              ],
              [
                '03',
                'Let’s get it done',
                'Your agreed services are coordinated through one point of contact.',
              ],
            ].map(([n, t, d]) => (
              <div key={n}>
                <span>{n}</span>
                <h3>{t}</h3>
                <p>{d}</p>
              </div>
            ))}
          </div>
        </section>
        <section className="contact contact--dark">
          <span className="eyebrow">Bahria Town Karachi</span>
          <h2>
            Your next chapter
            <br />
            starts with a conversation.
          </h2>
          <a className="button button--brass" href={whatsapp}>
            Chat on WhatsApp ↗
          </a>
          <a className="phone" href={`tel:${phone}`}>
            0323 2970705
          </a>
        </section>
      </main>
    </>
  );
}
