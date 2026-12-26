import type { Metadata } from 'next';
import { Cormorant_Garamond, Geist } from 'next/font/google';
import { siteName, siteUrl } from '@/config/site';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const cormorant = Cormorant_Garamond({
  variable: '--font-serif',
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  // Search Console HTML-tag verification; omitted when the variable is unset.
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION },
  title: { default: siteName, template: `%s | ${siteName}` },
  description:
    'Property inspection, renovation, construction, property and facility management and real estate from offices in Bahria Town and DHA Karachi.',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${cormorant.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
