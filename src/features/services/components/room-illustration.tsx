/** Layered architectural room elevation used by relocation and renovation stories. */
export type RoomLayers = {
  clean?: boolean;
  furniture?: boolean;
  assembled?: boolean;
  ac?: boolean;
  tv?: boolean;
  curtains?: boolean;
  lights?: boolean;
  styled?: boolean;
  style?: 'dated' | 'modern';
};

export function RoomIllustration({ layers, title }: { layers: RoomLayers; title: string }) {
  const modern = layers.style !== 'dated';
  const wall = modern ? '#eef0f5' : '#d9cba6';
  const floor = modern ? '#c9b49a' : '#9a8f7e';
  const dust = !layers.clean;

  return (
    <svg viewBox="0 0 800 480" role="img" aria-label={title} className="room-svg">
      <title>{title}</title>
      {/* Back wall and side walls in one-point perspective */}
      <rect x="120" y="40" width="560" height="300" fill={wall} />
      <polygon points="0,0 120,40 120,340 0,480" fill={modern ? '#e2e5ee' : '#cbbd98'} />
      <polygon points="800,0 680,40 680,340 800,480" fill={modern ? '#e2e5ee' : '#cbbd98'} />
      <polygon points="0,0 800,0 680,40 120,40" fill={modern ? '#f8f9fc' : '#e6dcc0'} />
      {/* Floor */}
      <polygon points="120,340 680,340 800,480 0,480" fill={floor} />
      {modern
        ? [0, 1, 2, 3, 4, 5].map((i) => (
            <line
              key={i}
              x1={120 + i * 112}
              y1="340"
              x2={i * 160}
              y2="480"
              stroke="#b39d82"
              strokeWidth="1.5"
            />
          ))
        : [0, 1, 2].map((i) => (
            <line key={i} x1="0" y1={380 + i * 35} x2="800" y2={380 + i * 35} stroke="#857a69" />
          ))}
      {modern && <rect x="120" y="40" width="560" height="10" fill="#273b6d" opacity="0.08" />}

      {/* Window */}
      <rect x="430" y="90" width="190" height="170" fill="#a9c4dd" />
      <rect x="430" y="90" width="190" height="170" fill="none" stroke="#273b6d" strokeWidth="6" />
      <line x1="525" y1="90" x2="525" y2="260" stroke="#273b6d" strokeWidth="4" />

      {dust && (
        <g opacity="0.55">
          <ellipse cx="260" cy="410" rx="90" ry="14" fill="#7d7466" />
          <ellipse cx="560" cy="440" rx="70" ry="10" fill="#7d7466" />
          <path d="M150 120 q20 30 0 60" stroke="#8a8170" strokeWidth="3" fill="none" />
          <rect x="300" y="380" width="60" height="44" fill="#b08d5a" />
          <rect x="370" y="392" width="44" height="32" fill="#a07d4b" />
        </g>
      )}

      {layers.curtains && (
        <g fill={modern ? '#f1e6d6' : '#8c5a4a'}>
          <rect x="400" y="70" width="10" height="210" fill="#273b6d" />
          <path d="M405 76 h40 v206 h-40 z" />
          <path d="M605 76 h40 v206 h-40 z" />
          <rect x="400" y="68" width="250" height="6" fill="#273b6d" />
        </g>
      )}

      {layers.ac && (
        <g>
          <rect x="170" y="80" width="180" height="48" rx="6" fill="#ffffff" stroke="#c7ccd8" />
          <rect x="180" y="114" width="160" height="4" fill="#c7ccd8" />
          <circle cx="330" cy="94" r="3" fill="#ff7500" />
        </g>
      )}

      {layers.tv && (
        <g>
          <rect x="180" y="170" width="170" height="96" fill="#1b2440" />
          <rect x="186" y="176" width="158" height="84" fill="#273b6d" opacity="0.65" />
          <rect x="170" y="300" width="190" height="30" fill={modern ? '#3a2f26' : '#6f5537'} />
        </g>
      )}

      {layers.lights && (
        <g>
          {(modern ? [240, 400, 560] : [400]).map((x) => (
            <g key={x}>
              <line x1={x} y1="0" x2={x} y2={modern ? 28 : 40} stroke="#273b6d" strokeWidth="2" />
              <circle cx={x} cy={modern ? 32 : 46} r={modern ? 7 : 14} fill="#ffd9a8" />
              <circle
                cx={x}
                cy={modern ? 32 : 46}
                r={modern ? 22 : 30}
                fill="#ff7500"
                opacity="0.12"
              />
            </g>
          ))}
        </g>
      )}

      {layers.furniture && (
        <g opacity={layers.assembled ? 1 : 0.75}>
          {layers.assembled ? (
            <>
              <rect
                x="190"
                y="372"
                width="300"
                height="56"
                rx="6"
                fill={modern ? '#273b6d' : '#7b5b3a'}
              />
              <rect
                x="190"
                y="340"
                width="300"
                height="40"
                rx="6"
                fill={modern ? '#33497f' : '#8b6a45'}
              />
              <rect x="530" y="400" width="150" height="16" fill={modern ? '#c7a27a' : '#5b4632'} />
              <rect x="545" y="416" width="8" height="30" fill="#1b2440" />
              <rect x="657" y="416" width="8" height="30" fill="#1b2440" />
            </>
          ) : (
            <>
              <rect x="210" y="380" width="120" height="70" fill="#c9a679" />
              <rect x="340" y="395" width="90" height="55" fill="#b8956a" />
              <rect x="560" y="400" width="80" height="50" fill="#c9a679" />
              <text x="230" y="420" fontSize="14" fill="#5a4630">
                FRAGILE
              </text>
            </>
          )}
        </g>
      )}

      {layers.styled && (
        <g>
          <rect x="250" y="440" width="300" height="14" rx="7" fill="#ff7500" opacity="0.25" />
          <rect x="620" y="300" width="36" height="100" fill="#273b6d" />
          <circle cx="638" cy="290" r="28" fill="#5d7f5a" />
          <rect x="140" y="150" width="20" height="60" fill="#ff7500" opacity="0.8" />
        </g>
      )}
    </svg>
  );
}
