export const whatsapp = 'https://wa.me/923232970705';
export const serviceArea = 'Bahria Town Karachi';
/** Rebuild Design & Realty is a subsidiary of this company (owner decision, 2026-12-21). */
export const parentCompany = 'NK Enterprises';

export type Office = { name: string; address: string; mapUrl: string };

const mapsSearch = (query: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

/** Office addresses supplied by the owner (2026-12-15). */
export const offices: readonly Office[] = [
  {
    name: 'Bahria Town Karachi Office',
    address:
      'Office No. 403, 4th Floor, Plot No. 239-B, Commercial Lane No. 12, Midway-B Commercial, Bahria Town Karachi, Pakistan.',
    mapUrl: mapsSearch('Midway-B Commercial, Plot 239-B, Commercial Lane 12, Bahria Town Karachi'),
  },
  {
    name: 'DHA Karachi Office',
    address: 'Plot No. 6-C, Nishat Commercial, Lane No. 7, Phase VI, DHA, Karachi, Pakistan.',
    mapUrl: mapsSearch('Plot 6-C, Nishat Commercial, Lane 7, Phase VI, DHA, Karachi'),
  },
];

export function inquiryUrl(subject: string): string {
  return whatsappMessageUrl(`Hi Rebuild, I would like to discuss ${subject}.`);
}

export function whatsappMessageUrl(message: string): string {
  return `${whatsapp}?text=${encodeURIComponent(message)}`;
}
