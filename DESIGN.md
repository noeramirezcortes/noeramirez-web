---
name: noeramirez.dev — Monografía Arquitectónica Moderna
description: Personal portfolio and independent software hub styled as a Mexican modernist architectural monograph and 1968 civic wayfinding system.
colors:
  cobalt: "#0f3874"
  cobalt-deep: "#0a2856"
  cobalt-tint: "#dbe7f4"
  marigold: "#df9c24"
  marigold-hover: "#eaab34"
  marigold-deep: "#b87b10"
  concrete: "#e8e9ea"
  concrete-deep: "#dcdee0"
  concrete-light: "#f2f3f4"
  ink: "#0a0d14"
  ink-secondary: "#2d323c"
  ink-muted: "#555962"
  rule: "#141820"
  white: "#f6f8fa"
typography:
  display:
    fontFamily: "'Mona Sans', system-ui, -apple-system, sans-serif"
    fontSize: "clamp(2.15rem, 8.32vw, 7.15rem)"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "-0.014em"
  headline:
    fontFamily: "'Mona Sans', system-ui, -apple-system, sans-serif"
    fontSize: "clamp(1.85rem, 3.1vw, 2.9rem)"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-0.025em"
  title:
    fontFamily: "'Mona Sans', system-ui, -apple-system, sans-serif"
    fontSize: "clamp(1.42rem, 2.58vw, 2.22rem)"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "-0.02em"
  body:
    fontFamily: "'Hanken Grotesk', system-ui, -apple-system, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: "0em"
  label:
    fontFamily: "'Hanken Grotesk', system-ui, -apple-system, sans-serif"
    fontSize: "0.84rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "0.04em"
rounded:
  tag: "4px"
  control: "6px"
  plate: "8px"
spacing:
  xs: "6px"
  sm: "12px"
  md: "20px"
  lg: "32px"
  xl: "52px"
components:
  button-primary:
    backgroundColor: "{colors.marigold}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "12px 20px"
    height: "46px"
  button-primary-hover:
    backgroundColor: "{colors.marigold-hover}"
    textColor: "{colors.ink}"
  button-outline-light:
    backgroundColor: "transparent"
    textColor: "{colors.white}"
    rounded: "{rounded.control}"
    padding: "12px 20px"
    height: "46px"
  wayfinding-ribbon:
    backgroundColor: "{colors.marigold}"
    textColor: "{colors.ink}"
    height: "54px"
    padding: "0 30px"
  status-tag-live:
    backgroundColor: "{colors.marigold}"
    textColor: "{colors.ink}"
    rounded: "{rounded.tag}"
    padding: "4px 10px"
  status-tag-lab:
    backgroundColor: "{colors.cobalt}"
    textColor: "{colors.white}"
    rounded: "{rounded.tag}"
    padding: "4px 10px"
---

# Design System: noeramirez.dev — Monografía Arquitectónica Moderna

## Overview

**Creative North Star: "La Monografía Arquitectónica"**

`noeramirez.dev` translates the discipline of mid-century Mexican modernist civic architecture and museum exhibition signage into a digital software catalog. Instead of wrapping projects inside rounded SaaS cards or glowing dark-mode developer templates, the interface operates as poured architectural bands—cool cast concrete (`concrete`) framing monumental carbon typography, a full-bleed sunlit marigold ochre (`marigold`) wayfinding ribbon, and deep mineral cobalt (`cobalt`) exhibition chambers that bookend the experience.

Every visual decision serves product provenance: shipped software leads from the first viewport, structural hairline rules replace decorative drop shadows, and contrast stays uncompromisingly legible across Spanish (`/`) and English (`/en/`). Warm-cream editorial serifs and dark neon-glow portfolio clichés are explicitly excluded.

**Key Characteristics:**
- Full-measure architectural color bands separated by crisp structural hairline rules (`1.5px`) rather than floating card boxes.
- Self-hosted neo-grotesque display lettering (`Mona Sans`) paired with clean humanist sans body and unslashed tabular numerals (`Hanken Grotesk`).
- High-contrast mineral cobalt chambers bookending cast-concrete catalog planes, cut horizontally by a tactile marigold wayfinding ribbon.
- One authored motion language: exponential ease-out (`cubic-bezier(0.16, 1, 0.3, 1)`) sliding indicator on the wayfinding bar and crisp catalog filter transitions.

## Colors

The palette commits to four architectural mineral tones—cast concrete mist, deep mineral cobalt blue, sunlit marigold ochre, and deep carbon ink—with zero decorative gradients or stray accent hues.

### Primary
- **Mineral Cobalt** (`colors.cobalt`): Drenches the featured exhibition chamber (`01 LIENZOTAB`) and the closing direct-contact chamber (`#contacto`), plus active technical link accents on concrete surfaces.
- **Mineral Cobalt Deep** (`colors.cobalt-deep`): Hover and pressed depth variant for cobalt controls and borders.
- **Cobalt Mist Tint** (`colors.cobalt-tint`): Secondary technical metadata and footnotes resting on cobalt chambers (tinted from cobalt rather than flat gray).

### Secondary
- **Architectural Marigold Ochre** (`colors.marigold`): Owns the full-bleed wayfinding filter ribbon, oversized exhibition numeral (`01`), primary call-to-action buttons on cobalt surfaces, live production status plaques, and text selection highlight.
- **Marigold Hover** (`colors.marigold-hover`): Brightened hover lift for marigold primary buttons.
- **Marigold Deep** (`colors.marigold-deep`): Pressed/active tone when deeper contrast is needed.

### Neutral
- **Cast Concrete Mist** (`colors.concrete`): Primary page ground for the navigation lintel, monumental hero band, catalog cells, route ledger rows, and closing footer.
- **Cast Concrete Deep** (`colors.concrete-deep`): Recessed architectural surface for the Ecosystem header, table column header, and engineering pillars strip.
- **Cast Concrete Light** (`colors.concrete-light`): Subtle hover illumination on catalog cells and ecosystem ledger rows.
- **Carbon Ink** (`colors.ink`): All display headlines, primary copy, marigold-ribbon text, and active underline indicators.
- **Slate Carbon** (`colors.ink-secondary`): Secondary body descriptions, architecture notes, and infrastructure details.
- **Muted Concrete Ink** (`colors.ink-muted`): Inactive language toggle option and private-repo annotations.
- **Structural Rule** (`colors.rule`): Continuous `1.5px` horizontal and vertical architectural joinery dividing every band and column.
- **Optical Chalk White** (`colors.white`): Primary headings, body copy, and outlined buttons inside cobalt chambers.

### Named Rules
**The Architectural Band Rule.** Color owns entire structural bands (cobalt chamber, marigold ribbon, concrete floor) rather than scattering small colored chips over neutral whitespace.
**The Tinted-Secondary Rule.** Secondary text on cobalt uses `colors.cobalt-tint` rather than neutral gray, maintaining WCAG AA contrast without muddying the pigment wall.

## Typography

**Display Font:** `Mona Sans` (self-hosted variable `.woff2`, fallback `system-ui, -apple-system, sans-serif`)
**Body Font:** `Hanken Grotesk` (self-hosted variable `.woff2`, fallback `system-ui, -apple-system, sans-serif`)

**Character:** Wide, assertive geometric grotesque display capitals (`Mona Sans 700`) carry architectural authority edge-to-edge across the concrete lintel, while `Hanken Grotesk` brings crisp readability, open counters, and clean unslashed tabular numerals (`01–06`) to body copy, technical specs, and exhibition indices.

### Hierarchy
- **Display** (`700`, `calc(114.5 * var(--u))` desktop / `clamp(2.15rem, 9.6vw, 3.35rem)` mobile, `line-height: 1.05`, uppercase): Full-measure studio name (`NOÉ RAMÍREZ CORTÉS`) and featured work title (`LIENZOTAB`).
- **Headline** (`700`, `clamp(1.85rem, 3.1vw, 2.9rem)`, `line-height: 1.08`): Major section titles (`Arquitectura del ecosistema *.noeramirez.dev`, `Contacto directo`).
- **Title** (`700`, `calc(35.5 * var(--u))` desktop / `1.42rem` mobile, `line-height: 1.05`, uppercase): Catalog work titles (`02 — MUSIVOX LAB` through `06 — WEZTERM LUA`) with unslashed `Hanken Grotesk` index numerals.
- **Body** (`400–500`, `clamp(0.95rem, 1.12vw, 1.08rem)`, `line-height: 1.55`, max measure `58–62ch`): Project summaries, architecture explanations, and contact lead copy.
- **Label** (`500–700`, `0.82rem–0.94rem`, tabular numerals): Wayfinding filter tabs, route-ledger table headers, and status tags.

### Named Rules
**The Unslashed Index Rule.** Catalog numerals (`01` through `06`) always render in `Hanken Grotesk 700` with `font-variant-numeric: tabular-nums`, avoiding slashed monospace zeros on architectural exhibition indices.
**The Self-Hosted Font Rule.** All production fonts load strictly from `/fonts/*.woff2` via `@font-face` with `font-display: swap`; zero third-party font stylesheets are requested.

## Layout

Desktop viewports (`>= 900px`) lock the opening first viewport to an architectural scale unit (`--u: min(calc(100vw / 1376), 1.25px)`) so the navigation lintel (`54u`), monumental name band (`204u`), marigold wayfinding ribbon (`54u`), cobalt featured chamber (`332u`), and opening catalog heads (`124u`) preserve exact comp proportions across `1280px`–`1600px`. Below the fold, a 6-column CSS grid lays out Row 1 (`02`, `03`, `04`) in exact thirds (`span 2`) and Row 2 (`05`, `06`) in balanced halves (`span 3`), transitioning smoothly to a 1-column stack under `900px` with wrapped filter tabs and `44px+` touch targets.

## Elevation & Depth

This system is **flat by construction**. Visual hierarchy comes from high-contrast architectural pigment bands (`concrete`, `marigold`, `cobalt`) and crisp `1.5px` structural rules (`colors.rule`), never from card drop shadows, glass blur, or frosted overlays. Interactive elevation is limited to a subtle `-1px` button lift and `-3px` specimen-plate hover shift using `cubic-bezier(0.16, 1, 0.3, 1)`.

### Named Rules
**The Single-Seam Rule.** Adjacent bands and rows share one `1.5px` carbon border (`colors.rule`); never stack container bottom borders on top of cell bottom borders to produce `3px` double seams.

## Shapes

Sharp architectural geometry dominates the page: `0px` corners on all bands, catalog grid cells, ledger rows, and capability columns. Small controlled radii appear strictly on interactive/inset elements—`4px` (`rounded.tag`) on compact status plaques, `6px` (`rounded.control`) on CTA buttons, and `8px` (`rounded.plate`) on the inset LienzoTab browser specimen container.

## Components

### Buttons
- **Shape:** Subtle architectural corner radius (`6px`), minimum height `46px` (`52px` in the closing contact chamber).
- **Primary (`button-primary`):** Solid marigold fill (`colors.marigold`), carbon ink text (`colors.ink`), medium-semibold weight (`500–600`), shifting to `colors.marigold-hover` and `-1px` vertical translate on hover.
- **Secondary Outline (`button-outline-light`):** Transparent fill on cobalt ground with `1.5px` white border (`rgba(246, 248, 250, 0.85)`) and `colors.white` text; fills with `rgba(246, 248, 250, 0.12)` on hover and switches to solid marigold (`is-copied`) during clipboard confirmation.

### Wayfinding Ribbon (`wayfinding-ribbon`)
- **Style:** Full-width `colors.marigold` strip bounded top and bottom by `1.5px solid colors.rule`.
- **State:** On desktop, a `3.5px` carbon indicator glides horizontally beneath the active filter button (`360ms cubic-bezier(0.16, 1, 0.3, 1)`). Below `900px`, tabs wrap cleanly across rows so every category remains visible without hidden scrolling.

### Catalog Exhibition Cells
- **Corner Style:** Sharp `0px` architectural grid cells separated by `1.5px` carbon hairlines.
- **Background:** `colors.concrete` at rest, lifting softly to `colors.concrete-light` on hover.
- **Structure:** Fixed `124u` upper head (`index — NAME` + technical metadata) separated by a `1px` soft hairline from the description, architecture provenance, status tag, and verified external link.

### Status Plaques (`status-tag`)
- **Style:** Compact `4px`-radius rectangular plaques (`padding: 4px 10px`, `0.82rem`, weight `600`) encoding honest software maturity: `live` (marigold fill, carbon ink), `lab` (cobalt fill, white ink), `open-source` (light concrete fill, hairline border), and `private-mvp` (deep concrete fill, muted slate ink).

### Navigation (`site-header`)
- **Style:** Cast-concrete 3-zone grid lintel (`noeramirez.dev` left, `Obras · Ecosistema · Contacto` center, `ES / EN` + `hola@noeramirez.dev` right) anchored by a `1.5px` bottom rule. Below `900px`, brand and `ES / EN` pair on Row 1 while primary links drop onto Row 2 above a soft divider.

## Do's and Don'ts

### Do:
- **Do** preserve the four-color mineral palette (`#e8e9ea`, `#0f3874`, `#df9c24`, `#0a0d14`) and let color commit across full structural bands.
- **Do** keep `01–06` numerals in `Hanken Grotesk 700` (`tabular-nums`) and load all fonts locally from `/fonts/*.woff2`.
- **Do** separate adjacent bands and columns with a single `1.5px` carbon hairline (`#141820`), never double borders.
- **Do** respect `prefers-reduced-motion` on the sliding wayfinding ribbon indicator and filter reveal animations.

### Don't:
- **Don't** add floating rounded card shadows, frosted glass blur, gradient text, or eyebrows/kickers above headings.
- **Don't** introduce decorative letter-badge squares or icon boxes above typographic headings.
- **Don't** dim filtered-out sections with low opacity (`<0.5`) that violates WCAG AA contrast; collapse non-matching sections cleanly instead.
- **Don't** crop inset raster specimen plates with `object-fit: cover` when their aspect ratio differs from the frame; use `object-fit: contain` on matching cobalt ground.
