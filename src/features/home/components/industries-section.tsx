import Image from 'next/image';
import Link from 'next/link';
import { photos } from '@/config/photos';
import { getService } from '@/features/services/services';

const INDUSTRIES = getService('facility-management')?.industries ?? [];
const PHOTO = photos.facilityOfficeElectrician;

/** Facility management for organisations: photo on one side, numbered industries on the other. */
export function IndustriesSection() {
  return (
    <section className="band band--tint industries" aria-labelledby="industries-title">
      <div className="industries-layout">
        <figure className="industries-media">
          <Image src={PHOTO.src} alt={PHOTO.alt} fill sizes="(max-width: 900px) 100vw, 42vw" />
          <figcaption>
            <span className="industries-chip">Facility management</span>
            <span className="industries-credit">Photo: {PHOTO.credit} / Unsplash</span>
          </figcaption>
        </figure>

        <div className="industries-copy">
          <p className="eyebrow">Industries we serve</p>
          <h2 id="industries-title">
            Beyond homes, <span className="accent">for organizations.</span>
          </h2>
          <p className="industries-lead">
            Manpower, housekeeping and building maintenance for the facilities that keep Karachi
            working.
          </p>
          <ol className="industries-list">
            {INDUSTRIES.map((industry, index) => (
              <li key={industry}>
                <span className="industries-no" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="industries-name">{industry}</span>
              </li>
            ))}
          </ol>
          <Link className="button button--primary" href="/services/facility-management">
            Explore facility management <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
