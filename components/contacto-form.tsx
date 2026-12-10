"use client";

import { useState } from "react";
import { ArrowRight, Check, LoaderCircle } from "lucide-react";

type Estado = "editando" | "enviando" | "listo";
type Errores = Partial<Record<"nombre" | "email" | "tipo", string>>;

export function ContactoForm() {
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
    if (!n) err.nombre = "Decinos cómo te llamás.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) err.email = "Revisá el email: falta la @ o el dominio.";
    if (!tipo) err.tipo = "Elegí qué tipo de obra tenés en mente.";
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
        <p className="display mt-6 text-[2rem] text-cal">Gracias, {nombre}.</p>
        <p className="measure mt-3 leading-relaxed text-gris">
          Esto es un sitio de demostración: el formulario no envía datos. En el sitio real, el estudio te escribiría dentro de las 48 horas
          hábiles para coordinar la primera reunión en tu terreno o en el estudio.
        </p>
        <button
          type="button"
          onClick={() => setEstado("editando")}
          className="caps mt-8 text-ambar underline decoration-ambar/40 underline-offset-[0.4em] hover:decoration-ambar"
        >
          Volver al formulario
        </button>
      </div>
    );
  }

  const enviando = estado === "enviando";

  return (
    <form noValidate onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2" aria-describedby="form-nota">
      <Field label="Nombre y apellido" error={errores.nombre} htmlFor="f-nombre">
        <input
          id="f-nombre"
          name="nombre"
          autoComplete="name"
          className="campo"
          aria-invalid={Boolean(errores.nombre)}
          aria-describedby={errores.nombre ? "e-nombre" : undefined}
        />
      </Field>
      <Field label="Email" error={errores.email} htmlFor="f-email">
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
      <Field label="Teléfono (opcional)" htmlFor="f-tel">
        <input id="f-tel" name="telefono" type="tel" autoComplete="tel" inputMode="tel" className="campo" />
      </Field>
      <Field label="Tipo de obra" error={errores.tipo} htmlFor="f-tipo">
        <select
          id="f-tipo"
          name="tipo"
          defaultValue=""
          className="campo"
          aria-invalid={Boolean(errores.tipo)}
          aria-describedby={errores.tipo ? "e-tipo" : undefined}
        >
          <option value="" disabled>
            Elegí una opción
          </option>
          <option>Vivienda nueva</option>
          <option>Reforma o ampliación</option>
          <option>Espacio comercial</option>
          <option>Dirección de obra</option>
        </select>
      </Field>
      <Field label="¿Dónde está el terreno?" htmlFor="f-lugar" wide>
        <input id="f-lugar" name="lugar" placeholder="Barrio o localidad" className="campo" />
      </Field>
      <Field label="Contanos tu idea" htmlFor="f-idea" wide>
        <textarea
          id="f-idea"
          name="idea"
          rows={4}
          placeholder="Cuántos son en la familia, qué te gustaría tener, si ya tenés terreno o planos…"
          className="campo resize-y"
        />
      </Field>
      <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p id="form-nota" className="text-[0.85rem] text-gris">
          Sitio de demostración: no se envía ningún dato.
        </p>
        <button
          type="submit"
          disabled={enviando}
          className="caps inline-flex h-14 items-center justify-center gap-3 bg-ambar px-7 text-hormigon-950 transition-colors duration-200 hover:bg-ambar-claro disabled:cursor-progress disabled:opacity-75"
        >
          {enviando ? (
            <>
              <LoaderCircle className="size-4 animate-spin" aria-hidden /> Enviando
            </>
          ) : (
            <>
              Pedir primera reunión <ArrowRight className="size-4" aria-hidden />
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
