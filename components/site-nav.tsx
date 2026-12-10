"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { href: "#obras", label: "Obras" },
  { href: "#servicios", label: "Servicios" },
  { href: "#estudio", label: "Estudio" },
  { href: "#proceso", label: "Proceso" },
];

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`display whitespace-nowrap text-[1.55rem] leading-none tracking-[-0.015em] ${className}`}>
      Arce <span className="text-ambar">&amp;</span> Basalto
    </span>
  );
}

export function SiteNav() {
  const [solid, setSolid] = useState(false);
  const [active, setActive] = useState<string>("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const sections = links
      .map((l) => document.querySelector<HTMLElement>(l.href))
      .filter((el): el is HTMLElement => Boolean(el));
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(`#${e.target.id}`);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={
        "fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-500 ease-out-expo " +
        (solid || open
          ? "border-white/[0.07] bg-hormigon-900/88 backdrop-blur-md"
          : "border-transparent bg-transparent")
      }
    >
      <nav aria-label="Principal" className="mx-auto flex h-[4.5rem] max-w-[1360px] items-center justify-between px-5 sm:px-8">
        <a href="#inicio" className="text-cal no-underline" aria-label="Arce & Basalto, inicio">
          <Logo />
        </a>

        <div className="hidden items-center gap-10 md:flex">
          <ul className="flex items-center gap-8">
            {links.map((l) => {
              const isActive = active === l.href;
              return (
                <li key={l.href}>
                  <a
                    href={l.href}
                    aria-current={isActive ? "location" : undefined}
                    className={
                      "relative py-2 text-[0.94rem] no-underline transition-colors duration-200 " +
                      (isActive ? "text-cal" : "text-cal/72 hover:text-cal")
                    }
                  >
                    {l.label}
                    <span
                      aria-hidden
                      className={
                        "absolute inset-x-0 -bottom-0.5 h-[2px] origin-left bg-ambar transition-transform duration-500 ease-out-expo " +
                        (isActive ? "scale-x-100" : "scale-x-0")
                      }
                    />
                  </a>
                </li>
              );
            })}
          </ul>
          <a
            href="#contacto"
            className="caps bg-ambar px-5 py-3 text-hormigon-950 no-underline transition-colors duration-200 hover:bg-ambar-claro"
          >
            Contacto
          </a>
        </div>

        <button
          type="button"
          className="grid size-11 place-items-center text-cal md:hidden"
          aria-expanded={open}
          aria-controls="menu-movil"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-6" strokeWidth={1.5} /> : <Menu className="size-6" strokeWidth={1.5} />}
        </button>
      </nav>

      <div
        id="menu-movil"
        hidden={!open}
        className="encofrado h-[calc(100dvh-4.5rem)] border-t border-white/[0.07] px-5 pt-8 md:hidden"
      >
        <ul className="flex flex-col">
          {links.map((l) => (
            <li key={l.href} className="border-b border-white/[0.08]">
              <a href={l.href} onClick={() => setOpen(false)} className="display block py-5 text-[2rem] text-cal no-underline">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#contacto"
          onClick={() => setOpen(false)}
          className="caps mt-8 flex h-14 items-center justify-center bg-ambar text-hormigon-950 no-underline"
        >
          Agendá una primera reunión
        </a>
      </div>
    </header>
  );
}
