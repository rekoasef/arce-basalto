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

function Corte({ x, y1, y2, letra }: { x: number; y1: number; y2: number; letra: string }) {
  return (
    <g className="text-ambar-claro">
      <path d={`M${x} ${y1 + 16}V${y2 - 16}`} stroke="currentColor" strokeWidth={1} strokeDasharray="18 6 3 6" {...linea} />
      {[y1, y2].map((y) => (
        <g key={y}>
          <circle cx={x} cy={y} r={14} stroke="currentColor" strokeWidth={1} fill="rgb(21 20 19 / 0.75)" />
          <path d={`M${x + 14} ${y}h22l-8 -6m8 6l-8 6`} stroke="currentColor" strokeWidth={1} {...linea} />
          <text
            x={x}
            y={y + 5}
            textAnchor="middle"
            fill="currentColor"
            fontSize={14}
            stroke="#151413"
        strokeWidth={2.5}
        strokeOpacity={0.6}
        paintOrder="stroke"
        style={{ fontFamily: "var(--font-archivo)", fontWeight: 600 }}
          >
            {letra}
          </text>
        </g>
      ))}
    </g>
  );
}

/* ---------- Casa del Cerro (obra-foto.webp), perspective ---------- */

export function PlanoCasaCerro({ className = "" }: { className?: string }) {
  const edificio = [
    // roof: top edge, gable fascia, fascia underside
    "M340 250L993 20L997 268",
    "M352 264L945 72",
    // front wall and right flank
    "M380 262V530L940 560V75",
    "M940 560L966 540V265",
    // first-floor slab
    "M380 375L940 335",
    // upper glazing
    "M402 270L562 234V345L402 353Z",
    "M482 252V349",
    "M596 214L880 142V300L596 340Z",
    "M655 199V332M720 183V323M790 165V313",
    // ground-floor glazing
    "M403 410L558 402V528L403 522Z",
    "M480 406V525",
    "M600 393L880 376V552L600 536Z",
    "M660 389V540M725 385V545M798 381V548",
    // terrace and pool
    "M968 518H1030L1135 800",
    "M10 592L395 543L850 604L530 860",
  ];
  const agua = "M65 595L395 553L818 607L530 830Z";

  return (
    <svg viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden>
      <g stroke="#f1ece4" strokeWidth={1.3} className="trazo">
        {edificio.map((d) => (
          <path key={d} d={d} pathLength={1} {...linea} />
        ))}
      </g>
      <path d={agua} stroke="#f1ece4" strokeOpacity={0.45} strokeWidth={1} strokeDasharray="6 6" {...linea} />

      {/* height dimension of the front wall */}
      <g className="text-ambar-claro" stroke="currentColor" strokeWidth={1}>
        <path d="M352 262V530" {...linea} />
        <path d="M346 268l12 -12M346 536l12 -12" {...linea} />
        <path d="M344 262h16M344 530h16" {...linea} />
      </g>
      <text
        x={338}
        y={400}
        transform="rotate(-90 338 400)"
        textAnchor="middle"
        fill="#f5be6a"
        fontSize={13}
        stroke="#151413"
        strokeWidth={2.5}
        strokeOpacity={0.6}
        paintOrder="stroke"
        style={{ fontFamily: "var(--font-archivo)", fontVariantNumeric: "tabular-nums" }}
      >
        5,80
      </text>

      <Nivel x={1004} y={560} label="±0,00" />
      <Nivel x={1004} y={336} label="+3,10" />
      <Nivel x={1004} y={76} label="+6,20" />
      <Corte x={740} y1={110} y2={660} letra="A" />
    </svg>
  );
}

/* ---------- Casa Las Lomas (hero-casa-lomas.webp), frontal view ---------- */

export function PlanoCasaLomas({ className = "" }: { className?: string }) {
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
        24,60
      </text>
      <Nivel x={760} y={500} label="±0,00" />
      <Nivel x={760} y={337} label="+3,40" />
    </svg>
  );
}
