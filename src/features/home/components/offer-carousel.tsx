'use client';

import Image from 'next/image';
import Link from 'next/link';
import { type ReactNode, useEffect, useRef, useState } from 'react';
import './offer-carousel.css';

type Offer = {
  slug: string;
  id: string;
  href: string;
  title: string;
  headline: string;
  action: string;
  photo?: { src: string; alt: string };
  focus?: string;
};

/** A product-style row: swipe, trackpad or the arrow buttons. */
export function OfferCarousel({ offers, children }: { offers: Offer[]; children: ReactNode }) {
  const list = useRef<HTMLOListElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  useEffect(() => {
    const node = list.current;
    if (!node) return;
    const update = () =>
      setEdges({
        start: node.scrollLeft < 4,
        end: node.scrollLeft + node.clientWidth > node.scrollWidth - 4,
      });
    update();
    node.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      node.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  const move = (direction: 1 | -1) => {
    const node = list.current;
    const card = node?.firstElementChild as HTMLElement | null;
    if (node && card) node.scrollBy({ left: direction * (card.offsetWidth + 3) });
  };

  return (
    <div>
      <div className="offers-head">
        <div>{children}</div>
        <div className="offers-arrows">
          <button type="button" onClick={() => move(-1)} disabled={edges.start}>
            <span aria-hidden="true">←</span>
            <span className="sr-only">Previous services</span>
          </button>
          <button type="button" onClick={() => move(1)} disabled={edges.end}>
            <span aria-hidden="true">→</span>
            <span className="sr-only">Next services</span>
          </button>
        </div>
      </div>
      <ol className="offers-list" ref={list}>
        {offers.map((offer) => (
          <li key={offer.slug}>
            <Link href={offer.href}>
              <div className="offers-media">
                {offer.photo && (
                  <Image
                    src={offer.photo.src}
                    alt={offer.photo.alt}
                    fill
                    style={{ objectPosition: offer.focus }}
                    sizes="(max-width: 600px) 90vw, (max-width: 1100px) 50vw, 33vw"
                  />
                )}
              </div>
              <div className="offers-copy">
                <span className="offers-no">{offer.id}</span>
                <h3>{offer.title}</h3>
                <p>{offer.headline}</p>
                <span className="offers-action">
                  {offer.action} <span aria-hidden="true">→</span>
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}
