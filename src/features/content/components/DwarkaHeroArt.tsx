const point = (radius: number, angle: number) =>
  `${(Math.cos(angle) * radius).toFixed(1)} ${(Math.sin(angle) * radius).toFixed(1)}`;

function Chakra() {
  let path = "";
  for (let index = 0; index < 24; index++) {
    const angle = (index / 24) * Math.PI * 2;
    const edge = 0.075;
    path +=
      (index ? "L" : "M") +
      point(138, angle - edge) +
      "L" +
      point(172, angle) +
      "L" +
      point(138, angle + edge);
  }
  return (
    <>
      <path d={`${path}Z`} fill="#FFC857" />
      <circle r="128" fill="none" stroke="#B8741A" strokeWidth="7" />
      <circle r="104" fill="none" stroke="#B8741A" strokeWidth="5" />
      {Array.from({ length: 12 }, (_, index) => {
        const angle = (index / 12) * Math.PI * 2;
        return (
          <path
            key={index}
            d={`M${point(34, angle)}L${point(104, angle)}`}
            stroke="#B8741A"
            strokeWidth="6"
          />
        );
      })}
      <circle r="34" fill="#FFE9A0" stroke="#B8741A" strokeWidth="6" />
      <circle r="12" fill="#FF9933" />
    </>
  );
}

export function DwarkaHeroArt() {
  return (
    <svg viewBox="0 0 400 400" aria-hidden="true">
      <g className="dw-ref-chakra-flight">
        <g transform="translate(200 170)">
          <g className="dw-ref-chakra">
            <g transform="scale(.98)">
              <Chakra />
            </g>
          </g>
        </g>
      </g>
      <g fill="#0A2A43">
        <rect x="40" y="352" width="320" height="22" rx="3" />
        <rect x="62" y="332" width="276" height="22" />
        <rect x="92" y="272" width="216" height="62" />
        <path d="M82 272h236l-12-14H94z" />
        {Array.from({ length: 6 }, (_, index) => (
          <path
            key={index}
            d={`M${128 + index * 12} ${258 - index * 28}h${144 - index * 24}l-8-28h-${128 - index * 24}z`}
          />
        ))}
        <rect x="192" y="86" width="16" height="22" />
        <ellipse cx="200" cy="80" rx="14" ry="10" />
        <rect x="198" y="22" width="4" height="60" />
      </g>
      <g fill="#FFC857">
        <rect x="108" y="288" width="12" height="26" rx="6" />
        <rect x="146" y="288" width="12" height="26" rx="6" />
        <rect x="194" y="284" width="12" height="32" rx="6" />
        <rect x="242" y="288" width="12" height="26" rx="6" />
        <rect x="280" y="288" width="12" height="26" rx="6" />
      </g>
      <g className="dw-ref-flag">
        <path
          d="M202 26L292 42L268 54L292 68L202 62Z"
          fill="#FF9933"
          stroke="#FFC857"
          strokeWidth="1.5"
        />
        <circle cx="226" cy="44" r="6" fill="#fff" opacity=".9" />
      </g>
    </svg>
  );
}
