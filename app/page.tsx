import Image from "next/image";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Building2,
  ClipboardCheck,
  Compass,
  FileSignature,
  HardHat,
  Home,
  KeyRound,
  MessagesSquare,
  Ruler,
  ShieldCheck,
  Hammer,
  type LucideIcon,
} from "lucide-react";
import { SiteNav, Logo } from "@/components/site-nav";
import { PlanoObra } from "@/components/plano-obra";
import { PlanoCasaLomas } from "@/components/plano-lineas";
import { ObraDestacada } from "@/components/obra-destacada";
import { ContactoForm } from "@/components/contacto-form";

const shell = "mx-auto w-full max-w-[1360px] px-5 sm:px-8";

/* ---------- content ---------- */

const pilares: { icon: LucideIcon; titulo: string; texto: string }[] = [
  {
    icon: HardHat,
    titulo: "Un solo responsable",
    texto: "Diseño, permisos, obra y garantía con el mismo equipo. Nadie se pasa la pelota.",
  },
  {
    icon: ShieldCheck,
    titulo: "Precio cerrado por etapa",
    texto: "Presupuesto por rubro antes de arrancar cada etapa. Sin sorpresas a mitad de obra.",
  },
  {
    icon: Ruler,
    titulo: "Informe cada viernes",
    texto: "Fotos, avance y gastos de la semana, para seguir tu casa sin pisar el barro.",
  },
];

const servicios: { icon: LucideIcon; titulo: string; texto: string }[] = [
  { icon: Home, titulo: "Vivienda nueva", texto: "Casas de hormigón, ladrillo y madera, desde el terreno vacío." },
  { icon: Hammer, titulo: "Reformas y ampliaciones", texto: "Sumamos metros y renovamos casas habitadas, por etapas." },
  { icon: Building2, titulo: "Espacios comerciales", texto: "Oficinas, locales y consultorios con plazos cortos." },
  { icon: ClipboardCheck, titulo: "Dirección de obra", texto: "¿Ya tenés proyecto? Lo construimos o lo dirigimos." },
];

type Estado = "Entregada" | "En obra" | "En proyecto";
const indice: { obra: string; tipo: string; lugar: string; m2: number; anio: number; estado: Estado; foto: string }[] = [
  { obra: "Casa Las Lomas", tipo: "Vivienda nueva", lugar: "San Isidro", m2: 412, anio: 2025, estado: "Entregada", foto: "/img/hero-casa-lomas.webp" },
  { obra: "Oficinas Puerto", tipo: "Espacio comercial", lugar: "Rosario", m2: 640, anio: 2025, estado: "Entregada", foto: "/img/oficinas.webp" },
  { obra: "Casa del Cerro", tipo: "Vivienda nueva", lugar: "Pilar", m2: 386, anio: 2024, estado: "Entregada", foto: "/img/obra-foto.webp" },
  { obra: "Casa del Lago", tipo: "Vivienda nueva", lugar: "Nordelta", m2: 520, anio: 2024, estado: "Entregada", foto: "/img/villa-pileta.webp" },
  { obra: "Casa Arce", tipo: "Vivienda nueva", lugar: "Benavídez", m2: 238, anio: 2026, estado: "En obra", foto: "/img/casa-madera.webp" },
  { obra: "Casa Muro", tipo: "Reforma y ampliación", lugar: "Vicente López", m2: 190, anio: 2026, estado: "En obra", foto: "/img/muro-hormigon.webp" },
  { obra: "Casa Patio", tipo: "Vivienda nueva", lugar: "Escobar", m2: 305, anio: 2027, estado: "En proyecto", foto: "/img/casa-hormigon.webp" },
];

const cifras: [string, string][] = [
  ["140+", "Obras entregadas"],
  ["18", "Años de oficio"],
  ["35", "Personas en equipo propio"],
  ["10", "Años de garantía estructural"],
];

const pasos: { icon: LucideIcon; titulo: string; texto: string }[] = [
  {
    icon: MessagesSquare,
    titulo: "Primera reunión",
    texto: "En tu terreno o en el estudio: qué necesitás, cuánto querés invertir y en qué plazo. Sin costo.",
  },
  {
    icon: Compass,
    titulo: "Anteproyecto",
    texto: "Croquis, modelo 3D y un primer presupuesto por rubro para decidir con números reales.",
  },
  {
    icon: FileSignature,
    titulo: "Proyecto y permisos",
    texto: "Planos completos, cómputo y precio cerrado por etapa. Gestionamos los permisos municipales.",
  },
  {
    icon: HardHat,
    titulo: "Obra",
    texto: "Cuadrillas propias, un director de obra asignado y el informe con fotos cada viernes.",
  },
  {
    icon: KeyRound,
    titulo: "Entrega y garantía",
    texto: "Planos conforme a obra, manual de la casa y diez años de garantía estructural.",
  },
];

/* ---------- page ---------- */

export default function Page() {
  return (
    <>
      <SiteNav />
      <main>
        {/* ===== Hero ===== */}
        <section id="inicio" className="corte-abajo encofrado relative isolate z-10 min-h-[100svh] overflow-hidden">
          {/* The built house, right two-thirds, with its plan registered on top */}
          <div className="absolute inset-x-0 top-0 -z-10 h-[58svh] [mask-image:linear-gradient(0deg,transparent_0%,black_42%)] lg:inset-y-0 lg:left-[42%] lg:h-auto lg:[mask-image:linear-gradient(90deg,transparent_0%,rgb(0_0_0/0.6)_12%,black_32%)]">
            <Image
              src="/img/hero-casa-lomas.webp"
              alt="Casa Las Lomas al anochecer: volúmenes de hormigón y vidrio con el interior iluminado sobre un jardín."
              fill
              priority
              sizes="(min-width: 1024px) 58vw, 100vw"
              className="object-cover"
            />
            <PlanoCasaLomas className="absolute inset-0 h-full w-full" />
            <div
              aria-hidden
              className="absolute inset-0 bg-[linear-gradient(180deg,rgb(29_28_26/0.5)_0%,transparent_22%)] lg:bg-[linear-gradient(180deg,rgb(29_28_26/0.5)_0%,transparent_22%),linear-gradient(0deg,rgb(29_28_26/0.7)_0%,transparent_30%)]"
            />
            {/* Corner readouts */}
            <p className="caps pointer-events-none absolute top-24 right-5 hidden text-[0.64rem] text-cal/80 sm:right-8 lg:block">
              Vista frontal · cotas en m
            </p>
          </div>

          <div className={`${shell} flex min-h-[100svh] flex-col justify-end pt-[calc(58svh-6rem)] pb-[calc(4.5vw+3.5rem)] lg:justify-center lg:pt-28 lg:pb-[calc(4.5vw+4.5rem)]`}>
            <div className="entrada max-w-[33rem]">
              <h1 className="display text-[clamp(2.6rem,4.8vw,4.6rem)] text-cal">
                Arquitectura que se construye <em>tal como se dibujó.</em>
              </h1>
              <p className="measure mt-7 max-w-[30rem] text-[clamp(1.05rem,1.3vw,1.2rem)] leading-relaxed text-cal/85">
                Proyectamos y construimos casas y espacios de trabajo llave en mano. El mismo equipo que dibuja tu casa la dirige en obra,
                hasta la entrega de llaves.
              </p>
              <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
                <a
                  href="#contacto"
                  className="group caps inline-flex h-14 items-center gap-3 bg-ambar px-5 text-hormigon-950 no-underline transition-colors duration-200 hover:bg-ambar-claro sm:px-7"
                >
                  Agendá una primera reunión
                  <ArrowRight className="size-4 transition-transform duration-300 ease-out-expo group-hover:translate-x-1" aria-hidden />
                </a>
                <a href="#obras" className="caps text-cal underline decoration-cal/35 underline-offset-[0.5em] hover:decoration-ambar">
                  Ver obras
                </a>
              </div>
            </div>
          </div>

          {/* Plan readout, bottom right corner */}
          <div className="pointer-events-none absolute right-5 bottom-[calc(4.5vw+1.75rem)] hidden w-[17rem] text-cal/80 sm:right-8 lg:block">
            <div className="cota mb-3 text-ambar" />
            <p className="caps text-[0.64rem]">Casa Las Lomas · San Isidro</p>
            <p className="tabular mt-1 text-[0.85rem] text-cal/70">412 m² · Proyecto y obra · 2025</p>
          </div>
        </section>

        {/* ===== Pillars ===== */}
        <section aria-label="Cómo trabajamos, en tres ideas" className="encofrado -mt-[4.5vw] pt-[calc(4.5vw+4.5rem)] pb-20 sm:pb-24">
          <ul className={`${shell} grid gap-12 md:grid-cols-3 md:gap-0`}>
            {pilares.map(({ icon: Icon, titulo, texto }, i) => (
              <li
                key={titulo}
                className={"asoma flex flex-col items-center px-6 text-center lg:px-10 " + (i > 0 ? "md:border-l md:border-white/[0.08]" : "")}
              >
                <Icon className="size-9 text-cal" strokeWidth={1.1} aria-hidden />
                <span className="mt-4 h-[2px] w-10 bg-ambar" aria-hidden />
                <h2 className="caps mt-5 text-[0.82rem] text-cal">{titulo}</h2>
                <p className="mt-3 max-w-[19rem] text-[0.98rem] leading-relaxed text-gris">{texto}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* ===== Plano / Obra (signature) ===== */}
        <section aria-labelledby="t-plano" className="encofrado pb-28 sm:pb-36">
          <div className={shell}>
            <div className="mb-12 grid gap-6 lg:mb-16 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end">
              <h2 id="t-plano" className="display asoma text-[clamp(2.4rem,4.6vw,4.2rem)] text-cal">
                Lo que dibujamos es <em>lo que entregamos.</em>
              </h2>
              <p className="measure asoma text-[1.05rem] leading-relaxed text-gris lg:pb-2">
                Mové la línea: de un lado, la lámina de fachada de la Casa Las Lomas tal como salió del estudio; del otro, la casa
                terminada. Calzan porque los arquitectos que la dibujaron estuvieron en la obra todos los días.
              </p>
            </div>
            <PlanoObra />
          </div>
        </section>

        {/* ===== Servicios ===== */}
        <section id="servicios" aria-labelledby="t-servicios" className="corte-arriba relative isolate -mt-[4.5vw] overflow-hidden bg-hormigon-950">
          <Image
            src="/img/servicios-fachada.webp"
            alt=""
            fill
            sizes="100vw"
            className="-z-10 object-cover object-[70%_50%]"
          />
          <div
            aria-hidden
            className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgb(21_20_19/0.94)_0%,rgb(21_20_19/0.82)_38%,rgb(21_20_19/0.35)_70%,rgb(21_20_19/0.2)_100%),linear-gradient(0deg,rgb(21_20_19/0.85)_0%,transparent_45%)]"
          />
          <div className={`${shell} pt-[calc(4.5vw+7rem)] pb-24 sm:pb-28`}>
            <h2 id="t-servicios" className="display asoma max-w-[14ch] text-[clamp(2.6rem,5vw,4.6rem)] text-cal">
              Del primer croquis a la entrega de llaves.
            </h2>
            <p className="measure asoma mt-6 max-w-[34rem] text-[1.05rem] leading-relaxed text-cal/80">
              Un estudio de arquitectura y una constructora en el mismo equipo. Trabajamos en Zona Norte, CABA y alrededores.
            </p>
            <ul className="mt-16 grid gap-4 sm:grid-cols-2 lg:mt-24 lg:grid-cols-4">
              {servicios.map(({ icon: Icon, titulo, texto }) => (
                <li key={titulo} className="asoma">
                  <a
                    href="#contacto"
                    className="group flex h-full flex-col border border-white/[0.16] bg-hormigon-900/70 p-6 text-cal no-underline backdrop-blur-[6px] transition-[border-color,background-color] duration-300 hover:border-ambar/70 hover:bg-hormigon-900/90 sm:p-7"
                  >
                    <Icon className="size-8 text-ambar" strokeWidth={1.2} aria-hidden />
                    <h3 className="mt-6 text-[1.2rem] leading-snug font-medium">{titulo}</h3>
                    <p className="mt-2 flex-1 text-[0.95rem] leading-relaxed text-gris">{texto}</p>
                    <ArrowRight
                      className="mt-6 size-5 text-cal/80 transition-[transform,color] duration-300 ease-out-expo group-hover:translate-x-1.5 group-hover:text-ambar"
                      strokeWidth={1.4}
                      aria-hidden
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ===== Obras ===== */}
        <section id="obras" aria-labelledby="t-obras" className="encofrado py-28 sm:py-36">
          <div className={shell}>
            <h2 id="t-obras" className="display asoma mb-12 text-[clamp(2.4rem,4.6vw,4.2rem)] text-cal">
              Obras que ya tienen <em>quien las habite.</em>
            </h2>
            <ObraDestacada />

            {/* Index of works: fixed columns, state restyles the row */}
            <div className="mt-24 sm:mt-32">
              <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
                <h3 className="display text-[clamp(1.8rem,2.6vw,2.4rem)] text-cal">Índice de obras</h3>
                <p className="flex items-center gap-5 text-[0.85rem] text-gris">
                  <EstadoChip estado="Entregada" /> <EstadoChip estado="En obra" /> <EstadoChip estado="En proyecto" />
                </p>
              </div>
              <table className="w-full border-collapse text-left">
                <caption className="sr-only">Obras recientes del estudio con tipo, ubicación, superficie, año y estado</caption>
                <thead>
                  <tr className="caps border-b border-white/[0.14] text-[0.66rem] text-gris">
                    <th scope="col" className="py-3 pr-4 font-semibold">Obra</th>
                    <th scope="col" className="hidden py-3 pr-4 font-semibold md:table-cell">Tipo</th>
                    <th scope="col" className="hidden py-3 pr-4 font-semibold sm:table-cell">Ubicación</th>
                    <th scope="col" className="py-3 pr-4 text-right font-semibold">m²</th>
                    <th scope="col" className="hidden py-3 pr-4 text-right font-semibold sm:table-cell">Año</th>
                    <th scope="col" className="py-3 text-right font-semibold">Estado</th>
                  </tr>
                </thead>
                <tbody>
                  {indice.map((r) => (
                    <tr
                      key={r.obra}
                      className={
                        "group relative border-b border-white/[0.08] transition-colors duration-200 hover:bg-white/[0.03] " +
                        (r.estado === "En proyecto" ? "text-gris" : "text-cal")
                      }
                    >
                      <th scope="row" className="py-5 pr-4 font-normal">
                        <span className="display text-[1.3rem] sm:text-[1.5rem]">{r.obra}</span>
                        <span className="mt-1 block text-[0.85rem] text-gris md:hidden">{r.tipo}</span>
                        {/* Hover preview, desktop only */}
                        <span className="pointer-events-none absolute top-1/2 right-[24%] z-10 hidden aspect-[4/3] w-56 -translate-y-1/2 overflow-hidden opacity-0 shadow-[0_24px_48px_-16px_rgb(0_0_0/0.7)] transition-[opacity,transform] duration-300 ease-out-expo group-hover:-translate-y-[54%] group-hover:opacity-100 lg:block">
                          <Image src={r.foto} alt="" fill sizes="224px" className="object-cover" />
                        </span>
                      </th>
                      <td className="hidden py-5 pr-4 text-[0.98rem] md:table-cell">{r.tipo}</td>
                      <td className="hidden py-5 pr-4 text-[0.98rem] sm:table-cell">{r.lugar}</td>
                      <td className="tabular py-5 pr-4 text-right text-[0.98rem]">{r.m2}</td>
                      <td className="tabular hidden py-5 pr-4 text-right text-[0.98rem] sm:table-cell">{r.anio}</td>
                      <td className="py-5 text-right">
                        <EstadoChip estado={r.estado} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* ===== Estudio: collage + figures (daylight slab) ===== */}
        <section id="estudio" aria-labelledby="t-estudio" className="on-losa encofrado-losa corte-arriba -mt-[4.5vw] pt-[calc(4.5vw+6rem)] pb-24 text-tinta sm:pb-32">
          <div className={`${shell} grid gap-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16`}>
            <div className="flex flex-col justify-center">
              <h2 id="t-estudio" className="display asoma text-[clamp(2.6rem,5vw,4.6rem)]">
                Oficio de obra, <em>mirada de arquitecto.</em>
              </h2>
              <p className="measure asoma mt-7 text-[1.08rem] leading-relaxed text-tinta-2">
                Somos arquitectos, maestros mayores de obra y cuadrillas propias. Nos sentamos con vos en el terreno, dibujamos con vos en el
                estudio y estamos en la obra todos los días, hasta que te damos las llaves.
              </p>
              <a
                href="#proceso"
                className="group asoma mt-10 grid size-32 place-items-center rounded-full bg-ambar-hondo text-center text-losa no-underline ring-1 ring-ambar-hondo/40 ring-offset-[6px] ring-offset-losa transition-colors duration-300 hover:bg-tinta"
              >
                <span className="caps flex flex-col items-center gap-1.5 text-[0.66rem] leading-tight">
                  Ver el
                  <br />
                  proceso
                  <ArrowDown className="size-4 transition-transform duration-300 ease-out-expo group-hover:translate-y-1" aria-hidden />
                </span>
              </a>
            </div>

            {/* Collage */}
            <div className="grid grid-cols-6 grid-rows-[repeat(6,minmax(0,1fr))] gap-2.5 sm:gap-3 aspect-[6/5]">
              <CollagePhoto src="/img/entramado-atardecer.webp" alt="Casas con estructura de madera en construcción al atardecer." className="col-span-4 row-span-3" />
              <CollagePhoto src="/img/estructura-atardecer.webp" alt="Estructura de hormigón de varios pisos iluminada por el sol bajo." className="col-span-2 row-span-4" />
              <CollagePhoto src="/img/manos-plano.webp" alt="Manos trazando un plano con regla y escuadra." className="col-span-2 row-span-3" />
              <CollagePhoto src="/img/croquis.webp" alt="Croquis a lápiz de una casa sobre papel." className="col-span-2 row-span-3" />
              <CollagePhoto src="/img/entramado-madera.webp" alt="Entramado de vigas de madera visto desde abajo." className="col-span-2 row-span-2" />
            </div>
          </div>

          <dl className={`${shell} mt-20 grid grid-cols-2 gap-y-12 sm:mt-28 lg:grid-cols-4`}>
            {cifras.map(([n, label], i) => (
              <div key={label} className={"asoma flex flex-col items-center px-4 text-center " + (i % 2 ? "border-l border-tinta/15 " : "") + (i === 2 ? "lg:border-l lg:border-tinta/15" : "")}>
                <dt className="caps order-2 mt-3 max-w-[11rem] text-[0.68rem] leading-snug text-tinta-2">{label}</dt>
                <dd className="display tabular order-1 text-[clamp(2.8rem,4.6vw,4.2rem)] text-ambar-hondo">{n}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* ===== Proceso ===== */}
        <section id="proceso" aria-labelledby="t-proceso" className="on-losa bg-losa-2 py-24 text-tinta sm:py-32">
          <div className={`${shell} grid gap-14 lg:grid-cols-[minmax(0,6fr)_minmax(0,6fr)] lg:items-center lg:gap-20`}>
            {/* Image split by a plan grid */}
            <div className="barrido relative aspect-[4/5] overflow-hidden bg-losa-3 sm:aspect-[5/5]">
              <Image
                src="/img/ingeniero-plano.webp"
                alt="Director de obra con casco revisando un plano de planta apoyado contra una columna de hormigón."
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover object-[70%_50%]"
              />
              <div aria-hidden className="absolute inset-0 grid grid-cols-3 grid-rows-4">
                {Array.from({ length: 12 }).map((_, i) => (
                  <span key={i} className="border-[5px] border-losa-2 [margin:-2.5px]" />
                ))}
              </div>
              <div aria-hidden className="absolute inset-0 border-[5px] border-losa-2" />
            </div>

            <div>
              <h2 id="t-proceso" className="display asoma text-[clamp(2.4rem,4.4vw,4rem)]">
                Cinco pasos, <em>un solo equipo.</em>
              </h2>
              <ol className="mt-10">
                {pasos.map(({ icon: Icon, titulo, texto }, i) => (
                  <li key={titulo} className="asoma grid grid-cols-[3.5rem_1fr] gap-5 border-t border-tinta/15 py-6 last:border-b">
                    <span className="relative grid size-14 place-items-center rounded-full bg-ambar-hondo text-losa">
                      <Icon className="size-6" strokeWidth={1.4} aria-hidden />
                      <span className="tabular absolute -top-1 -right-1 grid size-6 place-items-center rounded-full bg-tinta text-[0.7rem] font-semibold text-losa">
                        {i + 1}
                      </span>
                    </span>
                    <div>
                      <h3 className="text-[1.15rem] font-semibold">{titulo}</h3>
                      <p className="mt-1.5 text-[0.98rem] leading-relaxed text-tinta-2">{texto}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* ===== Contacto ===== */}
        <section id="contacto" aria-labelledby="t-contacto" className="encofrado py-28 sm:py-36">
          <div className={`${shell} grid gap-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20`}>
            <div>
              <h2 id="t-contacto" className="display asoma text-[clamp(2.6rem,5vw,4.6rem)] text-cal">
                Contanos qué querés <em>construir.</em>
              </h2>
              <p className="measure asoma mt-6 text-[1.05rem] leading-relaxed text-gris">
                La primera reunión no tiene costo. Vamos a tu terreno o venís al estudio, y salís con una idea clara de plazos y de cuánto
                cuesta lo que imaginás.
              </p>
              <dl className="mt-10">
                {[
                  ["Estudio", "Martínez, Buenos Aires"],
                  ["Teléfono", "+54 11 5555-0142"],
                  ["Email", "hola@arcebasalto.example"],
                  ["Horario", "Lunes a viernes, 9 a 18 h"],
                ].map(([k, v]) => (
                  <div key={k} className="grid grid-cols-[7.5rem_1fr] items-baseline gap-4 border-t border-white/[0.09] py-3.5 last:border-b">
                    <dt className="caps text-[0.68rem] text-ambar">{k}</dt>
                    <dd className="tabular text-[0.98rem] text-cal">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="border border-white/[0.09] bg-hormigon-850/80 p-6 sm:p-10">
              <ContactoForm />
            </div>
          </div>
        </section>

        {/* ===== Closing band ===== */}
        <section aria-label="Cierre" className="corte-arriba relative isolate -mt-[4.5vw] overflow-hidden bg-hormigon-950">
          <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-[62%] lg:inset-y-0 lg:left-[38%] lg:h-auto">
            <Image src="/img/albanil-atardecer.webp" alt="" fill sizes="(min-width: 1024px) 62vw, 100vw" className="object-cover object-[50%_60%]" />
            <div className="absolute inset-0 bg-[linear-gradient(0deg,#151413_0%,rgb(21_20_19/0.4)_35%,transparent_60%)] lg:bg-[linear-gradient(90deg,#151413_0%,rgb(21_20_19/0.6)_14%,transparent_32%)]" />
          </div>
          <div className={`${shell} flex min-h-[34rem] flex-col justify-end gap-10 pt-[calc(4.5vw+6rem)] pb-16 sm:min-h-[38rem] lg:flex-row lg:items-end lg:justify-between`}>
            <div>
              <span className="mb-6 block h-[2px] w-14 bg-ambar" aria-hidden />
              <p className="display text-[clamp(2.4rem,4.4vw,4.2rem)] text-cal">
                Construimos mejor,
                <br />
                <em>desde los cimientos.</em>
              </p>
              <p className="caps mt-8 text-[0.72rem] tracking-[0.3em] text-cal/85">Calidad · Oficio · Palabra</p>
            </div>
          </div>
        </section>
      </main>

      {/* ===== Footer ===== */}
      <footer className="bg-hormigon-950 pt-16 pb-10 text-gris">
        <div className={`${shell} grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]`}>
          <div>
            <Logo className="text-cal" />
            <p className="mt-4 max-w-[26rem] text-[0.92rem] leading-relaxed">
              Arquitectura y construcción llave en mano. Proyecto, permisos, obra y garantía con un solo equipo.
            </p>
          </div>
          <nav aria-label="Pie de página">
            <ul className="space-y-2.5 text-[0.95rem]">
              {[
                ["#obras", "Obras"],
                ["#servicios", "Servicios"],
                ["#estudio", "Estudio"],
                ["#proceso", "Proceso"],
                ["#contacto", "Contacto"],
              ].map(([href, label]) => (
                <li key={href}>
                  <a href={href} className="text-cal/85 no-underline hover:text-ambar">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="text-[0.92rem] leading-relaxed">
            <p>Martínez, Buenos Aires</p>
            <p className="tabular">+54 11 5555-0142</p>
            <a href="#contacto" className="mt-4 inline-flex items-center gap-1.5 text-ambar no-underline hover:text-ambar-claro">
              Agendá una primera reunión <ArrowUpRight className="size-4" aria-hidden />
            </a>
          </div>
        </div>
        <div className={`${shell} mt-14 border-t border-white/[0.08] pt-6 text-[0.8rem] leading-relaxed text-gris/90`}>
          <p>
            Sitio de demostración. Arce &amp; Basalto es una marca ficticia: obras, cifras, datos de contacto y textos son ilustrativos.
            Fotografías de Pexels (licencia Pexels); la lámina de fachada de la Casa Las Lomas es un dibujo ilustrativo hecho sobre su foto.
          </p>
        </div>
      </footer>
    </>
  );
}

/* ---------- small pieces ---------- */

function EstadoChip({ estado }: { estado: Estado }) {
  const dot =
    estado === "Entregada"
      ? "bg-cal"
      : estado === "En obra"
        ? "bg-ambar shadow-[0_0_0_4px_rgb(235_162_58/0.18)]"
        : "border border-gris bg-transparent";
  return (
    <span className="inline-flex items-center gap-2 text-[0.85rem] whitespace-nowrap">
      <span className={`size-2 rounded-full ${dot}`} aria-hidden />
      <span className={estado === "En obra" ? "text-ambar" : ""}>{estado}</span>
    </span>
  );
}

function CollagePhoto({ src, alt, className }: { src: string; alt: string; className: string }) {
  return (
    <div className={`barrido relative overflow-hidden bg-losa-3 ${className}`}>
      <Image src={src} alt={alt} fill sizes="(min-width: 1024px) 30vw, 60vw" className="object-cover" />
    </div>
  );
}
