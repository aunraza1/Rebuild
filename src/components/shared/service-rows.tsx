import Image from 'next/image';
import Link from 'next/link';
import './service-rows.css';

export type ServiceRow = {
  href: string;
  name: string;
  summary: string;
  photo: { src: string };
};

/** Services as a plain list with small photos. */
export function ServiceRows({ rows }: { rows: readonly ServiceRow[] }) {
  return (
    <ul className="related-rows">
      {rows.map((row) => (
        <li key={row.href}>
          <Link href={row.href}>
            <span className="related-thumb">
              <Image src={row.photo.src} alt="" fill sizes="160px" />
            </span>
            <strong>{row.name}</strong>
            <small>{row.summary}</small>
            <span className="related-go" aria-hidden="true">
              →
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
