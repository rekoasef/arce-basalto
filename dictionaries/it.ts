import type { Dictionary } from "./es";

const it: Dictionary = {
  meta: {
    title: "Arce & Basalto · Architettura e costruzione chiavi in mano",
    description:
      "Progettiamo e costruiamo case e spazi di lavoro chiavi in mano. Lo stesso team che disegna la tua casa ne dirige il cantiere, fino alla consegna delle chiavi. Sito dimostrativo.",
  },
  decimal: ",",

  nav: {
    aria: "Principale",
    home: "Arce & Basalto, home",
    links: { obras: "Opere", servicios: "Servizi", estudio: "Studio", proceso: "Processo" },
    contacto: "Contatti",
    cta: "Fissa un primo incontro",
    abrir: "Apri il menu",
    cerrar: "Chiudi il menu",
    idioma: "Lingua",
  },

  hero: {
    alt: "Casa Las Lomas al crepuscolo: volumi in cemento e vetro con gli interni illuminati sopra un giardino.",
    vista: "Prospetto · quote in m",
    titulo: ["Architettura costruita ", "come è stata disegnata."],
    bajada:
      "Progettiamo e costruiamo case e spazi di lavoro chiavi in mano. Lo stesso team che disegna la tua casa ne dirige il cantiere, fino alla consegna delle chiavi.",
    cta: "Fissa un primo incontro",
    verObras: "Vedi le opere",
    ficha: "412 m² · Progetto e costruzione · 2025",
  },

  pilares: {
    aria: "Come lavoriamo, in tre idee",
    items: [
      {
        titulo: "Un solo referente",
        texto: "Progetto, permessi, cantiere e garanzia con lo stesso team. Nessuno scarica la responsabilità su altri.",
      },
      {
        titulo: "Prezzo bloccato per fase",
        texto: "Preventivo voce per voce prima di avviare ogni fase. Nessuna sorpresa a metà cantiere.",
      },
      {
        titulo: "Un report ogni venerdì",
        texto: "Foto, avanzamento e spese della settimana, per seguire la tua casa senza infangarti le scarpe.",
      },
    ],
  },

  plano: {
    titulo: ["Quello che disegniamo è ", "quello che consegniamo."],
    bajada:
      "Sposta la linea: da un lato, la tavola del prospetto di Casa Las Lomas così come è uscita dallo studio; dall'altro, la casa finita. Combaciano perché gli architetti che l'hanno disegnata erano in cantiere ogni giorno.",
  },

  planoObra: {
    alt: "Casa Las Lomas finita, al crepuscolo, vista di fronte: soletta in cemento, volume a sbalzo e vetrate illuminate.",
    marca: "Architettura e costruzione",
    obra: "Progetto",
    lamina: "Tavola",
    plano: "Disegno",
    vista: "Prospetto principale",
    escala: "Scala",
    etiqueta: "Costruito",
    entregada: " · consegnato nel 2025",
    rango: "Confronta il disegno con la casa finita",
    rangoValor: "{n}% disegno",
    pie: " · San Isidro · 412 m² · Progetto e costruzione Arce & Basalto",
    ayuda: "Trascina la linea o usa le frecce",
    tituloLamina: "PROSPETTO — FACCIATA NORD",
    notaLamina: "SCALA 1:100 · QUOTE E LIVELLI IN METRI",
  },

  servicios: {
    titulo: "Dal primo schizzo alla consegna delle chiavi.",
    bajada: "Uno studio di architettura e un'impresa di costruzioni nello stesso team. Lavoriamo a Buenos Aires, nella sua zona nord e dintorni.",
    items: [
      { titulo: "Nuove abitazioni", texto: "Case in cemento armato, mattoni e legno, a partire dal terreno vuoto." },
      { titulo: "Ristrutturazioni e ampliamenti", texto: "Aggiungiamo metri quadri e rinnoviamo case abitate, per fasi." },
      { titulo: "Spazi commerciali", texto: "Uffici, negozi e studi medici con tempi brevi." },
      { titulo: "Direzione lavori", texto: "Hai già un progetto? Lo costruiamo noi o ne dirigiamo i lavori." },
    ],
  },

  obras: {
    titulo: ["Opere che hanno già ", "chi le abita."],
    indice: "Indice delle opere",
    caption: "Opere recenti dello studio con tipologia, luogo, superficie, anno e stato",
    columnas: { obra: "Opera", tipo: "Tipologia", lugar: "Luogo", m2: "m²", anio: "Anno", estado: "Stato" },
    tipos: { nueva: "Nuova abitazione", comercial: "Spazio commerciale", reforma: "Ristrutturazione e ampliamento" },
    estados: { entregada: "Consegnata", obra: "In costruzione", proyecto: "In progettazione" },
  },

  destacadas: {
    aria: "Opere in evidenza",
    items: [
      {
        id: "lago",
        nombre: "Casa del Lago",
        bajada:
          "Una casa su due piani aperta sull'acqua: solette in cemento a sbalzo, serramenti a tutta altezza e una piscina che prolunga la linea del soggiorno verso il lago.",
        alt: "Casa bianca su due piani al tramonto con piscina a sfioro in primo piano e balconi in vetro.",
        ficha: [
          { k: "Tipologia", v: "Nuova abitazione" },
          { k: "Incarico", v: "Progetto, permessi e costruzione chiavi in mano" },
          { k: "Luogo", v: "Nordelta, Tigre" },
          { k: "Superficie", v: "520 m² coperti" },
          { k: "Tempi", v: "14 mesi · consegnata nel 2024" },
        ],
      },
      {
        id: "puerto",
        nombre: "Oficinas Puerto",
        bajada:
          "Un piano libero in cemento trasformato in uffici: box vetrati, rivestimenti in legno e climatizzazione a zone, con l'azienda al lavoro al piano di sopra.",
        alt: "Ufficio finito con pareti divisorie in vetro, rivestimento in legno, sedie blu e piante.",
        ficha: [
          { k: "Tipologia", v: "Spazio commerciale" },
          { k: "Incarico", v: "Progetto d'interni e costruzione" },
          { k: "Luogo", v: "Puerto Norte, Rosario" },
          { k: "Superficie", v: "640 m²" },
          { k: "Tempi", v: "5 mesi · consegnato nel 2025" },
        ],
      },
      {
        id: "arce",
        nombre: "Casa Arce",
        bajada:
          "Facciata in listelli di legno su un volume in cemento, una corte d'ingresso e un piano superiore che si apre verso gli alberi. In questi giorni stiamo gettando l'ultimo solaio.",
        alt: "Casa moderna su due piani con facciata in listelli di legno, cancello e giardino d'ingresso.",
        ficha: [
          { k: "Tipologia", v: "Nuova abitazione" },
          { k: "Incarico", v: "Progetto e direzione lavori" },
          { k: "Luogo", v: "Benavídez, Tigre" },
          { k: "Superficie", v: "238 m² coperti" },
          { k: "Tempi", v: "In costruzione · consegna prevista nel 2026" },
        ],
      },
    ],
  },

  estudio: {
    titulo: ["Mestiere di cantiere, ", "sguardo da architetto."],
    bajada:
      "Siamo architetti, capicantiere e squadre interne. Ci sediamo con te sul terreno, disegniamo con te in studio e siamo in cantiere ogni giorno, fino a consegnarti le chiavi.",
    verProceso: ["Scopri il", "processo"],
    collage: {
      entramadoAtardecer: "Case con struttura in legno in costruzione al tramonto.",
      estructuraAtardecer: "Struttura in cemento armato di più piani illuminata dal sole basso.",
      manosPlano: "Mani che tracciano un disegno con riga e squadra.",
      croquis: "Schizzo a matita di una casa su carta.",
      entramadoMadera: "Orditura di travi in legno vista dal basso.",
    },
    cifras: ["Opere consegnate", "Anni di mestiere", "Persone nel nostro team", "Anni di garanzia strutturale"],
  },

  proceso: {
    titulo: ["Cinque passi, ", "un solo team."],
    alt: "Direttore dei lavori con il casco che controlla una pianta appoggiata a una colonna di cemento.",
    pasos: [
      {
        titulo: "Primo incontro",
        texto: "Sul tuo terreno o in studio: di cosa hai bisogno, quanto vuoi investire e in che tempi. Senza costi.",
      },
      {
        titulo: "Progetto preliminare",
        texto: "Schizzi, modello 3D e un primo preventivo voce per voce, per decidere con numeri reali.",
      },
      {
        titulo: "Progetto e permessi",
        texto: "Elaborati completi, computo metrico e prezzo bloccato per fase. Gestiamo noi i permessi comunali.",
      },
      { titulo: "Cantiere", texto: "Squadre interne, un direttore dei lavori dedicato e il report con foto ogni venerdì." },
      {
        titulo: "Consegna e garanzia",
        texto: "Elaborati as built, manuale della casa e dieci anni di garanzia strutturale.",
      },
    ],
  },

  contacto: {
    titulo: ["Raccontaci cosa vuoi ", "costruire."],
    bajada:
      "Il primo incontro è gratuito. Veniamo sul tuo terreno o vieni tu in studio, e ne esci con un'idea chiara dei tempi e di quanto costa ciò che immagini.",
    datos: [
      { k: "Studio", v: "Martínez, Buenos Aires" },
      { k: "Telefono", v: "+54 11 5555-0142" },
      { k: "Email", v: "hola@arcebasalto.example" },
      { k: "Orari", v: "Dal lunedì al venerdì, 9–18" },
    ],
  },

  form: {
    errores: {
      nombre: "Dicci come ti chiami.",
      email: "Controlla l'email: manca la @ o il dominio.",
      tipo: "Scegli il tipo di opera che hai in mente.",
    },
    gracias: "Grazie, {nombre}.",
    graciasTexto:
      "Questo è un sito dimostrativo: il modulo non invia dati. Sul sito reale, lo studio ti scriverebbe entro 48 ore lavorative per fissare il primo incontro sul tuo terreno o in studio.",
    volver: "Torna al modulo",
    nombre: "Nome e cognome",
    email: "Email",
    telefono: "Telefono (facoltativo)",
    tipo: "Tipo di opera",
    elegi: "Scegli un'opzione",
    tipos: ["Nuova abitazione", "Ristrutturazione o ampliamento", "Spazio commerciale", "Direzione lavori"],
    lugar: "Dove si trova il terreno?",
    lugarPlaceholder: "Quartiere o comune",
    idea: "Raccontaci la tua idea",
    ideaPlaceholder: "Quanti siete in famiglia, cosa ti piacerebbe avere, se hai già un terreno o dei disegni…",
    nota: "Sito dimostrativo: nessun dato viene inviato.",
    enviando: "Invio in corso",
    enviar: "Richiedi il primo incontro",
  },

  cierre: {
    aria: "Chiusura",
    titulo: ["Costruiamo meglio,", "dalle fondamenta."],
    lema: "Qualità · Mestiere · Parola",
  },

  footer: {
    bajada: "Architettura e costruzione chiavi in mano. Progetto, permessi, cantiere e garanzia con un solo team.",
    aria: "Piè di pagina",
    lugar: "Martínez, Buenos Aires",
    aviso:
      "Sito dimostrativo. Arce & Basalto è un marchio di fantasia: opere, cifre, contatti e testi sono illustrativi. Fotografie da Pexels (licenza Pexels); la tavola del prospetto di Casa Las Lomas è un disegno illustrativo realizzato sulla sua foto.",
  },
};

export default it;
