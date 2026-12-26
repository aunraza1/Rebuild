declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export type LeadType = 'consultation' | 'property_inquiry' | 'property_listing';

/**
 * GA4 recommended `generate_lead` event, sent after the server has accepted a form. Carries the lead
 * type and page path only, never form values. Does nothing when analytics is not configured.
 */
export function trackLead(leadType: LeadType): void {
  window.gtag?.('event', 'generate_lead', {
    lead_type: leadType,
    page_path: window.location.pathname,
  });
}
