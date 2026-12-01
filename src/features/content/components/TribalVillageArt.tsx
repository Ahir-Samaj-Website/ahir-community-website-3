type PersonProps = {
  x: number;
  y: number;
  scale?: number;
  pose?: "dance" | "drum" | "stand";
  delay?: number;
};

function Person({ x, y, scale = 1, pose = "dance", delay = 0 }: PersonProps) {
  const arms =
    pose === "drum"
      ? "M-4 15L-18 28M4 15L18 28"
      : pose === "stand"
        ? "M-4 15L-14 24M4 15L14 24"
        : "M-4 15L-18 2M4 15L18 0";
  return (
    <g
      className="tribal-person"
      style={{ animationDelay: `${delay}s` }}
      transform={`translate(${x} ${y}) scale(${scale})`}
    >
      <circle cy="-1" r="7" className="tribal-fill" />
      <path d="M0 7L0 31M-7 17L7 17M0 31L-12 50M0 31L12 50" />
      <path d={arms} />
      {pose === "drum" && (
        <>
          <ellipse cx="22" cy="30" rx="16" ry="11" />
          <path d="M22 19V42M9 27L35 33" />
        </>
      )}
    </g>
  );
}

function Hut({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d="M0 58L70 0L140 58M16 58V126H124V58M55 126V82H85V126" />
      <path d="M0 58H140" />
    </g>
  );
}

function Tree({
  x,
  y,
  flip = false,
}: {
  x: number;
  y: number;
  flip?: boolean;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -1 : 1} 1)`}>
      <path d="M0 180V0M0 30L-30 0M0 52L34 17M0 82L-43 47M0 112L48 69M0 143L-52 102" />
    </g>
  );
}

export function TribalVillageArt() {
  return (
    <svg
      className="tribal-village-svg"
      viewBox="0 0 1600 310"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <filter id="tribalGlow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <g className="tribal-line-art" filter="url(#tribalGlow)">
        <path d="M0 250Q120 228 245 244T500 252 760 242 1010 250 1280 241 1600 252" />
        <path
          className="tribal-dotted-path"
          d="M500 210Q800 82 1100 210Q800 292 500 210Z"
        />
        <Tree x={120} y={64} />
        <Tree x={1480} y={64} flip />
        <Hut x={330} y={135} scale={0.78} />
        <Hut x={1160} y={135} scale={0.78} />
        <Person x={590} y={172} scale={0.9} pose="dance" delay={0} />
        <Person x={675} y={142} scale={0.82} pose="stand" delay={0.25} />
        <Person x={760} y={125} scale={0.76} pose="dance" delay={0.5} />
        <Person x={850} y={130} scale={0.78} pose="dance" delay={0.75} />
        <Person x={940} y={145} scale={0.84} pose="stand" delay={1} />
        <Person x={1025} y={172} scale={0.9} pose="dance" delay={1.25} />
        <Person x={645} y={220} scale={1} pose="drum" delay={0.4} />
        <Person x={770} y={226} scale={0.94} pose="dance" delay={0.65} />
        <Person x={910} y={226} scale={1} pose="dance" delay={0.9} />
        <Person x={1038} y={220} scale={1} pose="drum" delay={1.15} />
      </g>
    </svg>
  );
}
