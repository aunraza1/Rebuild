import Image from 'next/image';
import Link from 'next/link';
import './related-panels.css';

export type RelatedPanel = {
  href: string;
  name: string;
  summary: string;
  photo: { src: string };
};

/**
 * Related services as full-height panels side by side. The one under the pointer (or focused)
 * opens wide and shows its summary; the others fold to a slim strip. Pure CSS, no script.
 */
export function RelatedPanels({ panels }: { panels: readonly RelatedPanel[] }) {
  return (
    <ul className="rel-panels">
      {panels.map((panel, index) => (
        <li key={panel.href}>
          <Link href={panel.href}>
            <Image
              src={panel.photo.src}
              alt=""
              fill
              sizes="(max-width: 900px) 100vw, 60vw"
              className="rel-photo"
            />
            <span className="rel-no" aria-hidden="true">
              {String(index + 1).padStart(2, '0')}
            </span>
            <span className="rel-folded" aria-hidden="true">
              {panel.name}
            </span>
            <span className="rel-open">
              <strong>{panel.name}</strong>
              <span>{panel.summary}</span>
              <em>
                Explore <span aria-hidden="true">→</span>
              </em>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
