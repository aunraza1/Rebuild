import { JourneyRail } from '@/components/shared/journey-rail';
import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHero } from '@/components/shared/page-hero';
import { photos } from '@/config/photos';
import { InquiryForm } from '@/components/shared/inquiry-form';
import { FaqList } from '@/components/shared/faq-list';
import { serviceArea } from '@/config/contact';
import { DealScene } from '@/features/real-estate/deal-scene';

export const metadata: Metadata = {
  title: 'Real Estate',
  description: `Property buying and selling and property investment consultancy in ${serviceArea}, with inspection and valuation support from one partner.`,
  alternates: { canonical: '/real-estate' },
};

const PATHS = [
  ['Property Buying', 'Shortlisting, viewings and a pre-purchase inspection before you commit.'],
  ['Property Selling', 'Preparing the property, presenting it well and handling enquiries.'],
  [
    'Property Investment Consultancy',
    'Understanding options and value, then managing the property once you own it.',
  ],
] as const;

const FAQS = [
  {
    question: 'Do you only deal in Bahria Town Karachi?',
    answer: `Our focus is ${serviceArea}. Tell us what you are looking for and we will advise.`,
  },
  {
    question: 'Can you inspect a property before I buy it?',
    answer: 'Yes. Our property inspection service can be arranged before you make a decision.',
  },
  {
    question: 'How do I find a suitable property?',
    answer:
      'Share your requirements: property type, purpose, budget and preferred precinct. We will contact you with suitable options.',
  },
];

export default function RealEstatePage() {
  return (
    <main id="main">
      <PageHero
        image={photos.realEstateAerialCommunity}
        title={
          <>
            The right property.
            <br />
            <span className="accent">The right beginning.</span>
          </>
        }
        lead="Property buying and selling and investment consultancy — with inspection, valuation and management available from the same team."
      >
        <Link className="button button--primary" href="#requirements">
          Share your requirements →
        </Link>
      </PageHero>
      <DealScene />

      <section className="band" aria-labelledby="paths-title">
        <div className="split-head">
          <p className="eyebrow">How we help</p>
          <h2 id="paths-title">
            Three ways <span className="accent">we help.</span>
          </h2>
        </div>
        <JourneyRail steps={PATHS.map(([title, description]) => ({ title, description }))} />
      </section>
      <section className="band band--navy" id="requirements" aria-labelledby="req-title">
        <div className="inquiry-layout">
          <div>
            <p className="eyebrow">Property search</p>
            <h2 id="req-title">
              Tell us what <span className="accent">you are looking for.</span>
            </h2>
            <p>Property type, purpose, budget and preferred precinct help us shortlist options.</p>
          </div>
          <InquiryForm
            subject="buying, renting or selling property"
            heading="Property requirements"
            selects={[
              { name: 'purpose', label: 'I want to', options: ['Buy', 'Sell', 'Invest'] },
              {
                name: 'type',
                label: 'Property type',
                options: ['House / villa', 'Apartment', 'Plot', 'Commercial'],
              },
            ]}
            messageLabel="Budget, size and other requirements"
          />
        </div>
      </section>
      <section className="band list-cta" aria-labelledby="list-cta-title">
        <div className="list-cta-inner">
          <div>
            <p className="eyebrow">Property owners</p>
            <h2 id="list-cta-title">
              Selling or renting out? <span className="accent">Leave it with us.</span>
            </h2>
            <p>
              Share your plot, villa or apartment. We keep the details with our team and connect you
              directly with suitable buyers and tenants.
            </p>
          </div>
          <Link className="button button--primary" href="/list-your-property">
            Share your property <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      <section className="band band--tint" aria-labelledby="re-faq">
        <div className="split-head">
          <p className="eyebrow">Questions</p>
          <h2 id="re-faq">
            Frequently <span className="accent">asked.</span>
          </h2>
        </div>
        <FaqList faqs={FAQS} />
      </section>
    </main>
  );
}
