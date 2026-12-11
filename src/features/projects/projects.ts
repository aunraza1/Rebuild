/**
 * Project portfolio.
 *
 * Every entry below is a SAMPLE (`sample: true`) added at the owner's request so the portfolio
 * pages have representative content. Samples show a visible "Sample project" badge, are not
 * indexed by search engines and must not be described as completed client work. Replace each with
 * a real, client-approved project (and set `sample: false`) or delete it.
 */
import { filmStills, type FilmStill } from '@/config/film-stills';
import { photos } from '@/config/photos';

export type ProjectImage = { src: string; alt: string };
export type ProjectStep = { title: string; description: string };

export type Project = {
  slug: string;
  sample: boolean;
  title: string;
  service: string;
  serviceHref: string;
  location: string;
  propertyType: string;
  summary: string;
  overview: string;
  scope: readonly string[];
  approach: readonly ProjectStep[];
  cover: FilmStill;
  images: readonly ProjectImage[];
};

const img = (photo: { src: string; alt: string }): ProjectImage => ({
  src: photo.src,
  alt: photo.alt,
});

export const projects: readonly Project[] = [
  {
    slug: 'sample-villa-renovation',
    sample: true,
    title: 'Villa interior renovation',
    service: 'Renovation & Interiors',
    serviceHref: '/services/renovation',
    location: 'Bahria Town Karachi',
    propertyType: 'Two-storey villa',
    summary: 'Opening up the ground floor into one light-filled living, dining and kitchen space.',
    overview:
      'A typical renovation of this kind joins separate ground-floor rooms into an open-plan space, replaces flooring and lighting, and finishes with a new kitchen and furnishing.',
    scope: [
      'Interior design and space planning',
      'Wall removal and structural checks',
      'Flooring, false ceilings and lighting',
      'Kitchen remodeling',
      'Paint, woodwork and finishing',
      'Furnishing and styling',
    ],
    approach: [
      { title: 'Design', description: 'Layout, materials and lighting agreed before demolition.' },
      { title: 'Build', description: 'Civil, electrical and finishing trades scheduled together.' },
      { title: 'Furnish', description: 'Furniture and styling to complete the space.' },
    ],
    cover: filmStills.interiorDay,
    images: [
      img(filmStills.interiorDay),
      img(photos.modernKitchen),
      img(photos.livingRoom),
      img(filmStills.interiorEvening),
    ],
  },
  {
    slug: 'sample-pre-purchase-inspection',
    sample: true,
    title: 'Pre-purchase villa inspection',
    service: 'Inspection & Assessment',
    serviceHref: '/services/property-inspection',
    location: 'Bahria Town Karachi',
    propertyType: 'Villa',
    summary: 'Condition report, repair estimate and valuation before the buyer committed.',
    overview:
      'Before purchase, the property is inspected room by room. Seepage, cracks, electrical and plumbing points are documented, repairs are estimated and a market valuation supports the negotiation.',
    scope: [
      'Pre-purchase property inspection',
      'Property condition report with photographs',
      'Renovation assessment',
      'Renovation cost estimation',
      'Property market valuation',
    ],
    approach: [
      { title: 'Inspect', description: 'A structured walkthrough of every room and system.' },
      { title: 'Document', description: 'Findings photographed and prioritized.' },
      { title: 'Advise', description: 'Costs and value shared to inform the decision.' },
    ],
    cover: filmStills.inspection,
    images: [img(filmStills.inspection), img(photos.wallCrack), img(filmStills.exteriorDay)],
  },
  {
    slug: 'sample-grey-structure-villa',
    sample: true,
    title: 'Grey structure to finished villa',
    service: 'Construction & Development',
    serviceHref: '/services/construction',
    location: 'Bahria Town Karachi',
    propertyType: 'New two-storey villa',
    summary: 'A new home built in planned phases, from grey structure to finishing.',
    overview:
      'Construction of a new villa is planned as one programme: foundations and grey structure, services, then finishing — supervised on site with progress shared with the owner.',
    scope: [
      'Grey structure construction',
      'Civil and structural works',
      'Electrical and plumbing services',
      'Finishing and facade',
      'Site supervision and progress updates',
    ],
    approach: [
      { title: 'Plan', description: 'Drawings, phases and specifications agreed.' },
      { title: 'Build', description: 'Supervised construction, phase by phase.' },
      { title: 'Hand over', description: 'Completion walkthrough and finishing.' },
    ],
    cover: filmStills.construction,
    images: [
      img(filmStills.construction),
      img(filmStills.exteriorDay),
      img(filmStills.exteriorGolden),
    ],
  },
  {
    slug: 'sample-overseas-property-care',
    sample: true,
    title: 'Overseas owner property care',
    service: 'Property Management',
    serviceHref: '/services/property-management',
    location: 'Bahria Town Karachi',
    propertyType: 'Family home',
    summary: 'Regular supervision, upkeep and repairs for an owner living abroad.',
    overview:
      'For owners abroad, the property is visited on a schedule, kept clean and maintained, with repairs approved remotely and expenses organized and reported.',
    scope: [
      'Overseas property management',
      'Property caretaking and supervision',
      'Maintenance and repairs',
      'Housekeeping and upkeep',
      'Expense and service management',
    ],
    approach: [
      { title: 'Agree', description: 'Visit frequency, services and reporting.' },
      { title: 'Care', description: 'Supervision, cleaning and upkeep.' },
      { title: 'Report', description: 'Photographs, updates and expense summaries.' },
    ],
    cover: filmStills.exteriorGolden,
    images: [img(filmStills.exteriorGolden), img(photos.acTechnician), img(photos.plumber)],
  },
  {
    slug: 'sample-office-facility-management',
    sample: true,
    title: 'Corporate office facility management',
    service: 'Facility Management',
    serviceHref: '/services/facility-management',
    location: 'Karachi',
    propertyType: 'Corporate office',
    summary: 'Manpower, housekeeping and building maintenance under one agreement.',
    overview:
      'An office facility is kept running with housekeeping staff, planned electrical, plumbing and HVAC maintenance, and supervised day-to-day site operations.',
    scope: [
      'Technical and non-technical manpower supply',
      'Housekeeping and janitorial services',
      'Electrical, plumbing and HVAC maintenance',
      'Civil works and building maintenance',
      'Site operations and supervision',
    ],
    approach: [
      { title: 'Assess', description: 'Site review and service requirements.' },
      { title: 'Mobilize', description: 'Staff and maintenance schedules deployed.' },
      { title: 'Supervise', description: 'Ongoing supervision and reporting.' },
    ],
    cover: filmStills.interiorEvening,
    images: [img(filmStills.interiorEvening), img(photos.acTechnician), img(photos.plumber)],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
