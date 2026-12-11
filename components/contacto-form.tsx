"use client";

import { useState } from "react";
import { ArrowRight, Check, LoaderCircle } from "lucide-react";
import type { Dictionary } from "@/dictionaries";

type Estado = "editando" | "enviando" | "listo";
type Errores = Partial<Record<"nombre" | "email" | "tipo", string>>;

export function ContactoForm({ t }: { t: Dictionary["form"] }) {
  const [estado, setEstado] = useState<Estado>("editando");
  const [errores, setErrores] = useState<Errores>({});
  const [nombre, setNombre] = useState("");

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const n = String(data.get("nombre") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const tipo = String(data.get("tipo") ?? "");
    const err: Errores = {};
    if (!n) err.nombre = t.errores.nombre;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) err.email = t.errores.email;
    if (!tipo) err.tipo = t.errores.tipo;
    setErrores(err);
    if (Object.keys(err).length) {
      const first = Object.keys(err)[0];
      e.currentTarget.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setNombre(n.split(" ")[0]);
    setEstado("enviando");
    window.setTimeout(() => setEstado("listo"), 900);
  }

  if (estado === "listo") {
    return (
      <div role="status" className="entrada border border-ambar/50 bg-hormigon-950/70 p-8 sm:p-10">
        <span className="grid size-12 place-items-center rounded-full bg-ambar text-hormigon-950">
          <Check className="size-6" strokeWidth={2} aria-hidden />
        </span>
        <p className="display mt-6 text-[2rem] text-cal">{t.gracias.replace("{nombre}", nombre)}</p>
        <p className="measure mt-3 leading-relaxed text-gris">
          {t.graciasTexto}
        </p>
        <button
          type="button"
          onClick={() => setEstado("editando")}
          className="caps mt-8 text-ambar underline decoration-ambar/40 underline-offset-[0.4em] hover:decoration-ambar"
        >
          {t.volver}
        </button>
      </div>
    );
  }

  const enviando = estado === "enviando";

  return (
    <form noValidate onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2" aria-describedby="form-nota">
      <Field label={t.nombre} error={errores.nombre} htmlFor="f-nombre">
        <input
          id="f-nombre"
          name="nombre"
          autoComplete="name"
          className="campo"
          aria-invalid={Boolean(errores.nombre)}
          aria-describedby={errores.nombre ? "e-nombre" : undefined}
        />
      </Field>
      <Field label={t.email} error={errores.email} htmlFor="f-email">
        <input
          id="f-email"
          name="email"
          type="email"
          autoComplete="email"
          inputMode="email"
          className="campo"
          aria-invalid={Boolean(errores.email)}
          aria-describedby={errores.email ? "e-email" : undefined}
        />
      </Field>
      <Field label={t.telefono} htmlFor="f-tel">
        <input id="f-tel" name="telefono" type="tel" autoComplete="tel" inputMode="tel" className="campo" />
      </Field>
      <Field label={t.tipo} error={errores.tipo} htmlFor="f-tipo">
        <select
          id="f-tipo"
          name="tipo"
          defaultValue=""
          className="campo"
          aria-invalid={Boolean(errores.tipo)}
          aria-describedby={errores.tipo ? "e-tipo" : undefined}
        >
          <option value="" disabled>
            {t.elegi}
          </option>
          {t.tipos.map((tipo) => (
            <option key={tipo}>{tipo}</option>
          ))}
        </select>
      </Field>
      <Field label={t.lugar} htmlFor="f-lugar" wide>
        <input id="f-lugar" name="lugar" placeholder={t.lugarPlaceholder} className="campo" />
      </Field>
      <Field label={t.idea} htmlFor="f-idea" wide>
        <textarea
          id="f-idea"
          name="idea"
          rows={4}
          placeholder={t.ideaPlaceholder}
          className="campo resize-y"
        />
      </Field>
      <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p id="form-nota" className="text-[0.85rem] text-gris">
          {t.nota}
        </p>
        <button
          type="submit"
          disabled={enviando}
          className="caps inline-flex h-14 items-center justify-center gap-3 bg-ambar px-7 text-hormigon-950 transition-colors duration-200 hover:bg-ambar-claro disabled:cursor-progress disabled:opacity-75"
        >
          {enviando ? (
            <>
              <LoaderCircle className="size-4 animate-spin" aria-hidden /> {t.enviando}
            </>
          ) : (
            <>
              {t.enviar} <ArrowRight className="size-4" aria-hidden />
            </>
          )}
        </button>
      </div>
    </form>
  );
}

function Field({
  label,
  htmlFor,
  error,
  wide,
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  wide?: boolean;
  children: React.ReactNode;
}) {
  const id = htmlFor.replace("f-", "e-");
  return (
    <div className={wide ? "sm:col-span-2" : ""}>
      <label htmlFor={htmlFor} className="mb-2 block text-[0.9rem] text-cal/85">
        {label}
      </label>
      {children}
      {error && (
        <p id={id} className="mt-2 text-[0.85rem] text-[#f0a08c]">
          {error}
        </p>
      )}
    </div>
  );
}
