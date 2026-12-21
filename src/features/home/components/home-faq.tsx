import { FaqList } from '@/components/shared/faq-list';
import type { Faq } from '@/features/services/services';

const FAQS: readonly Faq[] = [
  {
    question: 'Which services do you offer?',
    answer:
      'Property inspection, renovation and interiors, construction, property management, facility management and real estate in Bahria Town Karachi.',
  },
  {
    question: 'How do I get started?',
    answer:
      'Book a consultation and share the location, the help you need and your timeline. We discuss the scope first and arrange a visit where needed.',
  },
  {
    question: 'How is pricing decided?',
    answer:
      'Every property and scope is different. We visit or review the details first and confirm a written quote before any work begins.',
  },
  {
    question: 'Who will I deal with during the work?',
    answer:
      'One point of contact for the whole team, with photographs and updates until the job is done.',
  },
];

/** General questions. Sits last on the home page, directly above the footer. */
export function HomeFaq() {
  return (
    <section className="band faq-band" aria-labelledby="faq-title">
      <div className="split-head">
        <p className="eyebrow">Questions</p>
        <h2 id="faq-title">
          Frequently <span className="accent">asked.</span>
        </h2>
      </div>
      <FaqList faqs={FAQS} />
    </section>
  );
}
