import Link from 'next/link';
import './service-index.css';

export type ServiceIndexRow = { href: string; name: string; summary: string };

/** A text-only index of services: number, name, one-line summary and an arrow, each a link. */
export function ServiceIndex({ rows }: { rows: readonly ServiceIndexRow[] }) {
  return (
    <ol className="svc-index">
      {rows.map((row, index) => (
        <li key={row.href}>
          <Link href={row.href}>
            <span className="svc-index-no" aria-hidden="true">
              {String(index + 1).padStart(2, '0')}
            </span>
            <span className="svc-index-text">
              <strong>{row.name}</strong>
              <span>{row.summary}</span>
            </span>
            <span className="svc-index-arrow" aria-hidden="true">
              →
            </span>
          </Link>
        </li>
      ))}
    </ol>
  );
}
