import type { Metadata } from 'next';
import { Suspense } from 'react';
import { Cormorant_Garamond, Geist, Geist_Mono, Outfit, Quicksand } from 'next/font/google';
import './globals.css';
import { SiteHeader } from '@/components/layout/site-header';
import { SiteFooter } from '@/components/layout/site-footer';
import { ScrollReveal } from '@/components/shared/scroll-reveal';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const outfit = Outfit({
  variable: '--font-display',
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
});

const cormorant = Cormorant_Garamond({
  variable: '--font-serif',
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
});

const quicksand = Quicksand({
  variable: '--font-label',
  subsets: ['latin'],
  weight: ['500', '600'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: { default: 'Rebuild Design & Realty', template: '%s | Rebuild Design & Realty' },
  description:
    'Renovation and interiors, property inspection, construction, property management, facility management and real estate in Bahria Town Karachi.',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${outfit.variable} ${cormorant.variable} ${quicksand.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <SiteHeader />
        {children}
        <SiteFooter />
        <Suspense fallback={null}>
          <ScrollReveal />
        </Suspense>
      </body>
    </html>
  );
}
