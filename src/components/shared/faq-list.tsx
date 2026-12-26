import Link from 'next/link';
import type { Faq } from '@/features/services/services';

export function FaqList({ faqs }: { faqs: readonly Faq[] }) {
  return (
    <div className="faq-list">
      {faqs.map((faq) => (
        <details key={faq.question}>
          <summary>
            {faq.question}
            <span aria-hidden="true" />
          </summary>
          <p>
            {faq.answer}
            {faq.link && (
              <>
                {' '}
                <Link href={faq.link.href}>{faq.link.label}</Link>.
              </>
            )}
          </p>
        </details>
      ))}
    </div>
  );
}
