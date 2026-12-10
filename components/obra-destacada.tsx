"use client";

import Image from "next/image";
import { useState } from "react";

type Obra = {
  id: string;
  nombre: string;
  bajada: string;
  foto: string;
  alt: string;
  ficha: [string, string][];
};

const obras: Obra[] = [
  {
    id: "lago",
    nombre: "Casa del Lago",
    bajada:
      "Una casa de dos plantas abierta al agua: losas de hormigón en voladizo, carpinterías de piso a techo y una pileta que continúa la línea del living hacia el lago.",
    foto: "/img/villa-pileta.webp",
    alt: "Casa blanca de dos plantas al atardecer con pileta desbordante en primer plano y balcones de vidrio.",
    ficha: [
      ["Tipo", "Vivienda nueva"],
      ["Alcance", "Proyecto, permisos y obra llave en mano"],
      ["Ubicación", "Nordelta, Tigre"],
      ["Superficie", "520 m² cubiertos"],
      ["Plazo", "14 meses · entregada 2024"],
    ],
  },
  {
    id: "puerto",
    nombre: "Oficinas Puerto",
    bajada:
      "Una planta libre de hormigón convertida en oficinas: boxes vidriados, revestimientos de madera y aire acondicionado por zonas, con la empresa trabajando en el piso de arriba.",
    foto: "/img/oficinas.webp",
    alt: "Oficina terminada con tabiques de vidrio, revestimiento de madera, sillas azules y plantas.",
    ficha: [
      ["Tipo", "Espacio comercial"],
      ["Alcance", "Proyecto de interiores y obra"],
      ["Ubicación", "Puerto Norte, Rosario"],
      ["Superficie", "640 m²"],
      ["Plazo", "5 meses · entregada 2025"],
    ],
  },
  {
    id: "arce",
    nombre: "Casa Arce",
    bajada:
      "Fachada de listones de madera sobre un volumen de hormigón, patio de acceso y una planta alta que se abre hacia los árboles. Hoy estamos colando la última losa.",
    foto: "/img/casa-madera.webp",
    alt: "Casa moderna de dos plantas con fachada de listones de madera, portón y jardín de entrada.",
    ficha: [
      ["Tipo", "Vivienda nueva"],
      ["Alcance", "Proyecto y dirección de obra"],
      ["Ubicación", "Benavídez, Tigre"],
      ["Superficie", "238 m² cubiertos"],
      ["Plazo", "En obra · entrega prevista 2026"],
    ],
  },
];

export function ObraDestacada() {
  const [actual, setActual] = useState(obras[0].id);
  const obra = obras.find((o) => o.id === actual) ?? obras[0];

  return (
    <div>
      <div role="tablist" aria-label="Obras destacadas" className="mb-8 flex flex-wrap gap-x-8 gap-y-3 border-b border-white/[0.09]">
        {obras.map((o) => {
          const sel = o.id === actual;
          return (
            <button
              key={o.id}
              id={`tab-${o.id}`}
              role="tab"
              type="button"
              aria-selected={sel}
              aria-controls={`panel-${o.id}`}
              tabIndex={sel ? 0 : -1}
              onClick={() => setActual(o.id)}
              onKeyDown={(e) => {
                if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
                const i = obras.findIndex((x) => x.id === actual);
                const n = obras[(i + (e.key === "ArrowRight" ? 1 : obras.length - 1)) % obras.length];
                setActual(n.id);
                document.getElementById(`tab-${n.id}`)?.focus();
              }}
              className={
                "relative -mb-px pb-4 text-[1rem] transition-colors duration-200 " +
                (sel ? "text-cal" : "text-gris hover:text-cal")
              }
            >
              {o.nombre}
              <span
                aria-hidden
                className={
                  "absolute inset-x-0 bottom-0 h-[2px] origin-left bg-ambar transition-transform duration-500 ease-out-expo " +
                  (sel ? "scale-x-100" : "scale-x-0")
                }
              />
            </button>
          );
        })}
      </div>

      <div
        id={`panel-${obra.id}`}
        role="tabpanel"
        aria-labelledby={`tab-${obra.id}`}
        className="grid overflow-hidden border border-white/[0.08] bg-hormigon-850 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]"
      >
        <div key={`txt-${obra.id}`} className="entrada flex flex-col justify-center p-7 sm:p-10 lg:p-12 xl:p-14">
          <h3 className="display text-[clamp(2.2rem,3.6vw,3.4rem)] text-cal">{obra.nombre}</h3>
          <p className="measure mt-5 text-[1.05rem] leading-relaxed text-gris">{obra.bajada}</p>
          <dl className="mt-9">
            {obra.ficha.map(([k, v]) => (
              <div key={k} className="grid grid-cols-[7.5rem_1fr] items-baseline gap-4 border-t border-white/[0.09] py-3.5 last:border-b">
                <dt className="caps text-[0.68rem] text-ambar">{k}</dt>
                <dd className="text-[0.98rem] text-cal">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="relative min-h-[320px] sm:min-h-[440px] lg:min-h-[620px]">
          <Image
            key={obra.foto}
            src={obra.foto}
            alt={obra.alt}
            fill
            sizes="(min-width: 1024px) 58vw, 100vw"
            className="object-cover motion-safe:animate-[luz-rasante_1100ms_var(--ease-out-expo)_both]"
          />
        </div>
      </div>
    </div>
  );
}
