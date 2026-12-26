import { track } from '@vercel/analytics';

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export type LeadType = 'consultation' | 'property_inquiry' | 'property_listing';

/**
 * `generate_lead` event for Vercel Analytics and GA4, sent after the server has accepted a form.
 * Carries the lead type and page path only, never form values. Vercel shows custom events on paid
 * plans only; the GA4 call does nothing until a measurement ID is configured.
 */
export function trackLead(leadType: LeadType): void {
  track('generate_lead', { lead_type: leadType });
  window.gtag?.('event', 'generate_lead', {
    lead_type: leadType,
    page_path: window.location.pathname,
  });
}

/** Chat clicks, for Vercel Analytics and GA4. A click is not a confirmed lead. */
export function trackWhatsAppClick(): void {
  track('whatsapp_click');
  window.gtag?.('event', 'whatsapp_click', { page_path: window.location.pathname });
}
