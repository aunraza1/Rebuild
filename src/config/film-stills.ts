/**
 * Stills taken from the illustrative AI-generated villa film (Google Flow), used as cinematic
 * page backdrops. They depict a concept, not a Rebuild project or a listing.
 */
export type FilmStill = { src: string; alt: string };

const still = (name: string, alt: string): FilmStill => ({
  src: `/images/film/${name}.webp`,
  alt,
});

export const filmStills = {
  exteriorDay: still('exterior-day', 'Modern two-storey villa with palm trees in daylight'),
  exteriorGolden: still('exterior-golden', 'Modern villa with warm lights on at golden hour'),
  inspection: still('inspection', 'Close view along a villa facade, windows and wooden screens'),
  construction: still('construction', 'Villa components assembling into a finished house'),
  interiorDay: still('interior-day', 'Double-height living room and kitchen in daylight'),
  interiorEvening: still('interior-evening', 'Living room and kitchen with warm evening lighting'),
  aerialNight: still('aerial-night', 'Aerial view of a residential community at night'),
} as const satisfies Record<string, FilmStill>;

/** Backdrop per service slug (and the real estate page). */
export const serviceStills: Record<string, FilmStill> = {
  renovation: filmStills.interiorDay,
  'property-inspection': filmStills.inspection,
  construction: filmStills.construction,
  'property-management': filmStills.exteriorGolden,
  'facility-management': filmStills.interiorEvening,
  'real-estate': filmStills.aerialNight,
};
