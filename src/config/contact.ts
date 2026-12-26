export const serviceArea = 'Bahria Town Karachi';
export const contactEmail = 'info@rebuildgroup.net';
/** WhatsApp chat supplied by the owner (2026-12-26). Linked from the floating button only. */
export const whatsappUrl = 'https://wa.me/923232970705';
/** Parent company. Public copy says "Powered by", not "subsidiary" (owner, 2026-12-26). */
export const parentCompany = 'NK Enterprises';

export type Office = {
  id: string;
  /** Path segment of the office page under `/locations`. */
  slug: string;
  /** Short locality name used in links and headings. */
  area: string;
  name: string;
  /** Street part of `address`, for structured data. */
  street: string;
  address: string;
  mapUrl: string;
};

const mapsSearch = (query: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

/** Office addresses supplied by the owner (2026-12-15). */
export const offices: readonly Office[] = [
  {
    id: 'office-bahria-town',
    slug: 'bahria-town-karachi',
    area: 'Bahria Town Karachi',
    name: 'Bahria Town Karachi Office',
    street:
      'Office No. 403, 4th Floor, Plot No. 239-B, Commercial Lane No. 12, Midway-B Commercial, Bahria Town',
    address:
      'Office No. 403, 4th Floor, Plot No. 239-B, Commercial Lane No. 12, Midway-B Commercial, Bahria Town Karachi, Pakistan.',
    mapUrl: mapsSearch('Midway-B Commercial, Plot 239-B, Commercial Lane 12, Bahria Town Karachi'),
  },
  {
    id: 'office-dha',
    slug: 'dha-karachi',
    area: 'DHA Karachi',
    name: 'DHA Karachi Office',
    street: 'Plot No. 6-C, Nishat Commercial, Lane No. 7, Phase VI, DHA',
    address: 'Plot No. 6-C, Nishat Commercial, Lane No. 7, Phase VI, DHA, Karachi, Pakistan.',
    mapUrl: mapsSearch('Plot 6-C, Nishat Commercial, Lane 7, Phase VI, DHA, Karachi'),
  },
];
