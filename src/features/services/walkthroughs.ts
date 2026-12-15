import { photos, type Photo } from '@/config/photos';

/**
 * Photo walkthroughs shown on service pages: a sticky photo stage with a scan overlay and the
 * steps of a typical job beside it. Findings are illustrative examples, not client records.
 */
export type WalkthroughStep = {
  id: string;
  title: string;
  check: string;
  sample: string;
  photo: Photo;
  /** Focus point on the photo, in percent, where the reticle settles. */
  pin: { x: number; y: number; label: string };
};

export type Walkthrough = {
  eyebrow: string;
  /** Heading split around an emphasised word. */
  title: [string, string, string];
  intro: string;
  hud: string;
  sampleLabel: string;
  steps: readonly WalkthroughStep[];
};

const INSPECTION: Walkthrough = {
  eyebrow: 'On site',
  title: ['How our team ', 'inspects', ' a property.'],
  intro: 'Scroll through a typical visit, from the first walk-through to the written report.',
  hud: 'Inspection in progress',
  sampleLabel: 'Sample finding (illustrative)',
  steps: [
    {
      id: 'walk',
      title: 'Site walk & brief',
      check:
        'We walk the whole property with you, agree the scope and note visible concerns first.',
      sample: 'Owner flagged a ceiling stain upstairs; added to the priority list.',
      photo: photos.inspectTeamPointing,
      pin: { x: 58, y: 52, label: 'Scope agreed' },
    },
    {
      id: 'walls',
      title: 'Walls & cracks',
      check: 'Crack width, direction and location around openings, joints and block walls.',
      sample: 'Diagonal hairline crack above a window — monitor and re-plaster.',
      photo: photos.inspectMeasuringWall,
      pin: { x: 46, y: 44, label: 'Measuring' },
    },
    {
      id: 'structure',
      title: 'Structure & slab',
      check: 'Reinforcement, cover, slab levels and workmanship on under-construction homes.',
      sample: 'Spacer blocks missing in one bay; corrected before the pour.',
      photo: photos.inspectRebar,
      pin: { x: 45, y: 56, label: 'Steel check' },
    },
    {
      id: 'seepage',
      title: 'Seepage & dampness',
      check: 'Damp patches, efflorescence, peeling paint, roof drains and wet-area walls.',
      sample: 'Damp patch behind a bathroom wall, consistent with a concealed pipe leak.',
      photo: photos.wallCrack,
      pin: { x: 50, y: 48, label: 'Moisture' },
    },
    {
      id: 'services',
      title: 'Electrical, doors & fittings',
      check: 'Distribution board, earthing, sockets, door alignment, locks and window seals.',
      sample: 'Unlabelled breakers and a main door rubbing its frame.',
      photo: photos.inspectDoorCheck,
      pin: { x: 64, y: 30, label: 'Fitting check' },
    },
    {
      id: 'report',
      title: 'Clear written report',
      check: 'Photos, findings ranked by urgency and recommended next steps, shared with you.',
      sample: '3 urgent, 6 routine, 4 cosmetic items — with suggested fixes.',
      photo: photos.inspectEngineersPlans,
      pin: { x: 80, y: 34, label: 'Report' },
    },
  ],
};

const RENOVATION: Walkthrough = {
  eyebrow: 'On site',
  title: ['How a ', 'renovation', ' comes together.'],
  intro: 'Scroll through a typical project, from choosing finishes to the final handover.',
  hud: 'Renovation in progress',
  sampleLabel: 'Example (illustrative)',
  steps: [
    {
      id: 'design',
      title: 'Design & materials',
      check: 'Layout, finishes, colours and fixtures chosen and agreed before any demolition.',
      sample: 'Warm white walls, oak-tone joinery and matt porcelain floor tiles selected.',
      photo: photos.renoSwatches,
      pin: { x: 42, y: 40, label: 'Finishes agreed' },
    },
    {
      id: 'strip',
      title: 'Strip-out & protection',
      check:
        'Old finishes removed, structure propped where needed and the rest of the home protected.',
      sample: 'Partition removed with temporary props until the new beam is in.',
      photo: photos.renoStripOut,
      pin: { x: 50, y: 55, label: 'Propped safely' },
    },
    {
      id: 'walls',
      title: 'Walls & plaster',
      check: 'Cracks repaired, surfaces levelled and plastered ready for paint.',
      sample: 'Uneven lounge wall skimmed flat before the feature paint.',
      photo: photos.renoPlaster,
      pin: { x: 40, y: 42, label: 'Levelling' },
    },
    {
      id: 'floors',
      title: 'Tiling & flooring',
      check: 'Levels checked, tiles set out from the centre and cut cleanly at the edges.',
      sample: 'Bathroom floor laid to fall towards the drain.',
      photo: photos.renoTile,
      pin: { x: 56, y: 62, label: 'Clean cuts' },
    },
    {
      id: 'joinery',
      title: 'Carpentry & fit-out',
      check: 'Kitchen cabinets, wardrobes, doors and trims made and fitted to measure.',
      sample: 'Full-height wardrobe built into the bedroom alcove.',
      photo: photos.renoCarpentry,
      pin: { x: 58, y: 40, label: 'Made to measure' },
    },
    {
      id: 'handover',
      title: 'Finish & handover',
      check: 'Final paint, fixtures and a snag walk-through together before handover.',
      sample: 'Two snag items fixed the same week; space handed over clean.',
      photo: photos.renoKitchen,
      pin: { x: 50, y: 52, label: 'Handover' },
    },
  ],
};

const CONSTRUCTION: Walkthrough = {
  eyebrow: 'On site',
  title: ['How we ', 'build', ', phase by phase.'],
  intro: 'Scroll through the main stages of a build, from drawings to a finished home.',
  hud: 'Construction in progress',
  sampleLabel: 'Site note (illustrative)',
  steps: [
    {
      id: 'plans',
      title: 'Drawings & approvals',
      check:
        'Plans, structure and specifications agreed and approvals in place before work starts.',
      sample: 'Column layout revised to suit the parking bay before excavation.',
      photo: photos.inspectEngineersPlans,
      pin: { x: 80, y: 34, label: 'Plans signed off' },
    },
    {
      id: 'foundation',
      title: 'Excavation & foundations',
      check: 'Setting out, excavation depth and foundation concrete checked against the drawings.',
      sample: 'Footing depth confirmed on site before the pour.',
      photo: photos.buildExcavation,
      pin: { x: 45, y: 55, label: 'Depth check' },
    },
    {
      id: 'slab',
      title: 'Steel & concrete',
      check: 'Reinforcement, cover and shuttering inspected before each slab or column pour.',
      sample: 'Roof slab poured in one continuous session and cured for the full period.',
      photo: photos.buildConcretePour,
      pin: { x: 40, y: 62, label: 'Pour supervised' },
    },
    {
      id: 'masonry',
      title: 'Block & brick work',
      check: 'Walls built true and plumb, with lintels and openings in the right places.',
      sample: 'Window openings checked against the frame sizes before lintels went in.',
      photo: photos.buildMasonry,
      pin: { x: 55, y: 45, label: 'Plumb & level' },
    },
    {
      id: 'grey',
      title: 'Grey structure complete',
      check: 'Frame, roof and walls finished and inspected before services and finishing.',
      sample: 'Grey structure handed over with a photo record of every floor.',
      photo: photos.buildGreyStructure,
      pin: { x: 48, y: 40, label: 'Structure done' },
    },
    {
      id: 'finish',
      title: 'Finishing & handover',
      check: 'Plaster, services, finishes and a final walk-through before you move in.',
      sample: 'Final snag list closed before keys were handed over.',
      photo: photos.modernVillaPool,
      pin: { x: 50, y: 48, label: 'Ready' },
    },
  ],
};

const MANAGEMENT: Walkthrough = {
  eyebrow: 'While you are away',
  title: ['How we ', 'look after', ' your property.'],
  intro: 'Scroll through what managing a property with us looks like, month to month.',
  hud: 'Property under care',
  sampleLabel: 'Example update (illustrative)',
  steps: [
    {
      id: 'handover',
      title: 'Keys & handover',
      check: 'We take the keys, record the property’s condition and agree what you need.',
      sample: 'Condition photos of every room shared on day one.',
      photo: photos.pmKeysDoor,
      pin: { x: 42, y: 42, label: 'Keys received' },
    },
    {
      id: 'visits',
      title: 'Regular visits',
      check: 'Scheduled checks of the exterior, garden, roof, tanks and every room.',
      sample: 'Monthly visit: garden trimmed, tanks cleaned, no new issues.',
      photo: photos.pmHouseVisit,
      pin: { x: 50, y: 55, label: 'Visit logged' },
    },
    {
      id: 'repairs',
      title: 'Repairs handled',
      check: 'AC, plumbing, electrical and civil repairs arranged and supervised for you.',
      sample: 'AC gas top-up and service before summer.',
      photo: photos.acTechnician,
      pin: { x: 55, y: 40, label: 'Repair done' },
    },
    {
      id: 'upkeep',
      title: 'Upkeep & prevention',
      check: 'Small leaks and wear fixed early so they do not turn into big bills.',
      sample: 'Dripping mixer replaced before it damaged the vanity.',
      photo: photos.plumber,
      pin: { x: 45, y: 45, label: 'Fixed early' },
    },
    {
      id: 'expenses',
      title: 'Bills & expenses',
      check: 'Utility bills, dues and repair costs paid and recorded in one place.',
      sample: 'Quarterly statement: bills, maintenance dues and two repairs.',
      photo: photos.pmKeysCalculator,
      pin: { x: 60, y: 60, label: 'Recorded' },
    },
    {
      id: 'updates',
      title: 'Updates wherever you are',
      check: 'Photos, notes and expense summaries sent to you after each visit.',
      sample: 'Video walk-through shared with the owner abroad.',
      photo: photos.pmVideoUpdate,
      pin: { x: 32, y: 42, label: 'Update sent' },
    },
  ],
};

const FACILITY: Walkthrough = {
  eyebrow: 'In your building',
  title: ['How we ', 'run', ' your facility.'],
  intro: 'Scroll through how a facility contract works, from the first survey to daily upkeep.',
  hud: 'Facility check in progress',
  sampleLabel: 'Example (illustrative)',
  steps: [
    {
      id: 'survey',
      title: 'Site survey',
      check: 'We walk the facility, list every system and agree service levels with you.',
      sample: 'Asset list of every AC unit, distribution board and pump room prepared.',
      photo: photos.fmOffice,
      pin: { x: 50, y: 50, label: 'Surveyed' },
    },
    {
      id: 'electrical',
      title: 'Electrical systems',
      check: 'Distribution boards, breakers, earthing and lighting tested on a schedule.',
      sample: 'Overheating breaker found on thermal check and replaced.',
      photo: photos.fmPanelTest,
      pin: { x: 60, y: 40, label: 'Tested' },
    },
    {
      id: 'hvac',
      title: 'HVAC & cooling',
      check: 'Filters, gas, drains and performance of every AC unit serviced regularly.',
      sample: 'Quarterly AC service completed floor by floor out of hours.',
      photo: photos.acTechnician,
      pin: { x: 55, y: 40, label: 'Serviced' },
    },
    {
      id: 'equipment',
      title: 'Plant & equipment',
      check: 'Pumps, generators, lifts and building equipment maintained before they fail.',
      sample: 'Generator load-tested monthly; service log kept on site.',
      photo: photos.fmEquipment,
      pin: { x: 52, y: 35, label: 'Maintained' },
    },
    {
      id: 'housekeeping',
      title: 'Housekeeping',
      check: 'Trained staff for daily cleaning, washrooms and common areas.',
      sample: 'Daily checklist signed off for every floor.',
      photo: photos.fmCleaning,
      pin: { x: 45, y: 50, label: 'Daily clean' },
    },
    {
      id: 'reporting',
      title: 'Reporting',
      check: 'Planned work, call-outs and costs reported to your team on a regular cycle.',
      sample: 'Monthly report: planned tasks, call-outs and costs on one page.',
      photo: photos.fmMeetingRoom,
      pin: { x: 50, y: 45, label: 'Reported' },
    },
  ],
};

export const walkthroughs: Record<string, Walkthrough> = {
  'property-inspection': INSPECTION,
  renovation: RENOVATION,
  construction: CONSTRUCTION,
  'property-management': MANAGEMENT,
  'facility-management': FACILITY,
};
