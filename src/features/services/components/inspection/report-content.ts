/** Sample report shown on the inspection page. Illustrative rows only: no prices or values. */
export type ReportTab = {
  id: string;
  label: string;
  heading: string;
  rows: readonly { item: string; place: string; status: string; level: 'high' | 'mid' | 'low' }[];
  footnote: string;
};

export const reportTabs: readonly ReportTab[] = [
  {
    id: 'condition',
    label: 'Condition',
    heading: 'What we found, and where',
    rows: [
      { item: 'Damp patch', place: 'Upper floor ceiling', status: 'Urgent', level: 'high' },
      { item: 'Leaking joint', place: 'Bathroom wall', status: 'Urgent', level: 'high' },
      { item: 'Hairline crack', place: 'Above window', status: 'Monitor', level: 'mid' },
      { item: 'Door rubbing frame', place: 'Main entrance', status: 'Cosmetic', level: 'low' },
    ],
    footnote: 'Each finding is photographed and recorded with its location.',
  },
  {
    id: 'estimate',
    label: 'Repair estimate',
    heading: 'What it takes to put right',
    rows: [
      { item: 'Roof waterproofing', place: 'Repair', status: 'Do first', level: 'high' },
      { item: 'Concealed pipework', place: 'Replace section', status: 'Do first', level: 'high' },
      { item: 'Plaster and paint', place: 'Affected walls', status: 'After leaks', level: 'mid' },
      { item: 'Door alignment', place: 'Adjust', status: 'Any time', level: 'low' },
    ],
    footnote: 'Estimated expenses are confirmed in writing for your property.',
  },
  {
    id: 'valuation',
    label: 'Valuation',
    heading: 'What it is worth today',
    rows: [
      { item: 'Location', place: 'Area and block', status: 'Reviewed', level: 'low' },
      { item: 'Size', place: 'Plot and covered area', status: 'Reviewed', level: 'low' },
      { item: 'Condition', place: 'From this inspection', status: 'Reviewed', level: 'low' },
      { item: 'Market value', place: 'Current estimate', status: 'In report', level: 'mid' },
    ],
    footnote: 'An estimated current market value, provided as requested.',
  },
];
