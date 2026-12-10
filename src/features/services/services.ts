export type Service = {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  scope: readonly string[];
  preparation: string;
};

export const services: readonly Service[] = [
  {
    id: '01',
    title: 'Property inspection',
    subtitle: 'Know your home before you move.',
    description:
      'A practical check of plumbing, electrical fittings, seepage, finishes and visible defects before handover.',
    slug: 'property-inspection',
    scope: [
      'Plumbing and electrical fittings',
      'Visible seepage and finish defects',
      'Pre-handover repair checklist',
    ],
    preparation:
      'Share the property location, handover date and any visible concerns. Access to the property will need to be arranged.',
  },
  {
    id: '02',
    title: 'Complete shifting',
    subtitle: 'From packed boxes to settled in.',
    description:
      'Packing, transport, unloading and placement, coordinated around your moving date.',
    slug: 'complete-shifting',
    scope: ['Packing and transport', 'Unloading at your new home', 'Furniture placement'],
    preparation:
      'Share both locations, your moving date, the items to move and any stairs or access restrictions.',
  },
  {
    id: '03',
    title: 'Move-in essentials',
    subtitle: 'The little things that make it home.',
    description:
      'Deep cleaning, pest control, locks, curtain fittings, appliance installation and everyday setup.',
    slug: 'move-in-essentials',
    scope: [
      'Deep cleaning and pest-control coordination',
      'Locks and curtain fittings',
      'Appliance installation and home setup',
    ],
    preparation:
      'Share your move-in date, property condition and the installations or finishing work you need.',
  },
  {
    id: '04',
    title: 'Maintenance & repairs',
    subtitle: 'Keep your home working beautifully.',
    description:
      'Electrical, plumbing, AC servicing and general repairs, with the scope agreed before work begins.',
    slug: 'maintenance-repairs',
    scope: ['Electrical and plumbing repairs', 'AC servicing', 'General maintenance'],
    preparation:
      'Describe the issue, the property location and any relevant photos. Mention urgent concerns when you contact us.',
  },
  {
    id: '05',
    title: 'Design & renovation',
    subtitle: 'Make more of the space you have.',
    description: 'Painting, kitchens, bathrooms, interiors and thoughtful upgrades for your home.',
    slug: 'design-renovation',
    scope: [
      'Painting and interior upgrades',
      'Kitchen and bathroom renovation',
      'Scope and materials planning',
    ],
    preparation:
      'Share the rooms you want to change, your priorities, preferred timing and budget range.',
  },
  {
    id: '06',
    title: 'Real estate',
    subtitle: 'Find your next address.',
    description: 'Support with buying, selling and renting property in Bahria Town Karachi.',
    slug: 'real-estate',
    scope: ['Buying a property', 'Selling a property', 'Renting in Bahria Town Karachi'],
    preparation:
      'Tell us whether you are buying, selling or renting, along with the location, property type and budget or asking price.',
  },
];

export function getService(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}
