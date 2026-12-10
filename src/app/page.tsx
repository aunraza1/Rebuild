import Image from 'next/image';
import { ScrollHome } from '@/features/home/components/scroll-home';
import Link from 'next/link';
import { ServiceGrid } from '@/features/services/components/service-grid';
import { whatsapp } from '@/config/contact';

export default function Home() {
  return (
    <>
      <main id="main">
        <ScrollHome />
        <section className="hero">
          <div className="hero-copy">
            <div className="location">
              <span /> At home in Bahria Town Karachi
            </div>
            <h2>
              A new address.
              <br />A better beginning.
            </h2>
            <p>
              From your first property inspection to the last curtain fitting. We help you find,
              move into and care for your home.
            </p>
            <div className="hero-actions">
              <a
                className="button"
                href={`${whatsapp}?text=Hi%20Rebuild%2C%20I%20would%20like%20to%20plan%20my%20move.`}
              >
                Plan your move <span>↗</span>
              </a>
              <Link className="text-link" href="/services">
                Explore our services →
              </Link>
            </div>
            <div className="hero-note">
              <span>One point of contact.</span>
              <span>Every stage of home.</span>
            </div>
          </div>
          <div className="hero-photo">
            <Image
              src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1800&q=85"
              alt="Contemporary home with landscaped outdoor space, an illustrative property photograph"
              fill
              priority
              sizes="(max-width: 800px) 100vw, 52vw"
            />
            <div className="photo-caption">
              <span>A space to make your own.</span>
              <span>Design. Move. Live.</span>
            </div>
            <Link className="photo-badge" href="/move-in-package">
              <span>Move-in ready</span>
              <strong>
                Less to manage.
                <br />
                More to look forward to.
              </strong>
              <span>Discover the package ↗</span>
            </Link>
          </div>
        </section>
        <div className="service-strip">
          <span>Inspect</span>
          <i /> <span>Move</span>
          <i />
          <span>Settle in</span>
          <i />
          <span>Maintain</span>
          <i />
          <span>Reimagine</span>
        </div>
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
            <ul>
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
            <p className="fine">
              Your package is tailored to your property and needs. Work, materials, timing and
              pricing are confirmed in your quote.
            </p>
            <a
              className="button light"
              href={`${whatsapp}?text=Hi%20Rebuild%2C%20please%20help%20me%20build%20a%20move-in%20package.`}
            >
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
        <section className="contact">
          <span>Bahria Town Karachi</span>
          <h2>
            Your next chapter
            <br />
            starts with a conversation.
          </h2>
          <a className="button light" href={whatsapp}>
            Chat on WhatsApp ↗
          </a>
          <a className="phone" href="tel:+923232970705">
            0323 2970705
          </a>
        </section>
      </main>
    </>
  );
}
