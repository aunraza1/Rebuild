import type { Metadata } from 'next';
import { PageIntro } from '@/components/shared/page-intro';
import { ServiceGrid } from '@/features/services/components/service-grid';

export const metadata: Metadata = {
  title: 'Home & Property Services',
  description:
    'Explore property inspection, shifting, move-in setup, repairs, renovation and real estate services in Bahria Town Karachi.',
};

export default function ServicesPage() {
  return (
    <main id="main">
      <PageIntro
        title="Home & property services"
        description="Choose the support your home needs. Explore the scope of each service and what to share when you contact us."
      />
      <section className="section page-content" aria-label="Available services">
        <ServiceGrid />
      </section>
    </main>
  );
}
