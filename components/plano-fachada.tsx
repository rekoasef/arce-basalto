"use client";

import { useLayoutEffect, useRef } from "react";

/*
 * Vista frontal (elevation) of Casa Las Lomas, drawn as an architect's sheet:
 * ink on paper, concrete hatch, glazing with reflection strokes, ground line with soil hatch,
 * structural axes, dimension chains and levels.
 * Drawn in the photo's own 1200 x 800 frame with `xMidYMid slice` (= object-cover centred),
 * so every edge sits on the same edge of hero-casa-lomas.webp.
 */

const TINTA = "#24221f";
const TINTA_2 = "#6a645b";
const font = { fontFamily: "var(--font-archivo)", fontVariantNumeric: "tabular-nums" } as const;

type R = [x: number, y: number, w: number, h: number];

function Hormigon({ r }: { r: R }) {
  const [x, y, w, h] = r;
  return <rect x={x} y={y} width={w} height={h} fill="url(#hormigon)" stroke={TINTA} strokeWidth={1.6} />;
}

function Vidrio({ r, mullions = [], travesanos = [] }: { r: R; mullions?: number[]; travesanos?: number[] }) {
  const [x, y, w, h] = r;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill="url(#vidrio)" stroke={TINTA} strokeWidth={1.1} />
      {mullions.map((m) => (
        <path key={`m${m}`} d={`M${m} ${y}V${y + h}`} stroke={TINTA} strokeWidth={0.8} />
      ))}
      {travesanos.map((t) => (
        <path key={`t${t}`} d={`M${x} ${t}H${x + w}`} stroke={TINTA} strokeWidth={0.8} />
      ))}
    </g>
  );
}

function Nivel({ y, label, x = 40 }: { y: number; label: string; x?: number }) {
  return (
    <g>
      <path d={`M${x} ${y}H${x + 96}`} stroke={TINTA} strokeWidth={0.8} />
      <path d={`M${x + 86} ${y}l-6 -9h12z`} fill="none" stroke={TINTA} strokeWidth={0.9} />
      <path d={`M${x + 86} ${y}l-6 -9h6z`} fill={TINTA} />
      <text x={x} y={y - 5} fontSize={11} fill={TINTA} style={font}>
        {label}
      </text>
    </g>
  );
}

const ejes: [string, number][] = [
  ["A", 162],
  ["B", 307],
  ["C", 543],
  ["D", 745],
  ["E", 902],
  ["F", 1125],
];

const cotas = ["3,95", "6,40", "5,50", "4,25", "6,05"];

export function PlanoFachadaLomas({
  titulo,
  nota,
  decimal = ",",
  className = "",
}: {
  titulo: string;
  nota: string;
  /* Dimensions are written with a comma; English sheets use a point. */
  decimal?: string;
  className?: string;
}) {
  const n = (s: string) => s.replace(",", decimal);
  const cotaY = 588;

  /* The title's double rule runs exactly under the title, whatever the language: estimated for the
     server render, then measured once the font is in. */
  const tituloRef = useRef<SVGTextElement>(null);
  const reglaRef = useRef<SVGGElement>(null);
  const estimado = titulo.length * 13;
  useLayoutEffect(() => {
    const text = tituloRef.current;
    const regla = reglaRef.current;
    if (!text || !regla) return;
    let vivo = true;
    const ajustar = () => {
      if (!vivo) return;
      // getBBox includes the trailing letter-spacing; drop it so the rule ends on the last glyph.
      const ancho = Math.round(text.getBBox().width - 2.5);
      if (ancho > 0) regla.style.transform = `scaleX(${ancho / estimado})`;
    };
    ajustar();
    document.fonts?.ready.then(ajustar);
    return () => {
      vivo = false;
    };
  }, [titulo, estimado]);

  return (
    <svg viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden>
      <defs>
        {/* Hormigón: stipple and small aggregate triangles */}
        <pattern id="hormigon" width="16" height="16" patternUnits="userSpaceOnUse">
          <rect width="16" height="16" fill="#e4dfd6" />
          <circle cx="3" cy="4" r="0.7" fill={TINTA_2} />
          <circle cx="11" cy="2" r="0.5" fill={TINTA_2} />
          <circle cx="7" cy="11" r="0.6" fill={TINTA_2} />
          <circle cx="14" cy="13" r="0.5" fill={TINTA_2} />
          <path d="M10 8l2.2 3.6h-4.4z" fill="none" stroke={TINTA_2} strokeWidth="0.5" />
          <path d="M2 12l1.6 2.6h-3.2z" fill="none" stroke={TINTA_2} strokeWidth="0.5" />
        </pattern>
        {/* Vidrio: pale tint with paired reflection strokes */}
        <pattern id="vidrio" width="90" height="90" patternUnits="userSpaceOnUse">
          <rect width="90" height="90" fill="#e9ecea" />
          <path d="M14 46l22 -22M22 50l18 -18" stroke="#9aa3a3" strokeWidth="0.7" />
          <path d="M60 86l20 -20" stroke="#9aa3a3" strokeWidth="0.7" />
        </pattern>
        {/* Terreno natural */}
        <pattern id="tierra" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <path d="M0 0V9" stroke={TINTA_2} strokeWidth="0.7" />
        </pattern>
      </defs>

      {/* ---------- axes ---------- */}
      <g>
        {ejes.map(([l, x]) => (
          <g key={l}>
            <path d={`M${x} 128V560`} stroke={TINTA_2} strokeWidth={0.6} strokeDasharray="14 4 2 4" />
            <circle cx={x} cy={112} r={13} fill="#f3f0ea" stroke={TINTA} strokeWidth={1} />
            <text x={x} y={116.5} textAnchor="middle" fontSize={12.5} fontWeight={600} fill={TINTA} style={font}>
              {l}
            </text>
          </g>
        ))}
      </g>

      {/* ---------- building ---------- */}
      {/* roof slab and left frame */}
      <Hormigon r={[147.5, 182.5, 1052.5, 35]} />
      <Hormigon r={[147.5, 217.5, 30, 262]} />

      {/* perforated screen */}
      <g stroke={TINTA} strokeWidth={1} fill="none">
        <rect x={177.5} y={217.5} width={47.5} height={262} strokeWidth={0.8} />
        <path d="M178 232L225 300L178 372L225 440L196 479" />
        <path d="M225 240L178 312L225 382L178 452" />
      </g>

      {/* double-height living, mezzanine slab and round column */}
      <Vidrio r={[225, 242.5, 297, 237]} mullions={[307]} />
      <Hormigon r={[225, 346, 297, 20]} />
      <rect x={497} y={242.5} width={15} height={237} fill="#f3f0ea" stroke={TINTA} strokeWidth={1} />
      <Hormigon r={[522, 242.5, 40, 237]} />

      {/* recessed middle volume */}
      <path d="M562 235H675" stroke={TINTA} strokeWidth={1} />
      <path d="M562 235L590 262L618 235L646 262L675 235" stroke={TINTA_2} strokeWidth={0.7} fill="none" />
      <Vidrio r={[570, 285, 75, 72]} mullions={[607]} />
      <Hormigon r={[552, 357, 85, 28]} />
      <Vidrio r={[565, 385, 80, 95]} mullions={[590, 618]} />

      {/* upper glazing over the cantilever */}
      <Vidrio r={[680, 237.5, 160, 51.5]} mullions={[722, 765, 802]} />
      <rect x={840} y={237.5} width={90} height={51.5} fill="#f3f0ea" stroke={TINTA} strokeWidth={1} />
      <Vidrio r={[930, 237.5, 182, 51.5]} mullions={[1052]} />
      <path d="M675 244H1125" stroke={TINTA} strokeWidth={0.6} />
      <Vidrio r={[1125, 217.5, 75, 119]} />

      {/* cantilevered box */}
      <Hormigon r={[675, 289, 450, 47.5]} />

      {/* ground floor right */}
      <Vidrio r={[660, 342, 85, 138]} mullions={[705]} />
      <Hormigon r={[745, 336.5, 157, 143.5]} />
      <Vidrio r={[902, 342, 138, 138]} mullions={[962, 1015]} />
      <Hormigon r={[1040, 336.5, 160, 33.5]} />
      <Vidrio r={[1040, 370, 160, 110]} mullions={[1065, 1122, 1162]} />

      {/* pergola in front */}
      <g stroke={TINTA} strokeWidth={1.2} fill="#f3f0ea">
        <rect x={100} y={338} width={187} height={8} />
        <rect x={160} y={346} width={7} height={134} />
        <rect x={281} y={346} width={6} height={134} />
      </g>

      {/* planter */}
      <rect x={525} y={466} width={103} height={14} fill="#f3f0ea" stroke={TINTA} strokeWidth={1} />

      {/* plinth, steps, ground line */}
      <g stroke={TINTA} fill="#f3f0ea">
        <rect x={167} y={480} width={1033} height={24} strokeWidth={1.4} />
        <rect x={150} y={504} width={1050} height={17} strokeWidth={1.4} />
      </g>
      <rect x={0} y={537} width={1200} height={16} fill="url(#tierra)" />
      <path d="M0 537H1200" stroke={TINTA} strokeWidth={2.6} />

      {/* ---------- levels ---------- */}
      <Nivel y={182.5} label={n("+8,05")} />
      <Nivel y={336.5} label={n("+3,90")} />
      <Nivel y={480} label={n("±0,00")} />
      <Nivel y={537} label={n("−0,45")} />

      {/* ---------- dimension chain ---------- */}
      <g stroke={TINTA} strokeWidth={0.8}>
        <path d={`M${ejes[0][1] - 14} ${cotaY}H${ejes[ejes.length - 1][1] + 14}`} />
        {ejes.map(([l, x]) => (
          <g key={l}>
            <path d={`M${x} ${cotaY - 14}V${cotaY + 8}`} />
            <path d={`M${x - 5} ${cotaY + 5}l10 -10`} strokeWidth={1.6} />
          </g>
        ))}
        <path d={`M${ejes[0][1]} ${cotaY + 34}H${ejes[ejes.length - 1][1]}`} />
        <path d={`M${ejes[0][1] - 5} ${cotaY + 39}l10 -10M${ejes[ejes.length - 1][1] - 5} ${cotaY + 39}l10 -10`} strokeWidth={1.6} />
        <path d={`M${ejes[0][1]} ${cotaY + 8}V${cotaY + 42}M${ejes[ejes.length - 1][1]} ${cotaY + 8}V${cotaY + 42}`} />
      </g>
      {cotas.map((c, i) => (
        <text key={c + i} x={(ejes[i][1] + ejes[i + 1][1]) / 2} y={cotaY - 5} textAnchor="middle" fontSize={11.5} fill={TINTA} style={font}>
          {n(c)}
        </text>
      ))}
      <text x={(ejes[0][1] + ejes[5][1]) / 2} y={cotaY + 29} textAnchor="middle" fontSize={11.5} fill={TINTA} style={font}>
        {n("26,15")}
      </text>

      {/* ---------- drawing title ---------- */}
      <g>
        <text ref={tituloRef} x={334} y={690} fontSize={17} fontWeight={600} letterSpacing={2.5} fill={TINTA} style={font}>
          {titulo}
        </text>
        <g ref={reglaRef} style={{ transformOrigin: "334px 0", transformBox: "view-box" }}>
          <path d={`M334 699h${estimado}`} stroke={TINTA} strokeWidth={1.6} />
          <path d={`M334 703h${estimado}`} stroke={TINTA} strokeWidth={0.6} />
        </g>
        <text x={334} y={720} fontSize={11.5} letterSpacing={1.5} fill={TINTA_2} style={font}>
          {nota}
        </text>
      </g>
    </svg>
  );
}
