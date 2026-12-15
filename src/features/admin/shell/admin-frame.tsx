'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState, type ReactNode } from 'react';
import { ADMIN_NAV, type AdminIconName } from './nav';

const ICONS: Record<AdminIconName, ReactNode> = {
  leads: <path d="M4 5h16v11H8l-4 4V5Zm4 4h8m-8 3h5" />,
  listings: <path d="M3 11 12 4l9 7M5 10v10h14V10M10 20v-5h4v5" />,
};

type Props = {
  admin: { name: string; email: string };
  signOut: ReactNode;
  children: ReactNode;
};

/** Portal chrome: fixed sidebar on desktop, off-canvas drawer on small screens. */
export function AdminFrame({ admin, signOut, children }: Props) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const active = ADMIN_NAV.flatMap((group) => group.items).find((item) =>
    pathname.startsWith(item.href),
  );
  const initials = admin.name
    .split(/\s+/)
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <div className="admin-shell" data-open={open || undefined}>
      <aside className="admin-sidebar" id="admin-sidebar" aria-label="Portal navigation">
        <Link href="/admin/leads" className="admin-sidebar-brand">
          <Image src="/brand/rebuild-logo.svg" alt="Rebuild" width={666} height={227} unoptimized />
        </Link>
        <nav>
          {ADMIN_NAV.map((group) => (
            <div key={group.label} className="admin-nav-group">
              <p>{group.label}</p>
              <ul>
                {group.items.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active?.href === item.href ? 'page' : undefined}
                      onClick={() => setOpen(false)}
                    >
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        {ICONS[item.icon]}
                      </svg>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
        <div className="admin-sidebar-foot">
          <a href="/" target="_blank" rel="noopener noreferrer">
            View website ↗
          </a>
        </div>
      </aside>
      <button
        type="button"
        className="admin-scrim"
        aria-label="Close menu"
        tabIndex={open ? 0 : -1}
        onClick={() => setOpen(false)}
      />

      <div className="admin-body">
        <header className="admin-header">
          <button
            type="button"
            className="admin-menu-button"
            aria-controls="admin-sidebar"
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            <span className="sr-only">Menu</span>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </button>
          <p className="admin-header-title">{active?.label ?? 'Admin'}</p>
          <div className="admin-account">
            <span className="admin-avatar" aria-hidden="true">
              {initials}
            </span>
            <span className="admin-account-text">
              <strong>{admin.name}</strong>
              <span>{admin.email}</span>
            </span>
            {signOut}
          </div>
        </header>
        <div className="admin-content">{children}</div>
      </div>
    </div>
  );
}
