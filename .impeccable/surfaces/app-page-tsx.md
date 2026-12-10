---
version: 1
slug: "app-page-tsx"
primary_target: "app/page.tsx"
related_targets: []
---

# Surface: landing (app/page.tsx)

Scope: the single landing page of Arce & Basalto — Arquitectura y construcción (fictional demo brand). Visitor mode: Persuade.

Audience and job: an owner planning a premium house or small commercial building, comparing studios on the phone or laptop. Action: request a first meeting (demo form, honest on submit). Proof: built work photography (stock, credited), the drawing-over-built overlay, a process from sketch to handover, demo figures labelled as demo. Constraints: Rioplatense Spanish (vos); nothing that imitates a real company; no invented claims beyond clearly demo content.

## Direction contract

THESIS: The page is cast in board-formed concrete: warm low light enters through its openings and the architect's line drawing registers exactly over the finished building. Refuses the category default of a dark hero with a hard-hat worker; the four outlined service cards stay because the user's references bind them.

OWN-WORLD: Charcoal concrete ground (#24221f) with board-grain bands (horizontal plank seams, tie-hole dots on a 6-column module), pale concrete panels (#d8d2c8) for the quiet sections, amber (#e8a23a) only as light and active action. Display serif set large and tight; a narrow engineered grotesk for UI; tabular readouts for specs. Thin white plan lines, dimension ticks and section-cut markers as the drawing layer.

STORY: The visitor sees a finished house at dusk and understands at once: one team designs and builds. Then sees the plan register over the built photo (design survives construction), scans the index of works with states, follows the five-step process, sees the services, and books a first meeting.

FIRST VIEWPORT: Dusk photo of a concrete house in the right two-thirds (stacked on top on mobile), its plan lines and dimension drawn in amber registered over the slabs, fading into charcoal on the left. Charcoal concrete left third (no eyebrow: craft-floor ban), serif headline at ~5.5vw over three lines, final phrase in amber; one sentence; primary amber button "Agendá una primera reunión" + secondary text link "Ver obras". Corners: 'Vista frontal · cotas en m' top right, dimension tick + project readout (obra, m², año) bottom right. Nav as a thin top strip on the concrete.

FORM: Hormigón visto, position 5 of 7 on my ordered list; seed:09c6f9bcbad7166c. Signature interaction: the "Plano / Obra" registration — dragging a vertical divider reveals an authored SVG line drawing (levels, height dimension, section-cut A) calzado over the built photo; plan lines draw themselves on load (hero) and on scroll (comparison). Motion grammar: slow raking-light reveal (clip and opacity, 700–900 ms, ease-out-quart), staggered once per section, reduced-motion shows final state.

REFERENCES (user, binding, 2026-12-10: "usá de referencia las imágenes que te pasé"): build on the three supplied comps. Ref 1: dark charcoal site, serif display with the last phrase in amber, amber rectangular button with arrow, top nav with active underline and amber "Contacto" button; services hero over a building photo with four dark outlined cards (line icon, title, arrow); project spotlight split (copy + spec rows TIPO / ALCANCE / UBICACIÓN with amber tracked labels, photo right). Ref 2: diagonal cuts between photo and next section, three value pillars with line icons, closing dark band with tracked subline. Ref 3: photo collage of a house under construction with a round CTA badge, four numeric stats with tracked labels, image grid split by thin gaps beside an icon list. Hormigón visto supplies material and the plan-overlay signature on top of these, never replaces them.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
