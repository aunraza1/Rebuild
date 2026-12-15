'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState, useTransition, type MouseEvent, type ReactNode } from 'react';

export type FilterTab = { href: string; label: string; count: number; active: boolean };

/**
 * Status tabs that highlight immediately on click and dim the results while the server renders
 * the new list, so a slow database round-trip still feels responsive.
 */
export function FilterView({
  tabs,
  children,
}: {
  tabs: readonly FilterTab[];
  children: ReactNode;
}) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [clicked, setClicked] = useState<string | null>(null);
  const activeHref = (isPending && clicked) || tabs.find((tab) => tab.active)?.href;

  function onClick(event: MouseEvent<HTMLAnchorElement>, href: string) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
    event.preventDefault();
    setClicked(href);
    startTransition(() => router.push(href));
  }

  return (
    <>
      <nav className="admin-tabs" aria-label="Filter by status">
        {tabs.map((tab) => (
          <Link
            key={tab.href}
            href={tab.href}
            aria-current={activeHref === tab.href ? 'page' : undefined}
            onClick={(event) => onClick(event, tab.href)}
          >
            {tab.label} <span>{tab.count}</span>
          </Link>
        ))}
      </nav>
      <div className="admin-results" data-pending={isPending || undefined} aria-busy={isPending}>
        {children}
      </div>
    </>
  );
}
