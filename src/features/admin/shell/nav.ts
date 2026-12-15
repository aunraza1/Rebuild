/** Sidebar sections. Add new portal sections here as the portal grows. */
export type AdminNavItem = { href: string; label: string; icon: AdminIconName };
export type AdminNavGroup = { label: string; items: readonly AdminNavItem[] };
export type AdminIconName = 'leads' | 'listings';

export const ADMIN_NAV: readonly AdminNavGroup[] = [
  {
    label: 'Sales',
    items: [
      { href: '/admin/leads', label: 'Leads', icon: 'leads' },
      { href: '/admin/listings', label: 'Property listings', icon: 'listings' },
    ],
  },
];
