import Image from 'next/image';
import Link from 'next/link';
import { photos } from '@/config/photos';
import { consultationLink } from '@/config/navigation';

/** Split call to action: copy on navy beside a photograph. Used at the end of key pages. */
export function CtaPanel({ id = 'cta-title' }: { id?: string }) {
  return (
    <section className="band band--tint" aria-labelledby={id}>
      <div className="cta-panel">
        <div className="cta-panel-copy">
          <p className="eyebrow">Start here</p>
          <h2 id={id}>
            Let’s talk about <span className="accent">your property.</span>
          </h2>
          <p>
            Tell us what you need. We discuss the scope first, arrange a visit where needed and
            confirm everything in writing.
          </p>
          <div className="cta-panel-actions">
            <Link className="button button--primary" href={consultationLink.href}>
              {consultationLink.label} <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
        <div className="cta-panel-media" aria-hidden="true">
          <Image
            src={photos.heroHouseDusk.src}
            alt=""
            fill
            sizes="(max-width: 900px) 100vw, 50vw"
          />
        </div>
      </div>
    </section>
  );
}
