/**
 * Line drawing of the hidden defects. Coordinates are pixels of the original 2000 × 1500 render;
 * the viewBox is the crop saved as `inspection-cutaway.jpg`.
 */
export function XrayLayer() {
  return (
    <svg className="xray-drawing" viewBox="257 100 1486 1290" preserveAspectRatio="none">
      {/* Seepage through the bedroom ceiling */}
      <g className="xray-water">
        <path
          className="xray-fill"
          d="M470 318c40-22 110-8 160-14s110 2 96 30-60 18-92 36-86 20-122 6-72-30-42-58z"
        />
        <path d="M545 385v70M600 378v120M655 372v55" strokeDasharray="9 14" />
      </g>

      {/* Geyser, basin and shower lines with a leaking joint */}
      <g className="xray-water">
        <path d="M1322 555v95h-187v75M1345 555v75h110v-5M1135 725v35M1455 625v90" />
        <circle cx="1235" cy="650" r="36" className="xray-fill" />
        <path d="M1222 694v32M1248 690v55M1205 682v20" strokeDasharray="8 10" />
      </g>

      {/* Wiring behind the switchboard and DB box */}
      <g className="xray-alert">
        <rect x="762" y="920" width="112" height="70" rx="6" />
        <rect x="910" y="902" width="60" height="88" rx="4" />
        <path d="M818 815v105M874 945h36M940 902v-87M795 990v100M850 990v30l-20 18M815 1050l15 25v40" />
        <path d="M830 1038l-18 4M830 1038l8 18M815 1050l-14-10M815 1050l16-8" />
      </g>

      {/* Crack in the kitchen wall */}
      <g className="xray-alert">
        <path d="M1085 920l30 40-12 22 36 34-8 26 30 38 6 40" />
        <path d="M1103 982l-26 24-2 30M1131 1042l28 18 4 34" />
      </g>

      {/* Hollow tiles in the lounge */}
      <g className="xray-alert">
        <path d="M850 1195h120l-12 75H820zM912 1195l-18 75M836 1232h128" />
        <ellipse cx="898" cy="1233" rx="42" ry="18" className="xray-fill" />
      </g>
    </svg>
  );
}
