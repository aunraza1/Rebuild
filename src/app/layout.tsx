import type { Metadata } from 'next';
import { Cormorant_Garamond, Geist } from 'next/font/google';
import { parentCompany } from '@/config/contact';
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
  title: { default: 'Rebuild Design & Realty', template: '%s | Rebuild Design & Realty' },
  description:
    'Property inspection, renovation and interiors, construction, property management, facility management and real estate in Bahria Town Karachi. A subsidiary of NK Enterprises.',
};

/** Tells search engines that Rebuild is a subsidiary of NK Enterprises. */
const organization = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Rebuild Design & Realty',
  parentOrganization: { '@type': 'Organization', name: parentCompany },
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${cormorant.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }}
        />
        {children}
      </body>
    </html>
  );
}
