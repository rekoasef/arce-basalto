import type { Dictionary } from "./es";

const en: Dictionary = {
  meta: {
    title: "Arce & Basalto · Design-build architecture, turnkey",
    description:
      "We design and build turnkey homes and workspaces. The same team that draws your house runs it on site, all the way to handing over the keys. Demo site.",
  },
  decimal: ".",

  nav: {
    aria: "Main",
    home: "Arce & Basalto, home",
    links: { obras: "Projects", servicios: "Services", estudio: "Studio", proceso: "Process" },
    contacto: "Contact",
    cta: "Book a first meeting",
    abrir: "Open menu",
    cerrar: "Close menu",
    idioma: "Language",
  },

  hero: {
    alt: "Casa Las Lomas at dusk: concrete and glass volumes with the interior lit up above a garden.",
    vista: "Front elevation · dimensions in m",
    titulo: ["Architecture built ", "exactly as it was drawn."],
    bajada:
      "We design and build turnkey homes and workspaces. The same team that draws your house runs it on site, all the way to handing over the keys.",
    cta: "Book a first meeting",
    verObras: "See projects",
    ficha: "412 m² · Design and build · 2025",
  },

  pilares: {
    aria: "How we work, in three ideas",
    items: [
      { titulo: "One team accountable", texto: "Design, permits, construction and warranty with the same team. Nobody passes the buck." },
      { titulo: "Fixed price per stage", texto: "An itemized budget before each stage begins. No surprises halfway through the build." },
      { titulo: "A report every Friday", texto: "Photos, progress and the week's spending, so you can follow your house without stepping in the mud." },
    ],
  },

  plano: {
    titulo: ["What we draw is ", "what we deliver."],
    bajada:
      "Move the line: on one side, the Casa Las Lomas facade sheet just as it left the studio; on the other, the finished house. They match because the architects who drew it were on site every single day.",
  },

  planoObra: {
    alt: "Casa Las Lomas finished, at dusk, seen straight on: concrete slab, cantilevered volume and lit windows.",
    marca: "Architecture and construction",
    obra: "Project",
    lamina: "Sheet",
    plano: "Drawing",
    vista: "Front elevation",
    escala: "Scale",
    etiqueta: "Built",
    entregada: " · completed 2025",
    rango: "Compare the drawing with the finished house",
    rangoValor: "{n}% drawing",
    pie: " · San Isidro · 412 m² · Designed and built by Arce & Basalto",
    ayuda: "Drag the line or use the arrow keys",
    tituloLamina: "FRONT ELEVATION — NORTH FACADE",
    notaLamina: "SCALE 1:100 · DIMENSIONS AND LEVELS IN METERS",
  },

  servicios: {
    titulo: "From the first sketch to handing over the keys.",
    bajada: "An architecture studio and a construction company on the same team. We work in Buenos Aires, its northern suburbs and surroundings.",
    items: [
      { titulo: "New homes", texto: "Concrete, brick and timber houses, starting from an empty lot." },
      { titulo: "Renovations and extensions", texto: "We add square meters and renovate homes while you live in them, in stages." },
      { titulo: "Commercial spaces", texto: "Offices, shops and clinics on short timelines." },
      { titulo: "Construction management", texto: "Already have a design? We build it or manage the build." },
    ],
  },

  obras: {
    titulo: ["Buildings that are ", "already lived in."],
    indice: "Project index",
    caption: "Recent projects by the studio, with type, location, floor area, year and status",
    columnas: { obra: "Project", tipo: "Type", lugar: "Location", m2: "m²", anio: "Year", estado: "Status" },
    tipos: { nueva: "New home", comercial: "Commercial space", reforma: "Renovation and extension" },
    estados: { entregada: "Completed", obra: "Under construction", proyecto: "In design" },
  },

  destacadas: {
    aria: "Featured projects",
    items: [
      {
        id: "lago",
        nombre: "Casa del Lago",
        bajada:
          "A two-story house that opens onto the water: cantilevered concrete slabs, floor-to-ceiling glazing and a pool that carries the line of the living room out toward the lake.",
        alt: "White two-story house at dusk with an infinity pool in the foreground and glass balconies.",
        ficha: [
          { k: "Type", v: "New home" },
          { k: "Scope", v: "Design, permits and turnkey construction" },
          { k: "Location", v: "Nordelta, Tigre" },
          { k: "Floor area", v: "520 m² enclosed" },
          { k: "Timeline", v: "14 months · completed 2024" },
        ],
      },
      {
        id: "puerto",
        nombre: "Oficinas Puerto",
        bajada:
          "An open concrete floor plate turned into offices: glass-walled rooms, timber cladding and zoned air conditioning, all while the company kept working on the floor above.",
        alt: "Finished office with glass partitions, wood paneling, blue chairs and plants.",
        ficha: [
          { k: "Type", v: "Commercial space" },
          { k: "Scope", v: "Interior design and construction" },
          { k: "Location", v: "Puerto Norte, Rosario" },
          { k: "Floor area", v: "640 m²" },
          { k: "Timeline", v: "5 months · completed 2025" },
        ],
      },
      {
        id: "arce",
        nombre: "Casa Arce",
        bajada:
          "A timber-slat facade over a concrete volume, an entry courtyard and an upper floor that opens toward the trees. Right now we're pouring the last slab.",
        alt: "Modern two-story house with a timber-slat facade, a gate and a front garden.",
        ficha: [
          { k: "Type", v: "New home" },
          { k: "Scope", v: "Design and construction management" },
          { k: "Location", v: "Benavídez, Tigre" },
          { k: "Floor area", v: "238 m² enclosed" },
          { k: "Timeline", v: "Under construction · handover planned 2026" },
        ],
      },
    ],
  },

  estudio: {
    titulo: ["A builder's craft, ", "an architect's eye."],
    bajada:
      "We're architects, master builders and our own crews. We sit down with you on your lot, draw with you in the studio and are on site every day, until we hand you the keys.",
    verProceso: ["See the", "process"],
    collage: {
      entramadoAtardecer: "Timber-frame houses under construction at sunset.",
      estructuraAtardecer: "Multi-story concrete structure lit by the low sun.",
      manosPlano: "Hands drafting a plan with a ruler and set square.",
      croquis: "Pencil sketch of a house on paper.",
      entramadoMadera: "Timber beam framing seen from below.",
    },
    cifras: ["Projects delivered", "Years in the trade", "People on our own team", "Years of structural warranty"],
  },

  proceso: {
    titulo: ["Five steps, ", "one team."],
    alt: "Site manager in a hard hat reviewing a floor plan propped against a concrete column.",
    pasos: [
      {
        titulo: "First meeting",
        texto: "On your lot or at the studio: what you need, how much you want to invest and on what timeline. Free of charge.",
      },
      { titulo: "Schematic design", texto: "Sketches, a 3D model and a first itemized budget, so you decide with real numbers." },
      {
        titulo: "Design and permits",
        texto: "Full drawings, quantity takeoff and a fixed price per stage. We handle the municipal permits.",
      },
      { titulo: "Construction", texto: "Our own crews, a dedicated site manager and the photo report every Friday." },
      { titulo: "Handover and warranty", texto: "As-built drawings, a manual for the house and ten years of structural warranty." },
    ],
  },

  contacto: {
    titulo: ["Tell us what you want ", "to build."],
    bajada:
      "The first meeting is free. We come to your lot or you visit the studio, and you leave with a clear idea of timelines and of what the house you have in mind will cost.",
    datos: [
      { k: "Studio", v: "Martínez, Buenos Aires" },
      { k: "Phone", v: "+54 11 5555-0142" },
      { k: "Email", v: "hola@arcebasalto.example" },
      { k: "Hours", v: "Monday to Friday, 9 am to 6 pm" },
    ],
  },

  form: {
    errores: {
      nombre: "Tell us your name.",
      email: "Check the email: the @ or the domain is missing.",
      tipo: "Choose the kind of project you have in mind.",
    },
    gracias: "Thank you, {nombre}.",
    graciasTexto:
      "This is a demo site: the form doesn't send any data. On the real site, the studio would get back to you within 48 business hours to set up a first meeting on your lot or at the studio.",
    volver: "Back to the form",
    nombre: "Full name",
    email: "Email",
    telefono: "Phone (optional)",
    tipo: "Type of project",
    elegi: "Choose an option",
    tipos: ["New home", "Renovation or extension", "Commercial space", "Construction management"],
    lugar: "Where is the lot?",
    lugarPlaceholder: "Neighborhood or town",
    idea: "Tell us your idea",
    ideaPlaceholder: "How many of you there are, what you'd like to have, whether you already have a lot or drawings…",
    nota: "Demo site: no data is sent.",
    enviando: "Sending",
    enviar: "Request a first meeting",
  },

  cierre: {
    aria: "Closing",
    titulo: ["We build better,", "from the ground up."],
    lema: "Quality · Craft · Our word",
  },

  footer: {
    bajada: "Turnkey architecture and construction. Design, permits, construction and warranty with one team.",
    aria: "Footer",
    lugar: "Martínez, Buenos Aires",
    aviso:
      "Demo site. Arce & Basalto is a fictional brand: projects, figures, contact details and copy are illustrative. Photos from Pexels (Pexels license); the Casa Las Lomas facade sheet is an illustrative drawing made over its photo.",
  },
};

export default en;
