---
name: noeramirez.dev — Midnight Sapphire Tech Portfolio
description: Dark midnight-navy and electric-cobalt independent software portfolio featuring bespoke dark-tech product plates and zero human portraits or landscapes.
colors:
  bg-obsidian: "#060d1a"
  bg-deep: "#091224"
  bg-surface: "#0d182d"
  bg-surface-hover: "#11203b"
  bg-surface-strong: "#152748"
  accent-primary: "#1862dc"
  accent-hover: "#1453be"
  accent-bright: "#5ca2ff"
  text-primary: "#f3f7fc"
  text-secondary: "#a1b3ce"
  text-muted: "#768baa"
  border-subtle: "rgba(120, 165, 255, 0.14)"
  border-medium: "rgba(120, 165, 255, 0.24)"
  status-live-text: "#6ee7b7"
  status-lab-text: "#8cc0ff"
  status-oss-text: "#dbe5f4"
  status-mvp-text: "#9eb0cb"
  white: "#ffffff"
typography:
  display:
    fontFamily: "'Mona Sans', system-ui, -apple-system, sans-serif"
    fontSize: "clamp(2.25rem, 4.35vw, 3.65rem)"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "'Mona Sans', system-ui, -apple-system, sans-serif"
    fontSize: "clamp(1.85rem, 3vw, 2.55rem)"
    fontWeight: 700
    lineHeight: 1.12
    letterSpacing: "-0.025em"
  title:
    fontFamily: "'Mona Sans', system-ui, -apple-system, sans-serif"
    fontSize: "1.24rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.015em"
  body:
    fontFamily: "'Hanken Grotesk', system-ui, -apple-system, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: "0em"
  label:
    fontFamily: "'Hanken Grotesk', system-ui, -apple-system, sans-serif"
    fontSize: "0.76rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "0.01em"
rounded:
  sm: "8px"
  md: "12px"
  lg: "14px"
  pill: "999px"
spacing:
  xs: "8px"
  sm: "14px"
  md: "24px"
  lg: "44px"
  xl: "72px"
components:
  button-primary:
    backgroundColor: "{colors.accent-primary}"
    textColor: "{colors.white}"
    rounded: "{rounded.sm}"
    padding: "11px 22px"
    height: "46px"
  button-primary-hover:
    backgroundColor: "{colors.accent-hover}"
    textColor: "{colors.white}"
  button-ghost:
    backgroundColor: "rgba(13, 24, 45, 0.78)"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.sm}"
    padding: "11px 22px"
    height: "46px"
  filter-bar:
    backgroundColor: "{colors.bg-surface}"
    textColor: "{colors.text-secondary}"
    rounded: "10px"
    padding: "4px"
  project-card:
    backgroundColor: "{colors.bg-surface}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.lg}"
    padding: "22px"
  status-pill-live:
    backgroundColor: "rgba(8, 34, 29, 0.88)"
    textColor: "{colors.status-live-text}"
    rounded: "{rounded.pill}"
    padding: "4px 10px"
  status-pill-lab:
    backgroundColor: "rgba(12, 32, 68, 0.9)"
    textColor: "{colors.status-lab-text}"
    rounded: "{rounded.pill}"
    padding: "4px 10px"
---

# Design System: noeramirez.dev — Midnight Sapphire Tech Portfolio

## Overview

**Creative North Star: "Midnight Sapphire Engineering Console"**

`noeramirez.dev` pairs a deep obsidian-navy architectural canvas (`bg-obsidian`) with crisp electric-cobalt interactive accents (`accent-primary`, `accent-bright`) to showcase shipped independent software, micro-SaaS tools, browser extensions, and developer infrastructure. Every visual surface is deliberately technical and atmospheric without human portraits, personal photos, or natural mountain landscapes—replaced instead by obsidian-glass computing geometry, subtle sapphire illumination, and bespoke 16:9 dark-UI project plates.

Surfaces step through calibrated midnight-navy tonal elevations separated by cool translucent blue hairlines (`border-subtle`) rather than heavy drop shadows. Typography stays sharp and self-hosted across Spanish (`/`) and English (`/en/`), pairing confident `Mona Sans` display headings with clean `Hanken Grotesk` UI prose and tabular numerals.

**Key Characteristics:**
- Deep midnight-sapphire grounds (`bg-obsidian`, `bg-deep`) alternating cleanly between sections, with lifted navy cards (`bg-surface`) framed by cool sapphire hairlines.
- WCAG AA electric-cobalt primary actions (`accent-primary` at `5.5:1` with white) paired with luminous sky-cobalt highlights (`accent-bright` at `7.47:1` on dark navy) for text accents, icons, and links.
- Bespoke 16:9 dark-technology visual plates (`object-fit: contain`) with zero human figures, zero landscapes, and inline maturity badges that never obstruct UI artwork.
- Responsive exponential ease-out motion (`cubic-bezier(0.16, 1, 0.3, 1)`) driving the sliding category filter pill, card reveal choreography, and subtle hover elevation.

## Colors

The palette builds around deep midnight-sapphire neutrals illuminated by two calibrated cobalt roles—an AA-compliant action fill and a luminous display/link accent—plus restrained semantic status tints.

### Primary
- **Electric Cobalt Action** (`colors.accent-primary`): Primary CTA buttons, active filter pill slider, skip-link surface, and text selection background. Calibrated to guarantee `5.5:1` contrast with pure white labels (`colors.white`).
- **Cobalt Action Deep** (`colors.accent-hover`): Hover and active state for primary buttons (`6.98:1` contrast with white).
- **Luminous Sapphire Accent** (`colors.accent-bright`): Hero role subtitle, brand surname highlight, technical stack labels, capability icons, primary project links, focus outlines, and interactive navigation underlines (`7.47:1` contrast on obsidian ground).

### Neutral
- **Obsidian Navy** (`colors.bg-obsidian`): Primary page ground, sticky header base, hero canvas, projects section, and closing footer.
- **Deep Sapphire Band** (`colors.bg-deep`): Alternating section ground for Capabilities (`#capacidades`) and the Ecosystem Architecture Ledger (`#ecosistema`), bounded by subtle horizontal hairlines.
- **Elevated Navy Surface** (`colors.bg-surface`): Resting background for the verified Info Card, Capability cards, Project showcase cards, Filter bar container, Ecosystem ledger card, and 404 card.
- **Hover Navy Surface** (`colors.bg-surface-hover`): Lifted interactive surface on card and ledger-row hover.
- **Strong Navy Surface** (`colors.bg-surface-strong`): Secondary control hover base and table header tint (`rgba(21, 39, 72, 0.45)`).
- **Frost White Ink** (`colors.text-primary`): Headlines, brand mark, primary card copy, and active navigation states.
- **Cool Slate Ink** (`colors.text-secondary`): Lead copy, body paragraphs, project summaries, and resting navigation links.
- **Muted Steel Ink** (`colors.text-muted`): Metadata labels, architecture notes, inactive language links, and footer copyright text.
- **Sapphire Hairline Subtle** (`colors.border-subtle`): Default `1px` structural stroke framing cards, header/section seams, and internal row dividers.
- **Sapphire Hairline Medium** (`colors.border-medium`): Stronger border for ghost buttons and emphasized interactive outlines.

### Semantic Status Tints
- **Live Production Mint** (`colors.status-live-text`): Text and matching border tint on deep pine-navy pill (`rgba(8, 34, 29, 0.88)`) for live production products (`En producción` / `Live`) and copied-email confirmation.
- **Lab Sky Blue** (`colors.status-lab-text`): Text and border tint on deep cobalt pill (`rgba(12, 32, 68, 0.9)`) for active R&D prototypes (`Laboratorio` / `Lab`).
- **Open Source Frost** (`colors.status-oss-text`): High-legibility cool silver pill for public GitHub repositories.
- **Private MVP Slate** (`colors.status-mvp-text`): Restrained neutral slate pill for private non-public prototypes (`MVP privado`).

### Named Rules
**The Split-Cobalt Contrast Rule.** Never put luminous sky-blue (`colors.accent-bright` or raw `#257cff`) behind white button text; always use `colors.accent-primary` for filled action surfaces (`>= 4.5:1`) and reserve `colors.accent-bright` for dark-ground text, icons, borders, and focus rings.
**The Blue-Tinted Neutral Rule.** Every dark ground, card surface, muted label, and hairline border carries a sapphire hue angle rather than flat charcoal gray, keeping atmospheric plates and UI surfaces unified.

## Typography

**Display Font:** `Mona Sans` (self-hosted variable `.woff2`, fallback `system-ui, -apple-system, sans-serif`)
**Body Font:** `Hanken Grotesk` (self-hosted variable `.woff2`, fallback `system-ui, -apple-system, sans-serif`)

**Character:** Tight-tracked `Mona Sans` (`700–800`) gives headlines, section titles, and project names a crisp technical-hardware presence, while `Hanken Grotesk` (`400–600`) provides effortless bilingual reading rhythm and clean tabular numerals across descriptions, filter counts, and infrastructure tables.

### Hierarchy
- **Display** (`800`, `clamp(2.25rem, 4.35vw, 3.65rem)`, `line-height: 1.05`, `-0.03em`): Hero author title (`Noé Ramírez Cortés`), paired with the `Mona Sans 600` sapphire role line (`clamp(1.35rem, 2.3vw, 1.95rem)`).
- **Headline** (`700`, `clamp(1.85rem, 3vw, 2.55rem)`, `line-height: 1.12`, `-0.025em`): Major section headings (`Construyendo software independiente...`, `Qué construyo`, `Proyectos destacados`, `Arquitectura del ecosistema`). Closing CTA headline scales slightly taller (`800`, `clamp(2rem, 3.8vw, 3.1rem)`).
- **Title** (`700`, `1.12rem–1.24rem`, `line-height: 1.2–1.25`): Project card headings (`1.24rem`), capability card headings (`1.12rem`), and verified info card values (`0.98rem`, `600`).
- **Body** (`400–500`, `0.94rem–1.14rem`, `line-height: 1.55–1.65`, max measure `54–60ch`): Hero lead copy, about paragraphs, capability descriptions, and project summaries.
- **Label** (`600–700`, `0.72rem–0.86rem`): Brand subtitle, status pills (`0.76rem`), stack lines (`0.86rem`), and uppercase ledger column headers (`0.78rem`, `0.06em` tracking).

### Named Rules
**The Self-Hosted Font Rule.** All production fonts load exclusively from `/fonts/*.woff2` (`mona-sans` and `hanken-grotesk` Latin/Latin-Ext subsets) with `font-display: swap`; zero third-party font stylesheets are requested.

## Layout

Content aligns inside a centered `1180px` container (`width: min(1180px, calc(100% - 48px))`, collapsing to `calc(100% - 32px)` below `900px`). Alternating full-bleed dark bands (`bg-obsidian` and `bg-deep`) create effortless scan rhythm across `clamp(64px, 7vw, 96px)` vertical padding:

- **Hero (`>= 900px`):** Full-bleed `clamp(560px, 76vh, 690px)` band with left-aligned copy (`max-width: 650px`) over a directional dark-navy scrim revealing the obsidian-glass monolith on the right `45%`. Below `900px`, the backdrop transitions into a dedicated `230px` framed top visual band above the H1 so the hero artwork stays visible without competing with text.
- **About Grid:** Two-column split (`1.25fr` narrative + `0.85fr` verified Info Card) collapsing cleanly to 1 column at `<= 899px`.
- **Capabilities & Projects:** 4-column Capabilities grid (stepping to 2 columns at `<= 1080px` and 1 column at `<= 899px`) and a symmetrical 2-column Projects showcase grid on desktop (`gap: 28px`, collapsing to 1 column at `<= 899px`) so all 8 featured 16:9 plates render crisp and balanced without orphan slots.
- **Ecosystem Ledger:** 4-column table grid on desktop (`1.25fr 1.45fr 1.1fr 128px`), turning into a 2-column compact card layout at `<= 1080px` and a single-column stack at `<= 899px`.

## Elevation & Depth

Depth is built through **tonal navy stepping and hairline framing**, not heavy elevation shadows. Resting cards sit on `colors.bg-surface` over `colors.bg-obsidian` or `colors.bg-deep` with a `1px solid colors.border-subtle` rim, lifting subtly (`translateY(-3px)` to `-4px`) with brighter surface fill (`colors.bg-surface-hover`) and sapphire border highlight (`rgba(92, 162, 255, 0.4)`) on hover. Directional gradients are reserved strictly for photographic legibility scrims over the hero and closing CTA backdrops.

### Shadow Vocabulary
- **Primary Button Ambient Glow** (`box-shadow: 0 8px 22px rgba(37, 124, 255, 0.28)`, hover `0 10px 26px rgba(37, 124, 255, 0.36)`): Subtle localized blue depth exclusively beneath solid primary buttons.

### Named Rules
**The Tonal-Step Rule.** Cards and panels rely on stepped navy surfaces and cool `1px` hairlines at rest; only solid primary CTAs carry an ambient blue shadow.

## Shapes

Controlled, modern hardware radii define the silhouette: `8px` (`rounded.sm`) on buttons and interactive pills inside bars, `10px` on icon chips and the filter-bar shell, `12px` (`rounded.md`) for medium framing, `14px` (`rounded.lg`) on cards, panels, and the ecosystem ledger container, and `999px` (`rounded.pill`) strictly for inline maturity status pills. Project preview frames enforce an exact `16 / 9` aspect ratio (`#071020` backing) matching the generated plates so artwork renders complete without edge cropping.

## Components

### Buttons
- **Shape:** Gently rounded hardware rectangle (`8px` radius), `min-height: 46px` (`40px` for compact header button), `gap: 9px`.
- **Primary (`button-primary`):** Solid `colors.accent-primary` fill with `colors.white` text and ambient cobalt shadow, darkening to `colors.accent-hover` with `-1px` vertical lift on hover.
- **Ghost (`button-ghost`):** Translucent dark navy fill (`rgba(13, 24, 45, 0.78)`) with `colors.border-medium` stroke and `colors.text-primary` text; shifts to deep strong navy with highlighted cobalt border on hover, and switches to pine-mint status styling (`is-copied`) on email copy confirmation.

### Interactive Filter Bar (`filter-bar`)
- **Style:** Elevated navy capsule (`colors.bg-surface`, `1px solid colors.border-subtle`, `10px` radius, `4px` inner padding) holding five category tabs (`Todos`, `Extensión`, `Micro-SaaS`, `IA & Audio`, `Open Source`).
- **State:** On desktop, an absolutely positioned `colors.accent-primary` sliding pill tracks the active tab smoothly (`320ms cubic-bezier(0.16, 1, 0.3, 1)`), while revealed cards animate gently upward (`cardReveal 280ms`). Below `900px`, active tabs fall back cleanly to direct solid background fills when wrapping across rows.

### Project Showcase Cards (`project-card`)
- **Corner Style:** `14px` radius (`rounded.lg`), `overflow: hidden`.
- **Media Frame:** Full-bleed `16 / 9` top stage on `#071020` with `object-fit: contain` and a slow `scale(1.03)` hover zoom (`420ms`).
- **Body & Footer:** `22px` horizontal padding with inline title + status pill row (`.project-title-row`), bright sapphire stack line, summary, muted architecture note, and a hairline-separated footer holding verified external links or an honest private-MVP note.

### Status Pills (`status-pill`)
- **Style:** Full-pill (`999px` radius), `4px 10px` padding, `0.76rem`, weight `600`, placed inline inside card headers and ecosystem ledger rows—never floating over project artwork.

### Navigation (`site-header`)
- **Style:** Sticky translucent obsidian bar (`rgba(6, 13, 26, 0.88)`) with `72px` desktop height, 3-zone grid (`brand-lockup` left, centered 5-link `nav-primary` with sliding sapphire hover underline, `ES / EN` switcher + primary CTA right). Simplified 2-column `.header-inner-simple` variant aligns the 404 utility header cleanly. Below `900px`, links drop onto a clean full-width second row above a hairline seam.

## Do's and Don'ts

### Do:
- **Do** keep primary filled buttons on `colors.accent-primary` (`#1862dc`) / `colors.accent-hover` (`#1453be`) so white labels exceed WCAG AA (`>= 5.5:1`).
- **Do** render all 16:9 project artwork with `aspect-ratio: 16 / 9` and `object-fit: contain` on `#071020`, keeping status pills inline in the card body below the artwork.
- **Do** preserve the dedicated `230px` framed top visual band for the hero monolith on viewports `<= 899px` so mobile visitors see the dark-tech artwork cleanly above the H1.
- **Do** keep all visual artwork strictly technological (obsidian hardware, luminous interfaces, audio waveforms, terminal panes) and respect `prefers-reduced-motion` across all animations.

### Don't:
- **Don't** place human portraits, silhouettes, personal photos, mountains, or natural landscapes anywhere in hero, card, or CTA artwork.
- **Don't** overlay badges, numbers, or chips on top of project screenshots where they can obscure interface details.
- **Don't** use raw `#257cff` or light sky-blue fills behind white button text (fails WCAG AA small-text contrast).
- **Don't** fabricate client logos, testimonials, years of experience, social links, or broken links to private repositories.
