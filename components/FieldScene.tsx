/* Decorative hills, sun and crops drawn in SVG so the hero never depends on an external photo. */
export default function FieldScene({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1440 300"
      preserveAspectRatio="xMidYMax slice"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="hillFar" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8fb55c" />
          <stop offset="1" stopColor="#6f9a47" />
        </linearGradient>
        <linearGradient id="hillMid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5f8b3f" />
          <stop offset="1" stopColor="#4f7a3a" />
        </linearGradient>
        <linearGradient id="hillNear" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2f5a3a" />
          <stop offset="1" stopColor="#173324" />
        </linearGradient>
        <pattern id="rows" width="26" height="300" patternUnits="userSpaceOnUse">
          <rect x="0" y="0" width="3" height="300" fill="#173324" opacity="0.12" />
        </pattern>
      </defs>

      {/* far hills */}
      <path
        d="M0 110 C 200 30, 380 40, 560 80 C 740 120, 900 10, 1100 50 C 1260 80, 1360 70, 1440 40 L1440 300 L0 300 Z"
        fill="url(#hillFar)"
      />
      {/* mid hills with planted rows */}
      <path
        d="M0 180 C 180 110, 420 110, 620 160 C 820 210, 980 120, 1200 150 C 1330 170, 1400 160, 1440 150 L1440 300 L0 300 Z"
        fill="url(#hillMid)"
      />
      <path
        d="M0 180 C 180 110, 420 110, 620 160 C 820 210, 980 120, 1200 150 C 1330 170, 1400 160, 1440 150 L1440 300 L0 300 Z"
        fill="url(#rows)"
      />
      {/* near hill */}
      <path
        d="M0 250 C 260 200, 520 220, 760 250 C 1000 280, 1200 210, 1440 230 L1440 300 L0 300 Z"
        fill="url(#hillNear)"
      />

      {/* crops on the near hill */}
      {[120, 180, 240, 300, 360, 420].map((x, i) => (
        <g key={x} transform={`translate(${x} ${242 - (i % 2) * 6})`} className={i % 2 ? "sway" : "sway-slow"}>
          <path d="M0 0 V-46" stroke="#b9d96a" strokeWidth="3" strokeLinecap="round" />
          <path d="M0 -20 C -14 -26, -18 -40, -10 -48 C 0 -40, 2 -30, 0 -20Z" fill="#b9d96a" />
          <path d="M0 -30 C 14 -36, 18 -50, 10 -58 C 0 -50, -2 -40, 0 -30Z" fill="#d6e89a" />
        </g>
      ))}
      {/* a farmhouse and a tree on the mid hill */}
      <g transform="translate(900 132)">
        <path d="M0 0 h58 v28 h-58z" fill="#f4f0e3" />
        <path d="M-6 0 L29 -26 L64 0z" fill="#5a3e2b" />
        <rect x="24" y="12" width="10" height="16" fill="#5a3e2b" />
      </g>
      <g transform="translate(1010 120)">
        <rect x="-3" y="0" width="6" height="34" fill="#5a3e2b" />
        <circle cx="0" cy="-10" r="26" fill="#2f5a3a" />
        <circle cx="-16" cy="2" r="18" fill="#3c6b3f" />
        <circle cx="16" cy="4" r="16" fill="#3c6b3f" />
      </g>
    </svg>
  );
}
