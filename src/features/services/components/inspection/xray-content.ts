/**
 * The hidden defects drawn behind the hero photograph. They are illustrative examples of what an
 * inspection looks for, never findings about the pictured room or a client property.
 * `x` / `y` are percentages of the photograph.
 */
export type HiddenFinding = {
  id: string;
  title: string;
  note: string;
  x: number;
  y: number;
  /** Side of the point the name label opens on, chosen so it does not cover another point. */
  side: 'left' | 'right';
};

/** AI-generated cutaway supplied by the owner. A concept, not a real project or property. */
export const cutaway = {
  src: '/images/inspection-cutaway.jpg',
  alt: 'Cutaway of a two-storey house showing a bedroom, bathroom, lounge and kitchen',
};

export const hiddenFindings: readonly HiddenFinding[] = [
  {
    id: 'seepage',
    title: 'Ceiling seepage',
    note: 'A damp patch spreading above fresh paint can point to failed roof waterproofing.',
    x: 21.7,
    y: 19,
    side: 'right',
  },
  {
    id: 'pipe',
    title: 'Concealed pipe leak',
    note: 'A leaking joint behind tiles or on the geyser line often shows only weeks later, as damp.',
    x: 65.8,
    y: 42.6,
    side: 'left',
  },
  {
    id: 'wiring',
    title: 'Loose wiring',
    note: 'Unsafe joints behind the switchboard and DB box are checked, along with earthing.',
    x: 37.8,
    y: 72,
    side: 'left',
  },
  {
    id: 'crack',
    title: 'Crack under the plaster',
    note: 'Width, direction and location decide whether it is cosmetic or needs attention.',
    x: 58.4,
    y: 69.8,
    side: 'right',
  },
  {
    id: 'tiles',
    title: 'Hollow floor tiles',
    note: 'Tiles with voids underneath sound different when tapped and can lift or break.',
    x: 43.3,
    y: 88,
    side: 'right',
  },
];
