/*
 * Spanish (source). en.ts and it.ts are typed against this shape, so a missing string fails the build.
 * Headlines are [plain, emphasised] pairs: the second part is set in <em> (amber).
 * "{x}" placeholders are filled in on the client.
 */

const es = {
  meta: {
    title: "Arce & Basalto · Arquitectura y construcción llave en mano",
    description:
      "Proyectamos y construimos casas y espacios de trabajo llave en mano. El mismo equipo que dibuja tu casa la dirige en obra, hasta la entrega de llaves. Sitio de demostración.",
  },
  /* Decimal separator for the drawings' dimensions and levels. */
  decimal: ",",

  nav: {
    aria: "Principal",
    home: "Arce & Basalto, inicio",
    links: { obras: "Obras", servicios: "Servicios", estudio: "Estudio", proceso: "Proceso" },
    contacto: "Contacto",
    cta: "Agendá una primera reunión",
    abrir: "Abrir menú",
    cerrar: "Cerrar menú",
    idioma: "Idioma",
  },

  hero: {
    alt: "Casa Las Lomas al anochecer: volúmenes de hormigón y vidrio con el interior iluminado sobre un jardín.",
    vista: "Vista frontal · cotas en m",
    titulo: ["Arquitectura que se construye ", "tal como se dibujó."],
    bajada:
      "Proyectamos y construimos casas y espacios de trabajo llave en mano. El mismo equipo que dibuja tu casa la dirige en obra, hasta la entrega de llaves.",
    cta: "Agendá una primera reunión",
    verObras: "Ver obras",
    ficha: "412 m² · Proyecto y obra · 2025",
  },

  pilares: {
    aria: "Cómo trabajamos, en tres ideas",
    items: [
      { titulo: "Un solo responsable", texto: "Diseño, permisos, obra y garantía con el mismo equipo. Nadie se pasa la pelota." },
      { titulo: "Precio cerrado por etapa", texto: "Presupuesto por rubro antes de arrancar cada etapa. Sin sorpresas a mitad de obra." },
      { titulo: "Informe cada viernes", texto: "Fotos, avance y gastos de la semana, para seguir tu casa sin pisar el barro." },
    ],
  },

  plano: {
    titulo: ["Lo que dibujamos es ", "lo que entregamos."],
    bajada:
      "Mové la línea: de un lado, la lámina de fachada de la Casa Las Lomas tal como salió del estudio; del otro, la casa terminada. Calzan porque los arquitectos que la dibujaron estuvieron en la obra todos los días.",
  },

  planoObra: {
    alt: "Casa Las Lomas terminada al anochecer, vista de frente: losa de hormigón, volumen en voladizo y ventanales iluminados.",
    marca: "Arquitectura y construcción",
    obra: "Obra",
    lamina: "Lámina",
    plano: "Plano",
    vista: "Vista frontal",
    escala: "Esc.",
    etiqueta: "Obra",
    entregada: " · entregada 2025",
    rango: "Comparar plano y obra terminada",
    rangoValor: "{n}% plano",
    pie: " · San Isidro · 412 m² · Proyecto y obra Arce & Basalto",
    ayuda: "Arrastrá la línea o usá las flechas",
    /* Drawn inside the SVG sheet */
    tituloLamina: "VISTA FRONTAL — FACHADA NORTE",
    notaLamina: "ESC. 1:100 · COTAS Y NIVELES EN METROS",
  },

  servicios: {
    titulo: "Del primer croquis a la entrega de llaves.",
    bajada: "Un estudio de arquitectura y una constructora en el mismo equipo. Trabajamos en Zona Norte, CABA y alrededores.",
    items: [
      { titulo: "Vivienda nueva", texto: "Casas de hormigón, ladrillo y madera, desde el terreno vacío." },
      { titulo: "Reformas y ampliaciones", texto: "Sumamos metros y renovamos casas habitadas, por etapas." },
      { titulo: "Espacios comerciales", texto: "Oficinas, locales y consultorios con plazos cortos." },
      { titulo: "Dirección de obra", texto: "¿Ya tenés proyecto? Lo construimos o lo dirigimos." },
    ],
  },

  obras: {
    titulo: ["Obras que ya tienen ", "quien las habite."],
    indice: "Índice de obras",
    caption: "Obras recientes del estudio con tipo, ubicación, superficie, año y estado",
    columnas: { obra: "Obra", tipo: "Tipo", lugar: "Ubicación", m2: "m²", anio: "Año", estado: "Estado" },
    tipos: { nueva: "Vivienda nueva", comercial: "Espacio comercial", reforma: "Reforma y ampliación" },
    estados: { entregada: "Entregada", obra: "En obra", proyecto: "En proyecto" },
  },

  destacadas: {
    aria: "Obras destacadas",
    items: [
      {
        id: "lago",
        nombre: "Casa del Lago",
        bajada:
          "Una casa de dos plantas abierta al agua: losas de hormigón en voladizo, carpinterías de piso a techo y una pileta que continúa la línea del living hacia el lago.",
        alt: "Casa blanca de dos plantas al atardecer con pileta desbordante en primer plano y balcones de vidrio.",
        ficha: [
          { k: "Tipo", v: "Vivienda nueva" },
          { k: "Alcance", v: "Proyecto, permisos y obra llave en mano" },
          { k: "Ubicación", v: "Nordelta, Tigre" },
          { k: "Superficie", v: "520 m² cubiertos" },
          { k: "Plazo", v: "14 meses · entregada 2024" },
        ],
      },
      {
        id: "puerto",
        nombre: "Oficinas Puerto",
        bajada:
          "Una planta libre de hormigón convertida en oficinas: boxes vidriados, revestimientos de madera y aire acondicionado por zonas, con la empresa trabajando en el piso de arriba.",
        alt: "Oficina terminada con tabiques de vidrio, revestimiento de madera, sillas azules y plantas.",
        ficha: [
          { k: "Tipo", v: "Espacio comercial" },
          { k: "Alcance", v: "Proyecto de interiores y obra" },
          { k: "Ubicación", v: "Puerto Norte, Rosario" },
          { k: "Superficie", v: "640 m²" },
          { k: "Plazo", v: "5 meses · entregada 2025" },
        ],
      },
      {
        id: "arce",
        nombre: "Casa Arce",
        bajada:
          "Fachada de listones de madera sobre un volumen de hormigón, patio de acceso y una planta alta que se abre hacia los árboles. Hoy estamos colando la última losa.",
        alt: "Casa moderna de dos plantas con fachada de listones de madera, portón y jardín de entrada.",
        ficha: [
          { k: "Tipo", v: "Vivienda nueva" },
          { k: "Alcance", v: "Proyecto y dirección de obra" },
          { k: "Ubicación", v: "Benavídez, Tigre" },
          { k: "Superficie", v: "238 m² cubiertos" },
          { k: "Plazo", v: "En obra · entrega prevista 2026" },
        ],
      },
    ],
  },

  estudio: {
    titulo: ["Oficio de obra, ", "mirada de arquitecto."],
    bajada:
      "Somos arquitectos, maestros mayores de obra y cuadrillas propias. Nos sentamos con vos en el terreno, dibujamos con vos en el estudio y estamos en la obra todos los días, hasta que te damos las llaves.",
    verProceso: ["Ver el", "proceso"],
    collage: {
      entramadoAtardecer: "Casas con estructura de madera en construcción al atardecer.",
      estructuraAtardecer: "Estructura de hormigón de varios pisos iluminada por el sol bajo.",
      manosPlano: "Manos trazando un plano con regla y escuadra.",
      croquis: "Croquis a lápiz de una casa sobre papel.",
      entramadoMadera: "Entramado de vigas de madera visto desde abajo.",
    },
    cifras: ["Obras entregadas", "Años de oficio", "Personas en equipo propio", "Años de garantía estructural"],
  },

  proceso: {
    titulo: ["Cinco pasos, ", "un solo equipo."],
    alt: "Director de obra con casco revisando un plano de planta apoyado contra una columna de hormigón.",
    pasos: [
      {
        titulo: "Primera reunión",
        texto: "En tu terreno o en el estudio: qué necesitás, cuánto querés invertir y en qué plazo. Sin costo.",
      },
      { titulo: "Anteproyecto", texto: "Croquis, modelo 3D y un primer presupuesto por rubro para decidir con números reales." },
      {
        titulo: "Proyecto y permisos",
        texto: "Planos completos, cómputo y precio cerrado por etapa. Gestionamos los permisos municipales.",
      },
      { titulo: "Obra", texto: "Cuadrillas propias, un director de obra asignado y el informe con fotos cada viernes." },
      { titulo: "Entrega y garantía", texto: "Planos conforme a obra, manual de la casa y diez años de garantía estructural." },
    ],
  },

  contacto: {
    titulo: ["Contanos qué querés ", "construir."],
    bajada:
      "La primera reunión no tiene costo. Vamos a tu terreno o venís al estudio, y salís con una idea clara de plazos y de cuánto cuesta lo que imaginás.",
    datos: [
      { k: "Estudio", v: "Martínez, Buenos Aires" },
      { k: "Teléfono", v: "+54 11 5555-0142" },
      { k: "Email", v: "hola@arcebasalto.example" },
      { k: "Horario", v: "Lunes a viernes, 9 a 18 h" },
    ],
  },

  form: {
    errores: {
      nombre: "Decinos cómo te llamás.",
      email: "Revisá el email: falta la @ o el dominio.",
      tipo: "Elegí qué tipo de obra tenés en mente.",
    },
    gracias: "Gracias, {nombre}.",
    graciasTexto:
      "Esto es un sitio de demostración: el formulario no envía datos. En el sitio real, el estudio te escribiría dentro de las 48 horas hábiles para coordinar la primera reunión en tu terreno o en el estudio.",
    volver: "Volver al formulario",
    nombre: "Nombre y apellido",
    email: "Email",
    telefono: "Teléfono (opcional)",
    tipo: "Tipo de obra",
    elegi: "Elegí una opción",
    tipos: ["Vivienda nueva", "Reforma o ampliación", "Espacio comercial", "Dirección de obra"],
    lugar: "¿Dónde está el terreno?",
    lugarPlaceholder: "Barrio o localidad",
    idea: "Contanos tu idea",
    ideaPlaceholder: "Cuántos son en la familia, qué te gustaría tener, si ya tenés terreno o planos…",
    nota: "Sitio de demostración: no se envía ningún dato.",
    enviando: "Enviando",
    enviar: "Pedir primera reunión",
  },

  cierre: {
    aria: "Cierre",
    titulo: ["Construimos mejor,", "desde los cimientos."],
    lema: "Calidad · Oficio · Palabra",
  },

  footer: {
    bajada: "Arquitectura y construcción llave en mano. Proyecto, permisos, obra y garantía con un solo equipo.",
    aria: "Pie de página",
    lugar: "Martínez, Buenos Aires",
    aviso:
      "Sitio de demostración. Arce & Basalto es una marca ficticia: obras, cifras, datos de contacto y textos son ilustrativos. Fotografías de Pexels (licencia Pexels); la lámina de fachada de la Casa Las Lomas es un dibujo ilustrativo hecho sobre su foto.",
  },
} as const;

/* Every other language must match this shape exactly: same keys, same number of items in every list. */
type Widen<T> = T extends string ? string : { readonly [K in keyof T]: Widen<T[K]> };

export type Dictionary = Widen<typeof es>;
export default es satisfies Dictionary;
