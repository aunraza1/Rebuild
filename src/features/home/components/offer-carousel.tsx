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
  const [position, setPosition] = useState({ index: 0, progress: 0 });

  useEffect(() => {
    const node = list.current;
    if (!node) return;
    const update = () => {
      const range = node.scrollWidth - node.clientWidth;
      const card = node.firstElementChild as HTMLElement | null;
      const pitch = card ? card.offsetWidth + 16 : 1;
      setEdges({
        start: node.scrollLeft < 4,
        end: node.scrollLeft + node.clientWidth > node.scrollWidth - 4,
      });
      setPosition({
        index: Math.round(node.scrollLeft / pitch),
        progress: range > 0 ? node.scrollLeft / range : 0,
      });
    };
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
    if (node && card) node.scrollBy({ left: direction * (card.offsetWidth + 16) });
  };

  const total = String(offers.length).padStart(2, '0');

  return (
    <div className="offers-layout">
      <div className="offers-side">
        <div className="offers-copy-block">{children}</div>
        <div className="offers-controls">
          <p className="offers-count" aria-live="polite">
            <strong>{String(Math.min(position.index + 1, offers.length)).padStart(2, '0')}</strong>
            <span> / {total}</span>
          </p>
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
          <div className="offers-progress" aria-hidden="true">
            <i style={{ scale: `${Math.max(0.12, position.progress)} 1` }} />
          </div>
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
