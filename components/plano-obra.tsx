"use client";

import Image from "next/image";
import { useCallback, useRef, useState } from "react";
import { PlanoFachadaLomas } from "@/components/plano-fachada";
import type { Dictionary } from "@/dictionaries";

export function PlanoObra({ t, decimal }: { t: Dictionary["planoObra"]; decimal: string }) {
  const [pos, setPos] = useState(52);
  const frame = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const moveTo = useCallback((clientX: number) => {
    const r = frame.current?.getBoundingClientRect();
    if (!r) return;
    const p = ((clientX - r.left) / r.width) * 100;
    setPos(Math.min(100, Math.max(0, p)));
  }, []);

  return (
    <figure className="relative">
      <div
        ref={frame}
        className="relative aspect-[3/2] w-full cursor-ew-resize touch-pan-y select-none overflow-hidden bg-hormigon-950 max-sm:aspect-[4/5]"
        onPointerDown={(e) => {
          dragging.current = true;
          (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
          moveTo(e.clientX);
        }}
        onPointerMove={(e) => dragging.current && moveTo(e.clientX)}
        onPointerUp={() => (dragging.current = false)}
        onPointerCancel={() => (dragging.current = false)}
      >
        {/* Obra: the built house, photographed straight on */}
        <Image
          src="/img/hero-casa-lomas.webp"
          alt={t.alt}
          fill
          sizes="(min-width: 1360px) 1296px, 100vw"
          className="object-cover"
          draggable={false}
        />

        {/* Plano: the architect's sheet of the same facade, registered on the photo's frame */}
        <div className="absolute inset-0 bg-[#f3f0ea]" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }} aria-hidden>
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "linear-gradient(rgb(36 34 31 / 0.045) 1px, transparent 1px), linear-gradient(90deg, rgb(36 34 31 / 0.045) 1px, transparent 1px)",
              backgroundSize: "2.5% 3.75%",
            }}
          />
          <PlanoFachadaLomas titulo={t.tituloLamina} nota={t.notaLamina} decimal={decimal} className="absolute inset-0 h-full w-full" />
          {/* sheet frame */}
          <div className="pointer-events-none absolute inset-2.5 border border-[#24221f]/70 sm:inset-4" />

          {/* Title block */}
          <div className="absolute bottom-2.5 left-2.5 grid w-[10.5rem] grid-cols-[1fr_auto] border border-[#24221f]/70 bg-[#f3f0ea] text-[#24221f] sm:bottom-4 sm:left-4 sm:w-[19rem]">
            <div className="col-span-2 border-b border-[#24221f]/40 px-3 py-2">
              <p className="display text-[0.95rem] leading-none sm:text-[1.05rem]">
                Arce <span className="text-ambar-hondo">&amp;</span> Basalto
              </p>
              <p className="caps mt-1 text-[0.55rem] tracking-[0.14em] text-[#6a645b] max-sm:hidden">{t.marca}</p>
            </div>
            <div className="border-r border-b border-[#24221f]/40 px-3 py-1.5 max-sm:hidden">
              <p className="caps text-[0.5rem] text-[#6a645b]">{t.obra}</p>
              <p className="text-[0.78rem] leading-tight">Casa Las Lomas · San Isidro</p>
            </div>
            <div className="border-[#24221f]/40 px-3 py-1.5 max-sm:border-r sm:border-b">
              <p className="caps text-[0.5rem] text-[#6a645b]">{t.lamina}</p>
              <p className="tabular text-[0.78rem] leading-tight font-semibold">A-04</p>
            </div>
            <div className="border-r border-[#24221f]/40 px-3 py-1.5 max-sm:hidden">
              <p className="caps text-[0.5rem] text-[#6a645b]">{t.plano}</p>
              <p className="text-[0.78rem] leading-tight">{t.vista}</p>
            </div>
            <div className="px-3 py-1.5">
              <p className="caps text-[0.5rem] text-[#6a645b]">{t.escala}</p>
              <p className="tabular text-[0.78rem] leading-tight">1:100</p>
            </div>
          </div>
        </div>

        <p className="caps pointer-events-none absolute top-4 right-4 text-[0.66rem] text-cal [text-shadow:0_1px_8px_rgb(0_0_0/0.8)] sm:top-6 sm:right-6">
          {t.etiqueta}
          <span className="max-sm:hidden">{t.entregada}</span>
        </p>

        {/* The divider */}
        <div className="pointer-events-none absolute inset-y-0 w-px bg-ambar" style={{ left: `${pos}%` }} aria-hidden>
          <div className="absolute top-1/2 left-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-ambar bg-hormigon-950/85 text-ambar backdrop-blur-sm">
            <svg width="22" height="12" viewBox="0 0 22 12" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M6 1 1 6l5 5M16 1l5 5-5 5M1 6h20" />
            </svg>
          </div>
        </div>

        <input
          type="range"
          min={0}
          max={100}
          step={1}
          value={Math.round(pos)}
          onChange={(e) => setPos(Number(e.target.value))}
          aria-label={t.rango}
          aria-valuetext={t.rangoValor.replace("{n}", String(Math.round(pos)))}
          className="peer absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
          style={{ pointerEvents: "none" }}
        />
        <div className="pointer-events-none absolute inset-0 ring-2 ring-ambar ring-inset opacity-0 peer-focus-visible:opacity-100" />
      </div>

      <figcaption className="mt-4 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 text-[0.9rem] text-gris">
        <span>
          <span className="text-cal">Casa Las Lomas</span>
          {t.pie}
        </span>
        <span className="caps text-[0.66rem]">{t.ayuda}</span>
      </figcaption>
    </figure>
  );
}
