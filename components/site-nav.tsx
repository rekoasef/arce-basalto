"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import type { Dictionary } from "@/dictionaries";
import { LOCALE_COOKIE, localeNames, localeTags, locales, type Locale } from "@/lib/i18n";

const anchors = ["#obras", "#servicios", "#estudio", "#proceso"] as const;

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`display whitespace-nowrap text-[1.55rem] leading-none tracking-[-0.015em] ${className}`}>
      Arce <span className="text-ambar">&amp;</span> Basalto
    </span>
  );
}

export function SiteNav({ lang, t }: { lang: Locale; t: Dictionary["nav"] }) {
  const links = anchors.map((href) => ({ href, label: t.links[href.slice(1) as keyof typeof t.links] }));
  const [solid, setSolid] = useState(false);
  const [active, setActive] = useState<string>("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const sections = anchors
      .map((href) => document.querySelector<HTMLElement>(href))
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
      <nav aria-label={t.aria} className="mx-auto flex h-[4.5rem] max-w-[1360px] items-center justify-between px-5 sm:px-8">
        <a href="#inicio" className="text-cal no-underline" aria-label={t.home}>
          <Logo />
        </a>

        <div className="hidden items-center gap-10 lg:flex">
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
            {t.contacto}
          </a>
          <Idiomas lang={lang} label={t.idioma} hash={active} />
        </div>

        <button
          type="button"
          className="grid size-11 place-items-center text-cal lg:hidden"
          aria-expanded={open}
          aria-controls="menu-movil"
          aria-label={open ? t.cerrar : t.abrir}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-6" strokeWidth={1.5} /> : <Menu className="size-6" strokeWidth={1.5} />}
        </button>
      </nav>

      <div
        id="menu-movil"
        hidden={!open}
        className="encofrado h-[calc(100dvh-4.5rem)] border-t border-white/[0.07] px-5 pt-8 lg:hidden"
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
          {t.cta}
        </a>
        <Idiomas lang={lang} label={t.idioma} hash={active} className="mt-8 justify-center" />
      </div>
    </header>
  );
}

/*
 * ES · EN · IT. Each link keeps the section in view, and remembers the choice
 * in a cookie so the proxy sends the visitor straight to it next time.
 */
function Idiomas({ lang, label, hash, className = "" }: { lang: Locale; label: string; hash: string; className?: string }) {
  return (
    <ul aria-label={label} className={`flex items-center ${className}`}>
      {locales.map((l, i) => {
        const current = l === lang;
        return (
          <li key={l} className="flex items-center">
            {i > 0 && (
              <span aria-hidden className="mx-1.5 text-cal/30">
                ·
              </span>
            )}
            <a
              href={`/${l}${hash}`}
              hrefLang={localeTags[l]}
              lang={localeTags[l]}
              aria-label={localeNames[l]}
              aria-current={current ? "true" : undefined}
              onClick={() => {
                document.cookie = `${LOCALE_COOKIE}=${l}; path=/; max-age=31536000; samesite=lax`;
              }}
              className={
                "caps relative inline-grid min-h-11 min-w-8 place-items-center text-[0.72rem] no-underline transition-colors duration-200 " +
                (current ? "text-cal" : "text-cal/55 hover:text-cal")
              }
            >
              {l.toUpperCase()}
              <span
                aria-hidden
                className={
                  "absolute inset-x-1.5 bottom-2 h-[2px] origin-left bg-ambar transition-transform duration-500 ease-out-expo " +
                  (current ? "scale-x-100" : "scale-x-0")
                }
              />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
