import { Suspense } from 'react';
import { SiteHeader } from '@/components/layout/site-header';
import { SiteFooter } from '@/components/layout/site-footer';
import { ScrollReveal } from '@/components/shared/scroll-reveal';
import '@/styles/inner-pages.css';

/** Public website chrome. The admin portal lives outside this group. */
export default function SiteLayout({ children }: LayoutProps<'/'>) {
  return (
    <>
      <SiteHeader />
      {children}
      <SiteFooter />
      <Suspense fallback={null}>
        <ScrollReveal />
      </Suspense>
    </>
  );
}
