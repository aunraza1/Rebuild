/**
 * Line icons for service content. The icon is chosen from keywords in the item title, so the
 * same component works for every service without per-item configuration in services.ts.
 */
type IconName =
  | 'inspect'
  | 'report'
  | 'cost'
  | 'evidence'
  | 'team'
  | 'plan'
  | 'message'
  | 'key'
  | 'check'
  | 'building'
  | 'wrench'
  | 'shield'
  | 'camera'
  | 'water'
  | 'alert';

const KEYWORDS: readonly [RegExp, IconName][] = [
  [/seepage|leak|damp|water/i, 'water'],
  [/negotiat|evidence/i, 'evidence'],
  [/report|written|update|document/i, 'report'],
  [/cost|budget|value|expense|quote|estimat|price/i, 'cost'],
  [/inspect|assess|site visit|judge|structur/i, 'inspect'],
  [/team|contact|partner|vendor|contractor|staff|manpower/i, 'team'],
  [/plan|phase|schedule|agree|scope|specification|design|decision|space|layout/i, 'plan'],
  [/share|brief|tell|message/i, 'message'],
  [/access|key/i, 'key'],
  [/handover|deliver|done|commitment|clear/i, 'check'],
  [/construct|build|structure|mobiliz/i, 'building'],
  [/repair|mainten|upkeep|care|reactive/i, 'wrench'],
  [/peace|protect|safe|trust/i, 'shield'],
  [/progress|visible|photo|supervis|ground|distance|show/i, 'camera'],
  [/unknown|wrong|hidden|gap|scatter|disconnect|too many|small issues/i, 'alert'],
];

export function iconFor(text: string): IconName {
  return KEYWORDS.find(([pattern]) => pattern.test(text))?.[1] ?? 'check';
}

const PATHS: Record<IconName, React.ReactNode> = {
  inspect: (
    <>
      <circle cx="11" cy="11" r="6.5" />
      <path d="m20 20-4.2-4.2M8.5 11l1.8 1.8 3.4-3.6" />
    </>
  ),
  report: (
    <>
      <path d="M7 3h7l4 4v14H7z" />
      <path d="M14 3v4h4M10 12h5M10 16h5" />
    </>
  ),
  cost: (
    <>
      <rect x="5" y="3" width="14" height="18" rx="1.5" />
      <path d="M8 7h8M8.5 11h1M11.5 11h1M14.5 11h1M8.5 14.5h1M11.5 14.5h1M14.5 14.5h1M8.5 18h1M11.5 18h4" />
    </>
  ),
  evidence: (
    <>
      <path d="M12 4v16M6 20h12M5 7h14" />
      <path d="m5 7-2.5 6a2.5 2.5 0 0 0 5 0zM19 7l-2.5 6a2.5 2.5 0 0 0 5 0z" />
    </>
  ),
  team: (
    <>
      <circle cx="9" cy="8" r="3" />
      <circle cx="17" cy="9.5" r="2.3" />
      <path d="M3.5 19c.6-3.2 2.8-5 5.5-5s4.9 1.8 5.5 5M15 14.3c2.4-.4 4.6 1 5.2 4" />
    </>
  ),
  plan: (
    <>
      <rect x="4" y="5" width="16" height="15" rx="1.5" />
      <path d="M4 9.5h16M8.5 3v4M15.5 3v4M8 13.5h3M8 16.5h6" />
    </>
  ),
  message: <path d="M4 5h16v11H9l-5 4zM8 9.5h8M8 12.5h5" />,
  key: (
    <>
      <circle cx="8" cy="14" r="4" />
      <path d="m11 11 8-8M16 6l2 2M14 8l2 2" />
    </>
  ),
  check: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="m8.3 12.2 2.5 2.5 5-5.2" />
    </>
  ),
  building: (
    <>
      <path d="M4 21V9l8-5 8 5v12" />
      <path d="M9 21v-6h6v6M8.5 11h1M14.5 11h1M2.5 21h19" />
    </>
  ),
  wrench: (
    <path d="M14.5 6.5a4 4 0 0 0 5 5L12 19a2.1 2.1 0 0 1-3-3l7.5-7.5a4 4 0 0 1-2-2zM6 21l-2-2" />
  ),
  shield: (
    <>
      <path d="M12 3 5 6v5.5c0 4.3 3 7.8 7 9.5 4-1.7 7-5.2 7-9.5V6z" />
      <path d="m9 12 2.2 2.2L15.3 10" />
    </>
  ),
  camera: (
    <>
      <path d="M4 8h3.5L9 5.5h6L16.5 8H20v11H4z" />
      <circle cx="12" cy="13.3" r="3.3" />
    </>
  ),
  water: (
    <>
      <path d="M12 3.5c3 4 5.5 7.2 5.5 10.3a5.5 5.5 0 0 1-11 0C6.5 10.7 9 7.5 12 3.5z" />
      <path d="M9.5 14.5a2.6 2.6 0 0 0 2.5 2.4" />
    </>
  ),
  alert: (
    <>
      <path d="M12 4 2.8 19.5h18.4z" />
      <path d="M12 10v4.5M12 17v.3" />
    </>
  ),
};

export function ServiceIcon({ text, className }: { text: string; className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      width="24"
      height="24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {PATHS[iconFor(text)]}
    </svg>
  );
}
