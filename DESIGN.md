---
name: Arce & Basalto
description: Arquitectura y construcción llave en mano, cast in board-formed concrete and low amber light.
colors:
  hormigon-950: "#151413"
  hormigon-900: "#1d1c1a"
  hormigon-850: "#232120"
  hormigon-600: "#55514b"
  losa: "#d8d2c8"
  losa-2: "#cbc4b8"
  losa-3: "#bdb5a8"
  cal: "#eee9e1"
  gris: "#aaa39a"
  tinta: "#1b1a18"
  tinta-2: "#4f4a43"
  ambar: "#eba23a"
  ambar-claro: "#f5be6a"
  ambar-hondo: "#7a470a"
typography:
  display:
    fontFamily: "Source Serif 4, Georgia, serif"
    fontSize: "clamp(2.6rem, 4.8vw, 4.6rem)"
    fontWeight: 500
    lineHeight: 1.02
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Source Serif 4, Georgia, serif"
    fontSize: "clamp(2.4rem, 4.6vw, 4.2rem)"
    fontWeight: 500
    lineHeight: 1.02
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Source Serif 4, Georgia, serif"
    fontSize: "clamp(1.8rem, 2.6vw, 2.4rem)"
    fontWeight: 500
    lineHeight: 1.02
    letterSpacing: "-0.02em"
  title-ui:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "1.2rem"
    fontWeight: 500
    lineHeight: 1.375
  body:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "1.05rem"
    fontWeight: 400
    lineHeight: 1.625
    fontVariation: "'wdth' 100"
  label:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    letterSpacing: "0.16em"
    fontVariation: "'wdth' 88"
  readout:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "0.98rem"
    fontWeight: 400
    fontFeature: "'tnum', 'lnum'"
rounded:
  none: "0px"
  field: "2px"
  full: "9999px"
spacing:
  gutter-sm: "20px"
  gutter: "32px"
  shell: "1360px"
  nav: "72px"
  cut: "4.5vw"
  section: "112px"
  section-lg: "144px"
components:
  button-primary:
    backgroundColor: "{colors.ambar}"
    textColor: "{colors.hormigon-950}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0 28px"
    height: "56px"
  button-primary-hover:
    backgroundColor: "{colors.ambar-claro}"
    textColor: "{colors.hormigon-950}"
  link-secondary:
    textColor: "{colors.cal}"
    typography: "{typography.label}"
  badge-round:
    backgroundColor: "{colors.ambar-hondo}"
    textColor: "{colors.losa}"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    size: "128px"
  badge-round-hover:
    backgroundColor: "{colors.tinta}"
  card-service:
    backgroundColor: "{colors.hormigon-900}"
    textColor: "{colors.cal}"
    rounded: "{rounded.none}"
    padding: "28px"
  field:
    backgroundColor: "{colors.hormigon-950}"
    textColor: "{colors.cal}"
    typography: "{typography.body}"
    rounded: "{rounded.field}"
    padding: "13.6px 16px"
  panel-spotlight:
    backgroundColor: "{colors.hormigon-850}"
    textColor: "{colors.cal}"
    rounded: "{rounded.none}"
    padding: "56px"
  step-marker:
    backgroundColor: "{colors.ambar-hondo}"
    textColor: "{colors.losa}"
    rounded: "{rounded.full}"
    size: "56px"
  nav-bar:
    backgroundColor: "{colors.hormigon-900}"
    textColor: "{colors.cal}"
    height: "72px"
---

# Design System: Arce & Basalto

## Overview

**Creative North Star: "Hormigón visto al atardecer"**

The site is cast in board-formed concrete. Charcoal slabs carry faint horizontal plank seams every 7.5rem over a fine mineral grain; a few quiet sections switch to pale daylight concrete. Warm low sun is the only colour that is not stone: it falls on the last phrase of a headline, on the one action that matters, and on the architect's line drawing registered over built photography. Sections meet on diagonal cuts, like slabs poured at an angle, never on flat horizontal seams.

Density is calm and architectural: one large serif statement per section, generous concrete around it, then precise data set in tracked caps and tabular figures. Photography of finished buildings at dusk does the persuading; the system's job is to frame it and to overlay the drawing that proves design survives construction. Premium is reached through restraint and measurement, not ornament.

The build honours three binding reference comps supplied by the user (dark premium site with amber serif accents and outlined service cards; diagonal cuts and value pillars; warm collage with a round CTA badge and numeric stats). Those structures are part of the system, not exceptions to it.

**Key Characteristics:**
- Two concrete grounds: charcoal board-formed (default) and pale slab (daylight sections), both with plank seams and grain.
- Amber as light: final headline phrase, primary action, plan lines, active indicators, spec labels.
- Serif display set large and tight; narrow tracked grotesk caps for every label, readout and button.
- Diagonal 4.5vw cuts between sections.
- A drawing layer of thin plan lines, level markers, section-cut bubbles and dimension ticks, registered over photos and drawing itself on load or scroll.
- Square corners everywhere; circles only for markers and the round CTA badge.

## Colors

A warm-grey concrete palette from near-black to pale slab, lit by a single sodium-amber accent with a lighter and a deeper step.

### Primary
- **Low Sun Amber** (ambar): primary buttons, the emphasised final phrase of display headings on charcoal, nav and tab active underlines, service-card line icons, spec-row labels, the comparison divider, focus outlines, text selection, input caret.
- **Glare Amber** (ambar-claro): hover state of amber buttons and links; stroke colour of the plan-line annotations (levels, section cuts, dimensions) over photography.
- **Burnt Amber** (ambar-hondo): amber's form on pale concrete. Emphasised headline phrase, numeric stats, the round CTA badge and process step markers on losa sections, where Low Sun Amber would lack contrast.

### Neutral
- **Shadow Concrete** (hormigon-950): deepest ground; photo-band sections, footer, button text on amber, photo scrims.
- **Board-Formed Charcoal** (hormigon-900): the default page ground and the `encofrado` material; nav bar when solid; service-card fill at 70%.
- **Formwork Panel** (hormigon-850): raised panels on charcoal (project spotlight, contact form frame) and select options.
- **Tie-Rod Grey** (hormigon-600): field borders and scrollbar thumb.
- **Daylight Slab** (losa): pale concrete ground (`encofrado-losa`) for the studio section; text on Burnt Amber.
- **Shaded Slab** (losa-2): the process section ground and the gutters that split its photo into a plan grid.
- **Deep Slab** (losa-3): placeholder fill behind collage photos on pale ground.
- **Lime Wash** (cal): primary text on charcoal; plan-line strokes are a near match.
- **Aggregate Grey** (gris): secondary text on charcoal, table headers, the "En proyecto" state.
- **Carbon Ink** (tinta): primary text on pale slab; badge hover.
- **Pencil Ink** (tinta-2): secondary text on pale slab.

Hairlines are white or tinta at low alpha, not tokens: 7–9% white for rules and panel borders on charcoal, 14–16% for table heads and outlined cards, 15% tinta on pale slab.

### Named Rules
**The Low Sun Rule.** Amber is light, not paint. It never fills a section, a card or a large surface; it appears as a phrase, a line, a label, a single button per view. On pale concrete it always deepens to Burnt Amber.

**The Two Slabs Rule.** Every section sits on one of the two concrete grounds (charcoal or pale) or on a darkened photograph. No third ground colour, no white, no gradients as backgrounds; gradients exist only as scrims over photos.

## Typography

**Display Font:** Source Serif 4 (variable, optical sizing on), Georgia fallback
**Body Font:** Archivo (variable, width axis), system sans fallback
**Label/Mono Font:** Archivo at width 88, tracked caps; tabular lining figures for readouts

**Character:** A sober text serif cut large and slightly tight, the architect's lettering on a presentation board, against a narrow engineered grotesk that reads like a drawing's title block.

### Hierarchy
- **Display** (500, clamp(2.6rem, 4.8vw, 4.6rem), 1.02, -0.02em, balanced wrap): the hero statement only.
- **Headline** (500, clamp(2.4rem, 4.6vw, 4.2rem) up to clamp(2.6rem, 5vw, 4.6rem), 1.02): one per section; its final phrase wrapped in `<em>` turns amber, upright, never italic.
- **Title** (serif 500, clamp(1.8rem, 2.6vw, 2.4rem); spotlight project names at clamp(2.2rem, 3.6vw, 3.4rem); index row names at 1.3–1.5rem): sub-heads, project names, the logo (1.55rem).
- **Title UI** (Archivo 500–600, 1.15–1.2rem, snug): service-card and process-step titles.
- **Body** (Archivo 400, 0.95–1.08rem, 1.625, max 62ch with pretty wrap): lead paragraphs at 1.05rem, card and step copy at 0.95–0.98rem.
- **Label** (Archivo 600, 0.75rem base, used 0.64–0.82rem, 0.16em tracking, width 88, uppercase): buttons, nav CTA, spec-row keys, table heads, stat captions, photo corner readouts, pillar titles.
- **Readout** (Archivo 400, tabular lining figures, 0.85–0.98rem): m², years, phone numbers, plan levels.

### Named Rules
**The Last Phrase Rule.** A headline is one sentence whose closing clause carries the colour. Never two coloured phrases, never colour on the opening.

**The Title Block Rule.** Tracked caps label data, controls and photo readouts. They never sit above a heading as a kicker or eyebrow.

## Layout

A single shell: max 1360px, centred, gutters 20px (mobile) and 32px (≥640px). Sections are full-bleed bands with vertical padding of 96–144px (`py-24` to `py-36`); the fixed nav is 72px tall and anchors scroll with 5.5rem padding.

Section joins are diagonal: a section with a downward cut (`corte-abajo`) is followed by one pulled up by 4.5vw, or a section with an upward cut (`corte-arriba`) overlaps the previous by 4.5vw and adds 4.5vw to its top padding. The cut is always 4.5vw of viewport width.

Two-column compositions use asymmetric 5/7 or 7/5 fractions (6/6 for the process); they stack below 1024px. The hero places the photo in the right ~64% at desktop, masked into charcoal on its left edge, and stacks it on top (58svh) on mobile. Grids of peers: three pillars divided by vertical hairlines, four service cards (1/2/4 columns), four stats (2/4 columns) divided by hairlines, a 6×6 photo collage with 10–12px gaps.

Data is set as ruled rows: key/value lists with a 7.5rem key column and top hairlines, a works index table with fixed columns that drop on small screens.

## Elevation & Depth

Flat. Depth comes from material and light: the plank-seam and grain textures, darker panels set on lighter charcoal (hormigon-850 on 900), photo scrims, and translucent dark fills with a light backdrop blur over photography (nav when scrolled, service cards).

### Shadow Vocabulary
- **Preview lift** (`box-shadow: 0 24px 48px -16px rgb(0 0 0 / 0.7)`): only the floating photo preview on works-index row hover.
- **Live dot halo** (`box-shadow: 0 0 0 4px rgb(235 162 58 / 0.18)`): only the "En obra" state dot.

### Named Rules
**The Poured Not Lifted Rule.** Surfaces never float at rest. A shadow appears only on a transient hover preview.

## Shapes

Square-cornered and orthogonal: buttons, cards, panels, photos and table rows all have 0 radius. Form fields take a barely-there 2px. Circles are reserved for markers: the 128px round CTA badge (with a 6px offset ring), 56px process step markers with a small numbered dot, the comparison divider handle, state dots and the form success check.

The recurring geometry is drafting: diagonal slab cuts, the dimension tick (a 1px line with 45° end strokes), level triangles, section-cut bubbles with arrows, and a plan grid that splits a photograph with 5px slab-coloured gutters.

## Components

### Buttons
- **Shape:** square (0px).
- **Primary:** Low Sun Amber fill, Shadow Concrete label in tracked caps, 56px tall, 20–28px side padding, trailing arrow icon that slides 4px right on hover.
- **Hover / Focus:** fill steps to Glare Amber (200ms); focus is the global 2px amber outline at 3px offset.
- **Secondary:** a text link in tracked caps, Lime Wash, with a 35%-alpha underline at 0.5em offset that turns amber on hover.
- **Nav CTA:** a compact primary ("Contacto"), 12px × 20px padding.

### Round CTA Badge
A 128px Burnt Amber disc on pale slab, two-line caps label and a down arrow, ringed by a thin 40% ring at 6px offset; hover turns it Carbon Ink and nudges the arrow down.

### Cards / Containers
- **Service card:** 0 radius, 1px white/16% outline, hormigon-900 at 70% with 6px backdrop blur over photography, 24–28px padding; amber line icon (1.2 stroke), UI title, grey copy, trailing arrow. Hover: border to amber/70%, fill to 90%, arrow slides and turns amber.
- **Spotlight panel:** hormigon-850, 1px white/8% border, copy column with a spec list (amber caps keys, Lime Wash values) beside a full-height photo that sweeps in with raking light.
- **Form frame:** hormigon-850 at 80%, 1px white/9% border, 24–40px padding.

### Inputs / Fields
- **Style:** 1px Tie-Rod Grey border, Shadow Concrete at 60%, Lime Wash text, 2px radius, 13.6px × 16px padding, amber caret; selects use a custom amber chevron.
- **Focus:** border turns amber and the fill deepens to 90%; no outline ring.
- **Error:** warm brick border and message text below the field; first invalid field receives focus.
- **Labels:** sentence case above the field, 0.9rem at 85% Lime Wash.

### Navigation
Fixed 72px strip. Transparent over the hero; after 24px of scroll it becomes hormigon-900 at 88% with blur and a 7% hairline. Links in Archivo 0.94rem at 72% Lime Wash, full on hover and when their section is in view, which also draws a 2px amber underline from the left (500ms, ease-out-expo). Mobile: a menu button opens a full-height charcoal-concrete sheet with serif 2rem links on hairline rows and a full-width amber CTA. The full bar shows from 1024px; below that, the menu button.

### Language switcher
ES · EN · IT in tracked caps (0.72rem) after the nav CTA, and centred under the CTA in the mobile sheet. Other languages sit at 55% Lime Wash; the current one is full Lime Wash with the same 2px amber underline. Each link keeps the section in view (`/en#obras`). Copy lives in `dictionaries/{es,en,it}.ts`. Drawing dimensions use a decimal comma in ES/IT and a point in EN.

### Tabs
Underlined text tabs on a hairline: Aggregate Grey at rest, Lime Wash selected, with the same 2px amber underline drawn from the left. Arrow keys move between tabs.

### State Chip
Text with an 8px dot: Lime Wash dot for "Entregada", amber dot with halo and amber text for "En obra", hollow grey ring for "En proyecto" (whose row is also set in grey).

### Plano / Obra (signature)
A frontal photograph of the built house (hero-casa-lomas.webp) with the architect's elevation sheet registered exactly over it (SVG in the photo's 1200×800 frame, `xMidYMid slice` to match cover). The sheet side is a real drawing on paper: ground #f3f0ea with a faint grid, ink #24221f and secondary ink #6a645b, concrete in stipple-and-aggregate hatch, glazing pale with paired reflection strokes, a heavy ground line over soil hatch, structural axes A–F with bubbles, a dimension chain plus overall, level marks, a drawing title (VISTA FRONTAL — FACHADA NORTE, ESC. 1:100), a sheet frame and an HTML title block (brand, obra, lámina, plano, escala; compacted to brand + lámina + escala below 640px). A vertical amber divider with a round handle reveals it; draggable and keyboard operable through a hidden range input with an inset amber focus ring.

### Motion
Raking light, slow and once. Entrances rise 14px and fade over 900ms on ease-out-expo, staggered 90ms. Photos sweep open left to right while brightening (`luz-rasante`); elements rise 18px on scroll; plan strokes draw on load (1600ms, ease-out-quart, from 500ms) and on scroll. Scroll-driven effects are gated on `animation-timeline` support and `prefers-reduced-motion: no-preference`; content is visible by default, and `?still` freezes everything in its final state.

## Do's and Don'ts

### Do:
- **Do** set every section on charcoal board-formed concrete, pale slab concrete, or a scrimmed photograph.
- **Do** end each section headline with one amber phrase in `<em>` (Burnt Amber on pale slab).
- **Do** join sections with the 4.5vw diagonal cut and its matching 4.5vw overlap.
- **Do** set labels, buttons, spec keys and readouts in Archivo tracked caps (0.16em, width 88) and figures in tabular lining numerals.
- **Do** keep corners square; use circles only for markers, state dots and the round CTA badge.
- **Do** register line drawings to the photo frame so lines sit on the building at every size, and let them draw themselves.
- **Do** use Lucide line icons at a light stroke (1.1–1.4), in Lime Wash or amber.

### Don't:
- **Don't** fill large areas with amber; it is light, a line or one action per view.
- **Don't** use Low Sun Amber as text on pale slab; deepen it to Burnt Amber.
- **Don't** put tracked caps above a heading as a kicker or eyebrow.
- **Don't** add resting drop shadows or lifted cards; depth is material and scrim.
- **Don't** round cards, buttons, panels or photos.
- **Don't** italicise the emphasised headline phrase; it stays upright and changes colour only.
