/*
 * Authored line drawings registered over the photos.
 * Every drawing uses the photo's own 1200 x 800 frame and `xMidYMid slice`,
 * which matches `object-fit: cover` centred, so the lines stay on the building at any size.
 */

const linea = {
  fill: "none",
  vectorEffect: "non-scaling-stroke" as const,
  strokeLinecap: "square" as const,
  strokeLinejoin: "miter" as const,
};

function Nivel({ x, y, label, flip = false }: { x: number; y: number; label: string; flip?: boolean }) {
  const dir = flip ? -1 : 1;
  return (
    <g className="text-ambar-claro">
      <path d={`M${x} ${y}h${70 * dir}`} stroke="currentColor" strokeWidth={1} {...linea} />
      <path d={`M${x + 10 * dir} ${y}l-6 -9h12z`} fill="currentColor" />
      <text
        x={x + 74 * dir}
        y={y + 4}
        textAnchor={flip ? "end" : "start"}
        fill="currentColor"
        fontSize={13}
        letterSpacing={1}
        stroke="#151413"
        strokeWidth={2.5}
        strokeOpacity={0.6}
        paintOrder="stroke"
        style={{ fontFamily: "var(--font-archivo)", fontVariantNumeric: "tabular-nums" }}
      >
        {label}
      </text>
    </g>
  );
}

/* ---------- Casa Las Lomas (hero-casa-lomas.webp), frontal view ---------- */

export function PlanoCasaLomas({ decimal = ",", className = "" }: { decimal?: string; className?: string }) {
  const n = (s: string) => s.replace(",", decimal);
  const edificio = [
    "M148 183H1200",
    "M165 220H1200",
    "M148 183V470",
    "M222 347H530",
    "M675 290H1130V337H675Z",
    "M745 337H900V495",
    "M902 345H1037V480",
    "M150 500H1200",
  ];
  return (
    <svg viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden>
      {/* dark halo first, so the light line reads over lit interiors */}
      <g stroke="#151413" strokeOpacity={0.55} strokeWidth={4} className="trazo-carga">
        {edificio.map((d) => (
          <path key={d} d={d} pathLength={1} {...linea} />
        ))}
      </g>
      <g stroke="#f7d9a8" strokeWidth={1.5} className="trazo-carga">
        {edificio.map((d) => (
          <path key={d} d={d} pathLength={1} {...linea} />
        ))}
      </g>
      {/* overall length, drawn above the roof slab */}
      <g className="text-ambar-claro" stroke="currentColor" strokeWidth={1}>
        <path d="M222 150H1130" {...linea} />
        <path d="M216 156l12 -12M1124 156l12 -12" {...linea} />
        <path d="M222 142V176M1130 142V176" {...linea} />
      </g>
      <text
        x={676}
        y={140}
        textAnchor="middle"
        fill="#f5be6a"
        fontSize={13}
        letterSpacing={1}
        stroke="#151413"
        strokeWidth={2.5}
        strokeOpacity={0.6}
        paintOrder="stroke"
        style={{ fontFamily: "var(--font-archivo)", fontVariantNumeric: "tabular-nums" }}
      >
        {n("24,60")}
      </text>
      <Nivel x={760} y={500} label={n("±0,00")} />
      <Nivel x={760} y={337} label={n("+3,40")} />
    </svg>
  );
}
