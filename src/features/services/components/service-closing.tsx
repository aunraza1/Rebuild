import { AccentTitle } from '@/components/shared/accent-title';
import { FaqList } from '@/components/shared/faq-list';
import { RelatedPanels } from './related-panels';
import { InquiryForm } from '@/components/shared/inquiry-form';
import { photos, servicePhotos } from '@/config/photos';
import { services, type Service } from '@/features/services/services';

/** Inquiry, related services and FAQ: the shared end of every service page. FAQ stays last. */
export function ServiceClosing({ service }: { service: Service }) {
  const related = services.filter((item) => item.slug !== service.slug).slice(0, 3);

  return (
    <>
      <section className="band band--navy" id="inquiry" aria-labelledby="inquiry-title">
        <div className="inquiry-layout">
          <div>
            <p className="eyebrow">Start here</p>
            <h2 id="inquiry-title">
              <AccentTitle text={`${service.cta}.`} />
            </h2>
            <p>Share a few details and we will get back to you.</p>
          </div>
          <InquiryForm subject={service.inquirySubject} heading={`Inquiry: ${service.navLabel}`} />
        </div>
      </section>

      <section className="band related-band" aria-labelledby="related-title">
        <div className="split-head related-head">
          <p className="eyebrow">Also from Rebuild</p>
          <h2 id="related-title">
            Related <span className="accent">services.</span>
          </h2>
        </div>
        <RelatedPanels
          panels={related.map((item) => ({
            href: `/services/${item.slug}`,
            name: item.navLabel,
            summary: item.summary,
            photo: servicePhotos[item.slug] ?? photos.heroHouseDusk,
          }))}
        />
      </section>
      <section className="band faq-band" aria-labelledby="faq-title">
        <div className="split-head">
          <p className="eyebrow">Questions</p>
          <h2 id="faq-title">
            Frequently <span className="accent">asked.</span>
          </h2>
        </div>
        <FaqList faqs={service.faqs} />
      </section>
    </>
  );
}
