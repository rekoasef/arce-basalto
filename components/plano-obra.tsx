"use client";

import Image from "next/image";
import { useCallback, useRef, useState } from "react";
import { PlanoCasaCerro } from "@/components/plano-lineas";


export function PlanoObra() {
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
        {/* Obra: the built house */}
        <Image
          src="/img/obra-foto.webp"
          alt="Casa del Cerro terminada al anochecer: dos plantas con grandes ventanales iluminados y pileta en primer plano."
          fill
          sizes="(min-width: 1360px) 1296px, 100vw"
          className="object-cover saturate-[0.82]"
          draggable={false}
        />

        {/* Plano: the drawing of the same house, registered on the photo's frame */}
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }} aria-hidden>
          <div className="absolute inset-0 bg-[#1a1d1f]" />
          <Image
            src="/img/obra-foto.webp"
            alt=""
            fill
            sizes="(min-width: 1360px) 1296px, 100vw"
            className="object-cover opacity-[0.12] grayscale"
            draggable={false}
          />
          <div
            className="absolute inset-0 opacity-70"
            style={{
              backgroundImage:
                "linear-gradient(rgb(255 255 255 / 0.045) 1px, transparent 1px), linear-gradient(90deg, rgb(255 255 255 / 0.045) 1px, transparent 1px)",
              backgroundSize: "2.5% 3.75%",
            }}
          />
          <PlanoCasaCerro className="absolute inset-0 h-full w-full" />
          <p className="caps absolute top-4 left-4 text-[0.66rem] text-cal/85 sm:top-6 sm:left-6">
            Plano<span className="max-sm:hidden"> · perspectiva · cotas en m</span>
          </p>
        </div>

        <p className="caps pointer-events-none absolute right-4 bottom-4 text-[0.66rem] text-cal [text-shadow:0_1px_8px_rgb(0_0_0/0.8)] sm:top-6 sm:right-6 sm:bottom-auto">
          Obra<span className="max-sm:hidden"> · entregada 2024</span>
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
          aria-label="Comparar plano y obra terminada"
          aria-valuetext={`${Math.round(pos)}% plano`}
          className="peer absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
          style={{ pointerEvents: "none" }}
        />
        <div className="pointer-events-none absolute inset-0 ring-2 ring-ambar ring-inset opacity-0 peer-focus-visible:opacity-100" />
      </div>

      <figcaption className="mt-4 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 text-[0.9rem] text-gris">
        <span>
          <span className="text-cal">Casa del Cerro</span> · Pilar · 386 m² · Proyecto y obra Arce &amp; Basalto
        </span>
        <span className="caps text-[0.66rem]">Arrastrá la línea o usá las flechas</span>
      </figcaption>
    </figure>
  );
}
