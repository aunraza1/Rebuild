export type NavItem = { href: string; label: string };

export const primaryNavigation: readonly NavItem[] = [
  { href: '/real-estate', label: 'Real Estate' },
  { href: '/projects', label: 'Projects' },
  { href: '/about', label: 'About Us' },
  { href: '/contact', label: 'Contact Us' },
];

export const consultationLink: NavItem = {
  href: '/book-consultation',
  label: 'Book a Consultation',
};
