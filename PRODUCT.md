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

Verified directly from Noé's confirmed GitHub repositories (`noeramirezcortes`) and shipped assets:

1. **LienzoTab** *(Chrome Extension — Manifest V3, HTML/CSS/JS, Cloudflare Pages)*
   - Description: Google Chrome extension that replaces the new tab page with a personalized solid color or custom uploaded image, accompanied by a dedicated static product/support/privacy site.
   - Live product site: `https://lienzotab.noeramirez.dev`
   - Chrome Web Store: `https://chromewebstore.google.com/detail/lienzotab/lmghnghalkomillbacfcenedebcaflie`
   - Repo: private (`noeramirezcortes/lienzotab` — do not link GitHub URL publicly).
2. **Musivox Lab** *(AI & Audio Platform — FastAPI, Web Audio API, 3D Spectral Visualizer, Google DeepMind Lyria 3.5, Google Cloud Run)*
   - Description: 48kHz audio streaming platform, real-time 3D spherical soundwave visualizer, 6-band circular EQ, and AI music synthesis studio powered by Google DeepMind Lyria 3.5.
   - Live lab URL: `https://musivox-lab-213181152987.us-central1.run.app`
   - Repo: private (`noeramirezcortes/Musivox-Lab` — do not link GitHub URL publicly).
3. **ShotAPI** *(Micro-SaaS & Web API — Cloudflare Workers, Cloudflare R2, Node.js, Express, Puppeteer)*
   - Description: Full-page PNG website screenshot API and SaaS web app featuring email/Google authentication, isolated per-user R2 storage folders, automatic FIFO storage rotation, and tiered usage plans.
   - Live demo/production URL listed in repo: `https://shotapi.appdeejemplo.site/`
   - Repo: private (`noeramirezcortes/shotapi` — do not link GitHub URL publicly).
4. **PromptVault** *(Full-Stack Web App — TypeScript, Cloudflare Workers, Cloudflare D1)*
   - Description: Personal full-stack library to store, organize, and manage AI prompts backed by Cloudflare D1 SQLite migrations and edge runtime deployment.
   - Status: Private MVP / internal edge tool (`noeramirezcortes/promptvault` — no public URL yet; present honestly as private/in-development tool without a broken link).
5. **Ruleta de la Suerte / Rulet Online** *(Open-Source Web App — Vanilla HTML, CSS, JavaScript)*
   - Description: Zero-dependency bilingual (ES/EN) online random wheel featuring smooth braking physics, optional tick audio, confetti, verdict history, day/night themes, keyboard shortcuts, and `localStorage` persistence.
   - Public GitHub repo: `https://github.com/noeramirezcortes/rulet-online`
6. **WezTerm para Windows (Noe+IA)** *(Open-Source Developer Config — Lua, Windows Terminal/WSL)*
   - Description: Curated WezTerm Lua configuration and Spanish documentation for organizing Windows tabs and split panes across Git Bash, PowerShell, CMD, and Kali/WSL with Tokyo Night theme and JetBrains Mono.
   - Public GitHub repo: `https://github.com/noeramirezcortes/wezterm-terminal-config`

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
