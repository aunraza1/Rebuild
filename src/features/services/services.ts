/**
 * Centralized service content.
 * Service names and scope (`inclusions`, `industries`) follow the official service list supplied
 * by Rebuild Design & Realty (2026-12-11). Supporting copy describes what can be discussed and
 * quoted — not guarantees, statistics or credentials.
 */

export type Signature = 'renovation' | 'inspection' | 'construction' | 'management' | 'facility';

export type Faq = {
  question: string;
  answer: string;
  /** Follow-on page for this answer, shown as a link under it. */
  link?: { href: string; label: string };
};
export type Step = { title: string; description: string };
export type Point = { title: string; description: string };

export type Service = {
  id: string;
  slug: string;
  signature: Signature;
  navLabel: string;
  title: string;
  /** Descriptive line that opens the visible H1, above the creative `headline`. */
  heading: string;
  headline: string;
  summary: string;
  intro: string;
  problems: readonly Point[];
  solutions: readonly Point[];
  inclusions: readonly Point[];
  industries?: readonly string[];
  benefits: readonly Point[];
  process: readonly Step[];
  faqs: readonly Faq[];
  inquirySubject: string;
  cta: string;
  /** Search title; the visible heading keeps the official `title`. */
  metaTitle: string;
  metaDescription: string;
};

export const quoteFaq: Faq = {
  question: 'How is pricing decided?',
  answer:
    'Every property and scope is different. We visit or review the details first and confirm a written quote before any work begins.',
};

export const services: readonly Service[] = [
  {
    id: '01',
    slug: 'property-inspection',
    signature: 'inspection',
    navLabel: 'Inspection & Assessment',
    title: 'Property Inspection & Assessment',
    heading: 'Property inspection in Karachi',
    headline: 'Know before you own.',
    summary:
      'Pre-purchase inspection, condition reports, renovation estimates and market valuation.',
    intro:
      'Fresh paint can hide a great deal. Before you buy, we inspect the property, document its condition, estimate what it will cost to put right and give you a view of its current market value.',
    problems: [
      {
        title: 'Hidden seepage and leakage',
        description:
          'Damp patches and peeling paint often point to concealed plumbing leaks or failed waterproofing.',
      },
      {
        title: 'Structural issues that are hard to judge',
        description: 'Cracks and movement look similar to an untrained eye.',
      },
      {
        title: 'Unknown repair costs',
        description: 'Buyers often discover the cost of repairs only after the deal is done.',
      },
    ],
    solutions: [
      {
        title: 'A structured inspection',
        description: 'Exterior, roof, every room, electrical and plumbing points checked in order.',
      },
      {
        title: 'A written condition report',
        description: 'Findings photographed and recorded with their location in the property.',
      },
      {
        title: 'Costs and value together',
        description: 'Renovation estimates and a market valuation to inform your decision.',
      },
    ],
    inclusions: [
      {
        title: 'Pre-Purchase Property Inspection',
        description:
          'Complete inspection of houses, villas, apartments and commercial properties before purchase.',
      },
      {
        title: 'Renovation Assessment',
        description: 'Identifying required repairs, replacements and renovation work.',
      },
      {
        title: 'Renovation Cost Estimation',
        description: 'Estimated expenses for necessary renovation and repairs.',
      },
      {
        title: 'Property Condition Report',
        description: 'Identifying structural issues, seepage, leakage and other defects.',
      },
      {
        title: 'Property Market Valuation',
        description: 'Estimated current market value of the property.',
      },
    ],
    benefits: [
      {
        title: 'Negotiate with evidence',
        description: 'A documented report is easier to discuss than a verbal concern.',
      },
      {
        title: 'Budget before you commit',
        description: 'Know the likely repair costs before money changes hands.',
      },
      {
        title: 'One team for the follow-up',
        description: 'Findings can flow straight into renovation or property management.',
      },
    ],
    process: [
      { title: 'Share the property', description: 'Location, property type and your concerns.' },
      { title: 'Arrange access', description: 'We agree a visit time with you or the seller.' },
      { title: 'On-site inspection', description: 'A structured walkthrough with photographs.' },
      {
        title: 'Report and estimate',
        description: 'Condition report, cost estimate and valuation as requested.',
      },
    ],
    faqs: [
      {
        question: 'Which property types do you inspect?',
        answer: 'Houses, villas, apartments and commercial properties.',
      },
      {
        question: 'Can you inspect a property if I am not in Karachi?',
        answer:
          'Yes. Once access is arranged we carry out the visit and share the report with you remotely.',
      },
      {
        question: 'Do you check for seepage and leakage?',
        answer:
          'Yes. The property condition report identifies seepage, leakage, structural issues and other defects we find during the inspection.',
        link: { href: '/services/renovation', label: 'Plan the repairs with our renovation team' },
      },
      quoteFaq,
    ],
    inquirySubject: 'a property inspection or assessment',
    cta: 'Book an inspection',
    metaTitle: 'Property Inspection in Karachi',
    metaDescription:
      'Pre-purchase property inspection, condition reports, renovation cost estimates and market valuation. Offices in Bahria Town and DHA Karachi.',
  },
  {
    id: '02',
    slug: 'renovation',
    signature: 'renovation',
    navLabel: 'Renovation & Interiors',
    title: 'Renovation, Remodeling & Interior Solutions',
    heading: 'Home renovation & interior design in Karachi',
    headline: 'Reimagine. Redesign. Rebuild.',
    summary: 'Residential and commercial renovation, interior design, remodeling and furnishing.',
    intro:
      'Whether it is a home, an office or a commercial space, we plan the layout, finishes and furnishing together, then deliver the work through one coordinated team.',
    problems: [
      {
        title: 'Too many contractors',
        description:
          'Separate teams for civil work, electrical, carpentry and finishing make timelines and accountability hard to manage.',
      },
      {
        title: 'Spaces that do not work',
        description:
          'Awkward layouts, poor storage and weak lighting remain even after expensive cosmetic changes.',
      },
      {
        title: 'Unclear budgets',
        description: 'Without an agreed scope, costs grow as decisions are made on site.',
      },
    ],
    solutions: [
      {
        title: 'One coordinated team',
        description: 'Civil, technical and finishing trades are scheduled and supervised together.',
      },
      {
        title: 'Design before demolition',
        description: 'Space planning, materials and finishes are agreed before work starts.',
      },
      {
        title: 'A written scope and quote',
        description: 'You know what is included before the first wall is opened.',
      },
    ],
    inclusions: [
      {
        title: 'Residential & Commercial Renovation',
        description: 'Homes, villas, apartments, offices and commercial spaces.',
      },
      {
        title: 'Interior Design & Space Planning',
        description:
          'Layouts, materials, lighting and finishes planned around how the space is used.',
      },
      {
        title: 'Interior & Exterior Remodeling',
        description: 'Kitchens, bathrooms, flooring, facades and structural layout changes.',
      },
      {
        title: 'Finishing & Furnishing Solutions',
        description: 'Paint, ceilings, woodwork, fixtures and furniture to complete the space.',
      },
    ],
    benefits: [
      {
        title: 'One point of contact',
        description: 'Design, trades and finishing coordinated by the same team.',
      },
      {
        title: 'Decisions made early',
        description: 'Fewer surprises on site because scope and finishes are agreed first.',
      },
      {
        title: 'Inspection-led planning',
        description: 'Hidden defects can be assessed before the renovation is designed.',
      },
    ],
    process: [
      { title: 'Brief', description: 'Tell us about the space, how you use it and your budget.' },
      { title: 'Site visit', description: 'We measure, assess the condition and discuss options.' },
      {
        title: 'Design and quote',
        description: 'Layout, finishes and a written scope with pricing.',
      },
      { title: 'Delivery', description: 'Coordinated work on site with progress updates.' },
    ],
    faqs: [
      {
        question: 'Do you work on commercial spaces as well as homes?',
        answer: 'Yes. We take on residential and commercial renovation and remodeling.',
      },
      {
        question: 'Can you handle furnishing as well as construction work?',
        answer: 'Yes. Finishing and furnishing can be included in the same scope.',
      },
      {
        question: 'Do you renovate kitchens and bathrooms?',
        answer:
          'Yes. Kitchens, bathrooms, flooring, facades and structural layout changes are part of interior and exterior remodeling.',
        link: { href: '/projects?space=kitchen', label: 'See photographs of kitchen work' },
      },
      {
        question: 'Can the property be assessed before the renovation is planned?',
        answer:
          'Yes. Hidden defects can be assessed first, so repairs are part of the scope and quote.',
        link: { href: '/services/property-inspection', label: 'About property inspection' },
      },
      quoteFaq,
    ],
    inquirySubject: 'renovation, remodeling or interior work',
    cta: 'Discuss your renovation',
    metaTitle: 'Home Renovation & Interiors in Karachi',
    metaDescription:
      'Home and office renovation, interior design, kitchen and bathroom remodeling and furnishing. Offices in Bahria Town and DHA Karachi.',
  },
  {
    id: '03',
    slug: 'construction',
    signature: 'construction',
    navLabel: 'Construction & Development',
    title: 'Construction & Development',
    heading: 'Construction company in Karachi',
    headline: 'Built right from the ground up.',
    summary: 'Residential and commercial construction, grey structure, civil works and extensions.',
    intro:
      'From grey structure to a finished building, or an extension to an existing property, we plan and supervise construction with the same team that handles your finishing and upkeep.',
    problems: [
      {
        title: 'Supervision from a distance',
        description: 'Owners who cannot be on site struggle to track progress and quality.',
      },
      {
        title: 'Disconnected phases',
        description: 'Grey structure and finishing teams often work without a shared plan.',
      },
      {
        title: 'Scope that keeps changing',
        description: 'Unclear drawings and specifications lead to delays and extra cost.',
      },
    ],
    solutions: [
      {
        title: 'Site supervision',
        description: 'Work is supervised on site, with progress shared with you.',
      },
      {
        title: 'Planned phases',
        description: 'Structure, services and finishing scheduled as one programme.',
      },
      {
        title: 'Agreed specifications',
        description: 'Scope and materials are agreed in writing before work starts.',
      },
    ],
    inclusions: [
      {
        title: 'Residential & Commercial Construction',
        description: 'New homes, villas and commercial buildings.',
      },
      {
        title: 'Grey Structure Construction',
        description: 'Foundations, frame, masonry and roof slabs.',
      },
      {
        title: 'Civil & Structural Works',
        description: 'Civil and structural work for new and existing buildings.',
      },
      {
        title: 'Property Extensions & Development',
        description: 'Additional floors, rooms and development of existing property.',
      },
    ],
    benefits: [
      {
        title: 'Structure to finish',
        description: 'Construction, renovation and interiors from one partner.',
      },
      {
        title: 'Visible progress',
        description: 'Regular updates, whether you are in Karachi or abroad.',
      },
      {
        title: 'Clear commitments',
        description: 'Written scope and pricing before work begins.',
      },
    ],
    process: [
      { title: 'Brief and plot', description: 'Your plot or property, plans and requirements.' },
      { title: 'Scope and quote', description: 'Phases, specifications and pricing agreed.' },
      { title: 'Construction', description: 'Supervised work on site, phase by phase.' },
      { title: 'Handover', description: 'Completion walkthrough and next steps for finishing.' },
    ],
    faqs: [
      {
        question: 'Do you build grey structure only?',
        answer: 'Yes, grey structure can be taken on its own or followed by finishing work.',
      },
      {
        question: 'Can you extend an existing property?',
        answer: 'Yes. Extensions and additional development are part of this service.',
      },
      {
        question: 'Can I follow the work if I live abroad?',
        answer:
          'Yes. Work is supervised on site and progress is shared with you, whether you are in Karachi or abroad.',
        link: {
          href: '/services/property-management',
          label: 'Looking after the property once it is built',
        },
      },
      quoteFaq,
    ],
    inquirySubject: 'construction or development',
    cta: 'Discuss your project',
    metaTitle: 'Construction Company in Karachi',
    metaDescription:
      'Residential and commercial construction, grey structure, civil and structural works and property extensions. Offices in Bahria Town and DHA Karachi.',
  },
  {
    id: '04',
    slug: 'property-management',
    signature: 'management',
    navLabel: 'Property Management',
    title: 'Property Management',
    heading: 'Overseas property management in Karachi',
    headline: 'Miles away. Never out of touch.',
    summary: 'Overseas management, caretaking, maintenance, housekeeping and expense management.',
    intro:
      'For owners who live abroad or cannot spare the time, we look after the property: supervision, repairs, housekeeping and bills, with photographs and notes after visits.',
    problems: [
      {
        title: 'No one on the ground',
        description: 'Owners abroad depend on relatives or neighbours to check the property.',
      },
      {
        title: 'Small issues become big repairs',
        description: 'Leaks and electrical faults left unnoticed grow expensive.',
      },
      {
        title: 'Scattered expenses',
        description: 'Utility bills, maintenance charges and service payments are hard to track.',
      },
    ],
    solutions: [
      {
        title: 'Regular supervision',
        description: 'Scheduled visits with photographs and notes.',
      },
      {
        title: 'Repairs handled',
        description: 'Issues are diagnosed and fixed with your approval.',
      },
      {
        title: 'Expenses managed',
        description: 'Bills and service payments organized and reported.',
      },
    ],
    inclusions: [
      {
        title: 'Overseas Property Management',
        description: 'Your property looked after while you live abroad.',
      },
      {
        title: 'Property Caretaking & Supervision',
        description: 'Scheduled visits and supervision of the property.',
      },
      {
        title: 'Property Maintenance & Repairs',
        description: 'Electrical, plumbing, AC, paint and general repairs.',
      },
      { title: 'Housekeeping & Upkeep', description: 'Cleaning and day-to-day upkeep.' },
      {
        title: 'Property Expense & Service Management',
        description: 'Bills, service charges and payments organized for you.',
      },
    ],
    benefits: [
      { title: 'Peace of mind', description: 'Someone you trust looks after the property.' },
      { title: 'Value protected', description: 'Regular upkeep prevents costly decline.' },
      { title: 'One contact', description: 'Supervision, repairs and expenses in one place.' },
    ],
    process: [
      { title: 'Tell us about the property', description: 'Location, access and what you need.' },
      { title: 'Agree a plan', description: 'Visit frequency, services and reporting.' },
      { title: 'Ongoing care', description: 'Supervision, upkeep and repairs as agreed.' },
      { title: 'Regular updates', description: 'Photographs, notes and expense summaries.' },
    ],
    faqs: [
      {
        question: 'I live abroad. How will I know what is happening?',
        answer: 'We share photographs and updates after visits and before any repair work.',
      },
      {
        question: 'Do you need my approval before repairs?',
        answer: 'Yes. Repairs are quoted and approved by you before work begins.',
      },
      {
        question: 'Do you handle home maintenance and repairs?',
        answer:
          'Yes. Electrical, plumbing, AC, paint and general repairs are part of property maintenance.',
      },
      {
        question: 'Can overseas Pakistanis arrange this without visiting Karachi?',
        answer:
          'Tell us the location and how the property can be accessed. We agree visit frequency, services and reporting with you before care begins.',
        link: {
          href: '/services/property-inspection',
          label: 'Start with a condition report of the property',
        },
      },
      quoteFaq,
    ],
    inquirySubject: 'property management',
    cta: 'Manage my property',
    metaTitle: 'Overseas Property Management, Karachi',
    metaDescription:
      'Property management for overseas Pakistanis: caretaking, home maintenance and repairs, housekeeping and bills. Offices in Bahria Town and DHA Karachi.',
  },
  {
    id: '05',
    slug: 'facility-management',
    signature: 'facility',
    navLabel: 'Facility Management',
    title: 'Facility Management',
    heading: 'Facility management in Karachi',
    headline: 'Facilities that keep running.',
    summary: 'Manpower, housekeeping, building maintenance and site operations for organizations.',
    intro:
      'For offices, hospitals, schools, commercial buildings and industrial sites, we provide the people and maintenance that keep a facility clean, safe and working.',
    problems: [
      {
        title: 'Too many vendors',
        description: 'Cleaning, electrical, plumbing and HVAC handled by separate suppliers.',
      },
      {
        title: 'Reactive maintenance',
        description: 'Faults are fixed only after they disrupt operations.',
      },
      {
        title: 'Staffing gaps',
        description: 'Finding reliable technical and support staff takes time.',
      },
    ],
    solutions: [
      {
        title: 'One service partner',
        description: 'Manpower, housekeeping and maintenance under one agreement.',
      },
      {
        title: 'Planned upkeep',
        description: 'Routine maintenance scheduled to reduce breakdowns.',
      },
      {
        title: 'On-site supervision',
        description: 'Operations supervised and reported to your team.',
      },
    ],
    inclusions: [
      {
        title: 'Technical & Non-Technical Manpower Supply',
        description: 'Technicians and support staff for your facility.',
      },
      {
        title: 'Housekeeping & Janitorial Services',
        description: 'Cleaning and hygiene for shared and working areas.',
      },
      {
        title: 'Civil Works & Building Maintenance',
        description: 'Repairs and upkeep of the building fabric.',
      },
      {
        title: 'Electrical, Plumbing & HVAC Maintenance',
        description: 'Building services kept in working order.',
      },
      {
        title: 'Commercial & Institutional Maintenance',
        description: 'Maintenance programmes for organizations.',
      },
      { title: 'Renovation & Repair Works', description: 'Upgrades and repairs to facilities.' },
      {
        title: 'Site Operations & Supervision',
        description: 'Day-to-day site operations managed and supervised.',
      },
    ],
    industries: [
      'Corporate Offices',
      'Hospitals & Healthcare Facilities',
      'Commercial Buildings',
      'Educational Institutions',
      'Industrial Facilities',
    ],
    benefits: [
      { title: 'Fewer vendors', description: 'One partner accountable for the facility.' },
      { title: 'Less downtime', description: 'Planned maintenance instead of emergencies.' },
      { title: 'Flexible staffing', description: 'Manpower matched to your requirements.' },
    ],
    process: [
      { title: 'Site assessment', description: 'We review the facility and your requirements.' },
      { title: 'Service proposal', description: 'Scope, staffing and maintenance schedule.' },
      { title: 'Mobilization', description: 'Staff and services deployed on site.' },
      { title: 'Ongoing reporting', description: 'Supervision and regular updates to your team.' },
    ],
    faqs: [
      {
        question: 'Which facilities do you serve?',
        answer:
          'Corporate offices, hospitals and healthcare facilities, commercial buildings, educational institutions and industrial facilities.',
      },
      {
        question: 'Can we take only manpower or only maintenance?',
        answer: 'Yes. Services can be taken individually or combined.',
      },
      quoteFaq,
    ],
    inquirySubject: 'facility management',
    cta: 'Request a proposal',
    metaTitle: 'Facility Management in Karachi',
    metaDescription:
      'Facility management in Karachi: manpower supply, housekeeping, building, electrical, plumbing and HVAC maintenance and site operations.',
  },
];

export function getService(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}

/** Real Estate is listed beside the services but has its own page at `/real-estate`. */
export const realEstate = {
  id: '06',
  href: '/real-estate',
  navLabel: 'Real Estate',
  summary: 'Property buying and selling and property investment consultancy.',
} as const;
