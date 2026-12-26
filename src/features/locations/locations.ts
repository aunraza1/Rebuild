import type { Faq } from '@/features/services/services';

/**
 * Content for the two office pages. Each entry is written for the enquiries of that office's
 * visitors; keep them distinct, and state only what the service list and owner decisions support.
 */
export type LocationContent = {
  slug: string;
  metaTitle: string;
  metaDescription: string;
  heading: string;
  title: string;
  lead: string;
  servicesTitle: { text: string; accent: string };
  services: readonly { href: string; name: string; summary: string }[];
  prepare: readonly (readonly [string, string])[];
  locationPlaceholder: string;
  faqs: readonly Faq[];
};

export const locations: readonly LocationContent[] = [
  {
    slug: 'bahria-town-karachi',
    metaTitle: 'Property Services in Bahria Town Karachi',
    metaDescription:
      'Buy, sell, inspect, build or manage property in Bahria Town Karachi. Visit our office in Midway-B Commercial or send us the details online.',
    heading: 'Property services in Bahria Town Karachi',
    title: 'Own it, build it, look after it.',
    lead: 'Our Bahria Town office is in Midway-B Commercial. Talk to us about a plot, a house or an apartment, whether you live here or own from abroad.',
    servicesTitle: { text: 'For Bahria Town', accent: 'owners and buyers.' },
    services: [
      {
        href: '/real-estate',
        name: 'Buying and selling',
        summary: 'Plots, villas, apartments and commercial property. Bahria Town is our focus.',
      },
      {
        href: '/list-your-property',
        name: 'List your property for sale or rent',
        summary: 'Send the details. Your contact details are not published.',
      },
      {
        href: '/services/property-inspection',
        name: 'Inspection before you buy',
        summary: 'Condition report, repair cost estimate and market valuation.',
      },
      {
        href: '/services/construction',
        name: 'Building on your plot',
        summary: 'Grey structure on its own, or through to finishing. Extensions too.',
      },
      {
        href: '/services/property-management',
        name: 'Management while you are away',
        summary: 'Caretaking, repairs, housekeeping and bills, with photographs after visits.',
      },
    ],
    prepare: [
      ['Where it is', 'Precinct, street and plot or unit number, as far as you know them.'],
      ['What it is', 'Plot, villa, apartment or commercial unit, and its size in square yards.'],
      ['What you need', 'Buying, selling, letting, building or care, and your timeline.'],
      ['Access', 'Who holds the keys, or how we can arrange a visit.'],
    ],
    locationPlaceholder: 'e.g. Precinct 10, Bahria Town',
    faqs: [
      {
        question: 'Can I list a Bahria Town property for sale or rent?',
        answer:
          'Yes. Submit it online and our team reviews it and contacts you to verify the details.',
        link: { href: '/list-your-property', label: 'Share your property' },
      },
      {
        question: 'I own a property in Bahria Town but live abroad. Can you look after it?',
        answer:
          'Yes. Overseas property management covers supervision, repairs you approve, housekeeping and bills.',
        link: { href: '/services/property-management', label: 'How property management works' },
      },
      {
        question: 'Can a property be inspected before I pay for it?',
        answer: 'Yes. An inspection can be arranged once you or the seller can give access.',
        link: { href: '/services/property-inspection', label: 'About property inspection' },
      },
    ],
  },
  {
    slug: 'dha-karachi',
    metaTitle: 'DHA Karachi Renovation & Inspection',
    metaDescription:
      'Renovation, inspection, construction and property management for DHA Karachi. Visit our office in Nishat Commercial, Phase VI, or write to us online.',
    heading: 'Renovation & property services in DHA Karachi',
    title: 'Make an existing property work again.',
    lead: 'Our DHA office is in Nishat Commercial, Phase VI. Talk to us about renovating, inspecting or maintaining a home, office or commercial space.',
    servicesTitle: { text: 'For DHA', accent: 'homes and businesses.' },
    services: [
      {
        href: '/services/renovation',
        name: 'Home and office renovation',
        summary: 'Layout, kitchens, bathrooms, finishes and furnishing in one written scope.',
      },
      {
        href: '/services/property-inspection',
        name: 'Condition check before buying or renovating',
        summary: 'Seepage, leakage and structural issues recorded with photographs.',
      },
      {
        href: '/services/construction',
        name: 'Rebuilding and extensions',
        summary: 'Additional floors and rooms, civil and structural works, or a new build.',
      },
      {
        href: '/services/property-management',
        name: 'Maintenance and overseas care',
        summary: 'Electrical, plumbing, AC and paint repairs within managed property care.',
      },
      {
        href: '/services/facility-management',
        name: 'Facilities for organisations',
        summary: 'Manpower, housekeeping and building maintenance for commercial sites.',
      },
    ],
    prepare: [
      ['Where it is', 'DHA phase, street or commercial lane, and the plot number.'],
      [
        'What is there now',
        'The age of the property if you know it, and photographs of problem areas.',
      ],
      ['How it is used', 'Lived in, let or vacant, so work and visits can be planned around it.'],
      ['What you want', 'Rooms or systems to change, your budget range and your timeline.'],
    ],
    locationPlaceholder: 'e.g. Phase VI, DHA',
    faqs: [
      {
        question: 'Can you renovate only a kitchen or a bathroom?',
        answer:
          'Tell us which rooms you mean. We visit, agree the scope and confirm it in a written quote before work starts.',
        link: { href: '/services/renovation', label: 'What renovation can include' },
      },
      {
        question: 'Do you work on offices and commercial premises?',
        answer: 'Yes. Renovation and facility services cover commercial spaces as well as homes.',
        link: { href: '/services/facility-management', label: 'Facility management' },
      },
      {
        question: 'Do I have to visit the office first?',
        answer: 'No. You can send the details online and we arrange a call or a site visit.',
        link: { href: '/book-consultation', label: 'Book a consultation' },
      },
    ],
  },
];

export function getLocation(slug: string): LocationContent | undefined {
  return locations.find((location) => location.slug === slug);
}
