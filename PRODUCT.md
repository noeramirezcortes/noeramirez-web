# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

delegated: Astro + TypeScript (static output for Cloudflare Pages). Selected because it produces zero-JS-by-default static HTML/CSS at the Cloudflare edge, provides typed Content Collections so each new extension, app, or micro-SaaS can be added cleanly in minutes, and natively supports bilingual routing (`/` for Spanish and `/en/` for English) with clean SEO metadata and sitemap generation.

## Users

1. **Indie product users & early adopters:** People discovering Noé's Chrome extensions, web apps, AI experiments, and micro-SaaS tools (e.g., via Chrome Web Store, `lienzotab.noeramirez.dev`, GitHub, or shared links) who want to see what else Noé has built, try live tools immediately, or find official support/contact channels.
2. **Engineering recruiters, founders & freelance clients:** Technical decision-makers evaluating Noé Ramírez Cortés's full-stack engineering, cloud/edge infrastructure (Cloudflare Workers, R2, D1, Pages, Google Cloud Run), AI integration, and product-shipping discipline before reaching out for collaborations or roles.

## Product Purpose

`noeramirez.dev` is the central personal portfolio and independent product hub for **Noé Ramírez Cortés**. It gives every standalone project—browser extensions, micro-SaaS platforms, AI labs, web apps, and open-source developer utilities—a clean home index without coupling their repositories or deployments together. Success means a first-time visitor immediately understands who Noé is, what real software he ships, can explore and launch his featured projects with clear technical context in Spanish or English, and can reach him directly at `hola@noeramirez.dev` or on GitHub.

## Positioning

Unlike a static resume template or a generic link-in-bio directory, `noeramirez.dev` functions as a live indie studio index and engineering catalog: every entry represents real shipped software running on its own clean architecture and repository, documented with honest technical provenance (runtime, stack, live launch path or public source) and built to scale effortlessly as new products launch under `*.noeramirez.dev`.

## Operating Context

- **Primary domain:** `https://noeramirez.dev` (canonical apex) with `https://www.noeramirez.dev` redirecting cleanly to the apex domain.
- **Subdomain ecosystem:** Independent projects live in separate repositories and separate Cloudflare Pages / cloud deployments linked from this hub (e.g., `https://lienzotab.noeramirez.dev`).
- **Hosting & CI/CD:** GitHub repository `noeramirezcortes/noeramirez-web` connected to Cloudflare Pages with automatic builds on `main` and preview deployments on branches/PRs.
- **Email preservation constraint:** `hola@noeramirez.dev` runs on Namecheap Private Email; DNS changes on Cloudflare must preserve MX (`mx1.privateemail.com`, `mx2.privateemail.com`) and SPF TXT records.
- **Maintenance workflow:** Adding a future project requires adding a single structured project record (ES + EN metadata) and committing to `main`, with no layout rewrite needed.

## Capabilities and Constraints

- **Bilingual experience (ES primary / EN secondary):** Default root `/` serves Spanish; `/en/` serves English, with a clear language toggle preserving page context, proper `lang` attributes, and `hreflang` alternate links.
- **Catalog of real shipped software:** Filterable or scannable showcase of Noé's projects across categories (Chrome Extensions, Micro-SaaS, AI & Audio, Web Apps, Developer Tools / Open Source), distinguishing live public tools, live lab demos, and public GitHub repositories without ever linking to private 404 repository URLs.
- **Architecture & craft overview:** Concise engineering profile highlighting core capabilities grounded in shipped work (Cloudflare Edge — Pages/Workers/R2/D1, TypeScript/Node.js/Astro, Chrome Extensions Manifest V3, Web Audio & AI synthesis, Linux/Windows developer tooling).
- **Direct contact:** Clear contact path via `mailto:hola@noeramirez.dev` and GitHub (`https://github.com/noeramirezcortes`), without fake contact forms that have no backend configured.
- **Undecided / open facts (must not be fabricated):**
  - Personal portrait photo / headshot (none provided yet).
  - LinkedIn, X/Twitter, or YouTube URLs (not yet confirmed).
  - Formal job title / employment availability status beyond indie creator & software developer.
  - Download counts, user counts, revenue metrics, or client testimonials (none confirmed; do not invent).

## Brand Commitments

- **Identity:** Noé Ramírez Cortés (`noeramirez.dev`), independent software creator and developer (also publishes educational/developer resources under `Noe+IA`).
- **Voice:** Direct, honest, builder-first, technically precise without hype or empty buzzwords. Native natural Spanish on `/` and idiomatic, crisp English on `/en/`.
- **Clean multi-project separation:** Each product remains independent in its own repo and URL; `noeramirez.dev` links out cleanly and serves as the canonical personal home.
- **User-pinned visual world (2026-12-03 redesign):** Dark midnight-navy / sapphire technology portfolio (`#060D1A` ground, elevated dark-navy bordered cards, crisp white headings, luminous cobalt-blue `#257CFF` actions), atmospheric dark technology imagery (obsidian glass monolith, circuitry, and custom dark UI previews per project), strictly **no human portrait/body** and **no natural landscapes/mountains**.

## Evidence on Hand

Verified directly from Noé's confirmed GitHub repositories (`noeramirezcortes`), Cloudflare account (`a70e915fb9e005544e247837f7128b0e`), and Google Cloud Run custom domain:

1. **LienzoTab** *(Chrome Extension — Manifest V3, HTML/CSS/JS, Cloudflare Pages)*
   - Live product site: `https://lienzotab.noeramirez.dev`
   - Chrome Web Store: `https://chromewebstore.google.com/detail/lienzotab/lmghnghalkomillbacfcenedebcaflie`
   - Repo: private (`noeramirezcortes/lienzotab` — do not link GitHub URL publicly).
2. **Musivox Lab** *(AI & Audio Platform — FastAPI, Web Audio API, 3D Spectral Visualizer, Google DeepMind Lyria 3.5, Google Cloud Run)*
   - Production custom domain: `https://musivoxlab.click/` (Google Cloud Run custom domain with per-user track isolation, composer mode, and authenticated downloads).
   - Repo: private (`noeramirezcortes/Musivox-Lab` — do not link GitHub URL publicly).
3. **YaDale** *(Web Tools Hub — React 19, Vite 6, Tailwind CSS v4, TypeScript, Cloudflare Workers)*
   - Live production domain: `https://yadale.click/` (instant zero-signup browser micro-tools: name picker, team generator, 3D coin, dice, timer, 256-bit crypto RNG).
   - Repo: private (`noeramirezcortes/yadale_clik` — do not link GitHub URL publicly).
4. **Tareitas** *(Multi-Tenant SaaS — React 19, Vite 8, TypeScript, Tailwind 4, shadcn/ui, Supabase PostgreSQL/Auth/RLS, Stripe, Cloudflare Workers Static Assets)*
   - Live production domain: `https://tareitas.online/` (organization/workspace task manager with tested PostgreSQL RLS isolation and Stripe billing webhooks).
   - Repo: private (`noeramirezcortes/tareitas-crud` — do not link GitHub URL publicly).
5. **ShotAPI** *(Micro-SaaS & Web API — Cloudflare Workers, Cloudflare R2, Browser Rendering, Node.js)*
   - Live URL: `https://shotapi.appdeejemplo.site/` (full-page PNG screenshot SaaS with per-user R2 folders and FIFO rotation).
   - Repo: private (`noeramirezcortes/shotapi` — do not link GitHub URL publicly).
6. **PromptVault** *(Full-Stack Edge Web App — TypeScript, Cloudflare Workers, Cloudflare D1 SQLite)*
   - Live demo URL: `https://promptvault.appdeejemplo.site/` (personal AI prompt library backed by `promptvault-db` on Cloudflare D1).
   - Repo: private (`noeramirezcortes/promptvault` — do not link GitHub URL publicly).
7. **Ruleta de la Suerte / Rulet Online** *(Open-Source Web App — Vanilla HTML, CSS, JavaScript, Cloudflare Workers)*
   - Live production subdomain: `https://ruleta.yadale.click/`
   - Public GitHub repo: `https://github.com/noeramirezcortes/rulet-online`
8. **WezTerm para Windows (Noe+IA)** *(Open-Source Developer Config — Lua, Windows Terminal/WSL)*
   - Public GitHub repo: `https://github.com/noeramirezcortes/wezterm-terminal-config`

- **Practice & Demo Sandbox (`*.appdeejemplo.site` on Cloudflare Workers):**
  - `https://shotapi.appdeejemplo.site/` (ShotAPI), `https://promptvault.appdeejemplo.site/` (PromptVault), `https://nexusia.appdeejemplo.site/` (`landingpage-cmdc`), `https://elotes.appdeejemplo.site/` (`elotes-site`), `https://memelas.appdeejemplo.site/` (`memelas-site`).

- **Confirmed contact & profile:**
  - Email: `hola@noeramirez.dev`
  - GitHub: `https://github.com/noeramirezcortes`
- **Explicit absences (do not fabricate):** Portrait photography, LinkedIn/X URLs, user/download statistics, customer logos, testimonials.

## Product Principles

1. **Shipped software speaks first:** Lead with real, inspectable products and honest engineering details rather than generic self-promotion or inflated claims.
2. **Independent by design:** Keep `noeramirez.dev` lightweight and decoupled so launching a new extension, app, or micro-SaaS never creates risk or friction for existing projects.
3. **Bilingual parity, never an afterthought:** Both Spanish (`/`) and English (`/en/`) must feel natively written, complete, and consistent in project coverage.
4. **Honest provenance over placeholder polish:** Only publish verified links, real stack details, and working interactive controls; never invent metrics, dead links, or fake backend forms.

## Accessibility & Inclusion

- Target WCAG 2.1 AA color contrast and readable type scales across desktop and mobile viewports.
- Semantic HTML5 landmarks (`header`, `nav`, `main`, `section`, `footer`), skip-to-content link, visible focus states, full keyboard operability, and proper `lang` / `hreflang` attributes for bilingual screen-reader support.
- Respect `prefers-reduced-motion` for all transitions and interactive animations.
