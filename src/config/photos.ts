/**
 * Local photography used across the site. All images are from Unsplash under the Unsplash
 * License (free commercial use). They illustrate the type of work and are not Rebuild projects.
 */
export type Photo = {
  src: string;
  width: number;
  height: number;
  alt: string;
  credit: string;
  /** Unsplash photo page, kept for license verification. */
  source?: string;
};

export const photos = {
  villaDusk: {
    src: '/images/villa-dusk.jpg',
    width: 1800,
    height: 1400,
    alt: 'Modern two-storey villa with warm interior lighting at dusk',
    credit: 'Arthur Baudry',
  },
  villaFacade: {
    src: '/images/villa-two-storey.jpg',
    width: 1800,
    height: 1800,
    alt: 'Contemporary two-storey house facade with balconies and a slatted gate',
    credit: 'Naksha Banwao',
  },
  wallCrack: {
    src: '/images/wall-crack.jpg',
    width: 1117,
    height: 1500,
    alt: 'Close-up of a crack running through a plastered wall',
    credit: 'Zoshua Colah',
  },
  movingCouple: {
    src: '/images/moving-couple.jpg',
    width: 1800,
    height: 1012,
    alt: 'Couple unpacking moving boxes in a new home',
    credit: 'Vitaly Gariev',
  },
  movingBoxes: {
    src: '/images/moving-boxes.jpg',
    width: 1800,
    height: 1192,
    alt: 'Packed moving boxes stacked in a room',
    credit: 'Dina Badamshina',
  },
  livingRoom: {
    src: '/images/living-room.jpg',
    width: 1800,
    height: 2250,
    alt: 'Furnished, well-kept living room with natural light',
    credit: 'Puscas Adryan',
  },
  acTechnician: {
    src: '/images/ac-technician.jpg',
    width: 1800,
    height: 1199,
    alt: 'Technician servicing an air-conditioning unit',
    credit: 'Joel Muniz',
  },
  plumber: {
    src: '/images/plumber.jpg',
    width: 1800,
    height: 1199,
    alt: 'Plumber working on pipe fittings',
    credit: 'bhagya laxmi',
  },
  modernKitchen: {
    src: '/images/modern-kitchen.jpg',
    width: 1800,
    height: 2611,
    alt: 'Renovated modern kitchen with clean cabinetry',
    credit: 'Caroline Badran',
  },
  heroHouseDusk: {
    src: '/images/stock/hero-house-dusk.jpg',
    width: 2400,
    height: 1600,
    alt: 'Contemporary house with tall glass windows lit warmly at dusk, behind a landscaped lawn',
    credit: 'Michael Brown',
    source: 'https://unsplash.com/photos/cUoXTLVFQ9M',
  },
  modernVillaPool: {
    src: '/images/stock/modern-villa-pool.jpg',
    width: 2400,
    height: 1600,
    alt: 'White single-storey modern villa with floor-to-ceiling glass, a pool and a green lawn',
    credit: 'Salvo Media LLC',
    source: 'https://unsplash.com/photos/ylzGfY-xzBY',
  },
  renovationLivingKitchen: {
    src: '/images/stock/renovation-living-kitchen.jpg',
    width: 2400,
    height: 1600,
    alt: 'Renovated open-plan living room and kitchen with natural wood panelling and a white sofa',
    credit: 'Clay Banks',
    source: 'https://unsplash.com/photos/Hnec2oEbbxk',
  },
  constructionSiteWorkers: {
    src: '/images/stock/construction-site-workers.jpg',
    width: 2400,
    height: 1600,
    alt: 'Construction workers in hard hats and safety vests tying steel reinforcement on a building site',
    credit: 'Wasif Ali',
    source: 'https://unsplash.com/photos/fBtNXtM4o3k',
  },
  inspectionPlansReview: {
    src: '/images/stock/inspection-plans-review.jpg',
    width: 2097,
    height: 2796,
    alt: 'Professional reviewing building plans inside a room under renovation',
    credit: 'GN Group',
    source: 'https://unsplash.com/photos/9gCRnfwSkwo',
  },
  managementFamilyHouse: {
    src: '/images/stock/management-family-house.jpg',
    width: 2400,
    height: 1600,
    alt: 'Well-kept family house with a tidy lawn and front path on a sunny day',
    credit: 'Ronnie George',
    source: 'https://unsplash.com/photos/9gGvNWBeOq4',
  },
  facilityOfficeElectrician: {
    src: '/images/stock/facility-office-electrician.jpg',
    width: 2400,
    height: 3000,
    alt: 'Electrician on a ladder maintaining ceiling lights in an office',
    credit: 'Ewan Buck',
    source: 'https://unsplash.com/photos/diJTXJHGQKg',
  },
  realEstateAerialCommunity: {
    src: '/images/stock/real-estate-aerial-community.jpg',
    width: 2400,
    height: 3595,
    alt: 'Aerial view of a planned residential community with houses arranged around curving streets',
    credit: 'Chris Weiher',
    source: 'https://unsplash.com/photos/frgZY-t1Q7Y',
  },
  inspectMeasuringWall: {
    src: '/images/stock/insp-measuring-wall.jpg',
    width: 1800,
    height: 1202,
    alt: 'Three site engineers in hard hats and hi-vis vests measuring a concrete block wall',
    credit: 'Glenov Brankovic',
    source: 'https://unsplash.com/photos/ZYUcxbMeaIY',
  },
  inspectTeamPointing: {
    src: '/images/stock/insp-team-pointing.jpg',
    width: 1800,
    height: 1350,
    alt: 'Inspection team in hard hats walking a building site and pointing out areas to check',
    credit: 'Mark Potterton',
    source: 'https://unsplash.com/photos/sNVkn3507Oo',
  },
  inspectRebar: {
    src: '/images/stock/insp-rebar.jpg',
    width: 1800,
    height: 1196,
    alt: 'Engineer walking across slab reinforcement on a building site, checking the steel',
    credit: 'Toni Reed',
    source: 'https://unsplash.com/photos/dSjrv4w1g1Q',
  },
  inspectDoorCheck: {
    src: '/images/stock/insp-door-check.jpg',
    width: 1800,
    height: 982,
    alt: 'Inspector in a hard hat checking a fitting beside a door',
    credit: 'Citadel Life Safety',
    source: 'https://unsplash.com/photos/K4dBR3TiH4U',
  },
  inspectEngineersPlans: {
    src: '/images/stock/insp-engineers-plans.jpg',
    width: 1800,
    height: 1013,
    alt: 'Two engineers in hard hats reviewing drawings on a building site',
    credit: 'Daplamba Investments Ltd',
    source: 'https://unsplash.com/photos/IVaGoAwbKSs',
  },
} satisfies Record<string, Photo>;

/** Photograph for each service, keyed by service slug (plus the real estate page). */
export const servicePhotos: Record<string, Photo> = {
  renovation: photos.renovationLivingKitchen,
  'property-inspection': photos.inspectMeasuringWall,
  construction: photos.constructionSiteWorkers,
  'property-management': photos.managementFamilyHouse,
  'facility-management': photos.facilityOfficeElectrician,
  'real-estate': photos.realEstateAerialCommunity,
};

/** Optional photograph for a "what usually goes wrong" item, keyed by the problem title. */
export const problemPhotos: Record<string, Photo> = {
  'Hidden seepage and leakage': photos.plumber,
  'Structural issues that are hard to judge': photos.wallCrack,
  'Unknown repair costs': photos.inspectionPlansReview,
};
