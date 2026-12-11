/**
 * Property listings.
 *
 * Every entry below is a SAMPLE (`sample: true`) added at the owner's request so the listing pages
 * have representative content. Samples show a visible "Sample listing" badge, carry no price
 * ("Price on request"), are not indexed by search engines and are not available properties.
 * Replace each with a verified listing (and set `sample: false`) or delete it.
 */
import { filmStills } from '@/config/film-stills';
import { photos } from '@/config/photos';

export type PropertyPurpose = 'sale' | 'investment';
export type PropertyType = 'house' | 'apartment' | 'plot' | 'commercial';
export type PropertyImage = { src: string; alt: string };

export type Property = {
  slug: string;
  sample: boolean;
  title: string;
  purpose: PropertyPurpose;
  type: PropertyType;
  location: string;
  priceLabel: string;
  bedrooms?: number;
  bathrooms?: number;
  areaLabel: string;
  summary: string;
  description: string;
  features: readonly string[];
  images: readonly PropertyImage[];
};

export const purposeLabels: Record<PropertyPurpose, string> = {
  sale: 'For sale',
  investment: 'Investment',
};
export const typeLabels: Record<PropertyType, string> = {
  house: 'House / villa',
  apartment: 'Apartment',
  plot: 'Plot',
  commercial: 'Commercial',
};

const PRICE_ON_REQUEST = 'Price on request';
const img = (photo: { src: string; alt: string }): PropertyImage => ({
  src: photo.src,
  alt: photo.alt,
});

export const properties: readonly Property[] = [
  {
    slug: 'sample-modern-villa',
    sample: true,
    title: 'Modern two-storey villa',
    purpose: 'sale',
    type: 'house',
    location: 'Bahria Town Karachi',
    priceLabel: PRICE_ON_REQUEST,
    bedrooms: 5,
    bathrooms: 6,
    areaLabel: '500 sq yd',
    summary: 'Contemporary villa with double-height living, terrace and landscaped front lawn.',
    description:
      'A contemporary two-storey villa with a double-height living area, open kitchen, roof terrace and landscaped front lawn. A pre-purchase inspection and valuation can be arranged before you commit.',
    features: [
      'Double-height living room',
      'Open kitchen with island',
      'Roof terrace',
      'Car porch and front lawn',
      'Pre-purchase inspection available',
    ],
    images: [
      img(filmStills.exteriorGolden),
      img(filmStills.interiorDay),
      img(filmStills.interiorEvening),
    ],
  },
  {
    slug: 'sample-family-home',
    sample: true,
    title: 'Family home near amenities',
    purpose: 'sale',
    type: 'house',
    location: 'Bahria Town Karachi',
    priceLabel: PRICE_ON_REQUEST,
    bedrooms: 4,
    bathrooms: 5,
    areaLabel: '250 sq yd',
    summary: 'A practical family home with balconies, a modern kitchen and a gated front.',
    description:
      'A practical family home with balconies, a modern kitchen and a gated car porch. Renovation assessment and cost estimation can be included if you plan to upgrade.',
    features: ['Balconies on both floors', 'Modern kitchen', 'Gated car porch', 'Servant quarter'],
    images: [img(photos.villaFacade), img(photos.livingRoom), img(photos.modernKitchen)],
  },
  {
    slug: 'sample-two-bed-apartment',
    sample: true,
    title: 'Two-bedroom apartment',
    purpose: 'sale',
    type: 'apartment',
    location: 'Bahria Town Karachi',
    priceLabel: PRICE_ON_REQUEST,
    bedrooms: 2,
    bathrooms: 2,
    areaLabel: '950 sq ft',
    summary: 'A bright apartment with an open lounge and kitchen, ready to furnish.',
    description:
      'A bright two-bedroom apartment with an open lounge and kitchen. Interior design and furnishing can be arranged through our renovation team.',
    features: ['Open lounge and kitchen', 'Two bathrooms', 'Lift access', 'Ready to furnish'],
    images: [img(photos.livingRoom), img(photos.modernKitchen)],
  },
  {
    slug: 'sample-residential-plot',
    sample: true,
    title: 'Residential plot',
    purpose: 'investment',
    type: 'plot',
    location: 'Bahria Town Karachi',
    priceLabel: PRICE_ON_REQUEST,
    areaLabel: '250 sq yd',
    summary: 'A residential plot for building your own home or holding as an investment.',
    description:
      'A residential plot suited to building a family home or holding as an investment. Our construction team can plan and build when you are ready.',
    features: ['Residential zoning', 'Build-ready', 'Construction support available'],
    images: [img(filmStills.aerialNight), img(filmStills.construction)],
  },
  {
    slug: 'sample-commercial-unit',
    sample: true,
    title: 'Commercial unit',
    purpose: 'investment',
    type: 'commercial',
    location: 'Bahria Town Karachi',
    priceLabel: PRICE_ON_REQUEST,
    areaLabel: '600 sq ft',
    summary: 'A commercial unit for a business or rental income, with fit-out support.',
    description:
      'A commercial unit suitable for a shop or office. Investment consultancy, fit-out and facility management are available from the same team.',
    features: ['Ground-floor frontage', 'Suitable for shop or office', 'Fit-out support available'],
    images: [img(filmStills.exteriorDay), img(filmStills.interiorEvening)],
  },
];

export function getProperty(slug: string): Property | undefined {
  return properties.find((property) => property.slug === slug);
}

export function filterProperties(filters: {
  purpose?: string;
  type?: string;
}): readonly Property[] {
  return properties.filter(
    (property) =>
      (!filters.purpose || property.purpose === filters.purpose) &&
      (!filters.type || property.type === filters.type),
  );
}
