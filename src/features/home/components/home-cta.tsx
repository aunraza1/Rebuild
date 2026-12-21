import Image from 'next/image';
import Link from 'next/link';
import { consultationLink } from '@/config/navigation';
import { photos } from '@/config/photos';
import './home-cta.css';

/** Full-bleed closing call to action. One primary button only. */
export function HomeCta() {
  return (
    <section className="home-cta" aria-labelledby="home-cta-title">
      <Image
        src={photos.heroHouseDusk.src}
        alt=""
        fill
        sizes="100vw"
        className="home-cta-photo"
        aria-hidden
      />
      <div className="home-cta-copy">
        <p className="eyebrow">Start here</p>
        <h2 id="home-cta-title">
          Let’s talk about <span className="accent">your property.</span>
        </h2>
        <p>
          Tell us what you need. We discuss the scope first, arrange a visit where needed and
          confirm everything in writing.
        </p>
        <Link className="button button--primary" href={consultationLink.href}>
          {consultationLink.label} <span aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  );
}
