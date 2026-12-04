# 04 — Catálogo de contenido y proyectos reales

Todos los proyectos y dominios registrados aquí corresponden a software real desarrollado por **Noé Ramírez Cortés**, verificado en **GitHub** (`noeramirezcortes`), **Cloudflare** (4 dominios activos, 10 Pages/Workers) y **Google Cloud Run**.

---

## 1. Catálogo principal (8 proyectos verificados)

### 1) LienzoTab
- **Categoría:** Web & Extensión (`web-tools`) · **Estado:** En producción (`live`)
- **Dominio propio:** `https://lienzotab.noeramirez.dev` (Cloudflare Pages `lienzotab`)
- **Chrome Web Store:** `https://chromewebstore.google.com/detail/lienzotab/lmghnghalkomillbacfcenedebcaflie`
- **Stack:** Chrome Manifest V3 · HTML · CSS · JavaScript · Chrome Storage API · Cloudflare Pages
- **Repo GitHub:** Privado (`noeramirezcortes/lienzotab` → no enlazar públicamente).

### 2) Musivox Lab
- **Categoría:** IA & Audio (`ai-audio`) · **Estado:** En producción (`live`)
- **Dominio propio:** `https://musivoxlab.click/` (Google Cloud Run custom domain)
- **Stack:** FastAPI · Web Audio API · 3D Spectral Visualizer · Google DeepMind Lyria 3.5 · SQLite · Google Cloud Run
- **Nota técnica:** Streaming de audio 48 kHz, ecualizador circular de 6 bandas, aislamiento de pistas por usuario, descargas autenticadas y modo compositor.
- **Repo GitHub:** Privado (`noeramirezcortes/Musivox-Lab` → no enlazar públicamente).

### 3) YaDale
- **Categoría:** Web & Extensión (`web-tools`) · **Estado:** En producción (`live`)
- **Dominio propio:** `https://yadale.click/` (Cloudflare Worker `yadale-clik`)
- **Stack:** React 19 · Vite 6 · Tailwind CSS v4 · TypeScript · Cloudflare Workers
- **Nota técnica:** Portal de micro-herramientas web gratuitas sin registro (sorteador de nombres, equipos aleatorios, moneda 3D, dados, temporizador, generador criptográfico de 256 bits) 100 % en navegador.
- **Repo GitHub:** Privado (`noeramirezcortes/yadale_clik` → no enlazar públicamente).

### 4) Tareitas
- **Categoría:** Micro-SaaS (`micro-saas`) · **Estado:** En producción (`live`)
- **Dominio propio:** `https://tareitas.online/` (Cloudflare Worker `tareitas-crud`)
- **Stack:** React 19 · Vite 8 · TypeScript · Tailwind CSS 4 · shadcn/ui · Supabase (PostgreSQL + Auth + RLS) · Stripe · Cloudflare Workers Static Assets
- **Nota técnica:** SaaS multi-tenant de gestión de tareas por organización y workspaces, límites en servidor con PostgreSQL RLS y webhooks de Stripe en Edge Functions.
- **Repo GitHub:** Privado (`noeramirezcortes/tareitas-crud` → no enlazar públicamente).

### 5) ShotAPI
- **Categoría:** Micro-SaaS (`micro-saas`) · **Estado:** En producción (`live`)
- **Subdominio:** `https://shotapi.appdeejemplo.site/` (Cloudflare Worker `shotapi` + R2 `shotapi-screenshots`)
- **Stack:** Cloudflare Workers · Cloudflare R2 · Browser Rendering · Node.js · PBKDF2-SHA256 · Google Auth
- **Repo GitHub:** Privado (`noeramirezcortes/shotapi` → no enlazar públicamente).

### 6) PromptVault
- **Categoría:** Micro-SaaS (`micro-saas`) · **Estado:** Laboratorio (`lab`)
- **Subdominio:** `https://promptvault.appdeejemplo.site/` (Cloudflare Worker `promptvault` + D1 `promptvault-db`)
- **Stack:** TypeScript · Cloudflare Workers · Cloudflare D1 (SQLite Edge) · Wrangler
- **Repo GitHub:** Privado (`noeramirezcortes/promptvault` → no enlazar públicamente).

### 7) Ruleta de la Suerte (`rulet-online`)
- **Categoría:** Open Source (`open-source`) · **Estado:** En producción (`live`)
- **Subdominio en producción:** `https://ruleta.yadale.click/` (Cloudflare Worker `rulet-online`)
- **Código público:** `https://github.com/noeramirezcortes/rulet-online`
- **Stack:** HTML5 · CSS3 · Vanilla JavaScript · Cloudflare Workers · i18n ES/EN

### 8) WezTerm para Windows — Noe+IA
- **Categoría:** Open Source (`open-source`) · **Estado:** Open Source (`open-source`)
- **Código público:** `https://github.com/noeramirezcortes/wezterm-terminal-config`
- **Stack:** Lua · WezTerm · Git Bash · PowerShell · Windows WSL · Tokyo Night

---

## 2. Laboratorio y prácticas (`*.appdeejemplo.site`)

Todos servidos desde Cloudflare Workers independientes en el dominio `appdeejemplo.site`:
- `https://shotapi.appdeejemplo.site/` — ShotAPI (Worker + R2)
- `https://promptvault.appdeejemplo.site/` — PromptVault (Worker + D1)
- `https://nexusia.appdeejemplo.site/` — Nexus IA (`noeramirezcortes/landingpage-cmdc`, práctica landing React + Canvas + GSAP)
- `https://elotes.appdeejemplo.site/` — Don Elote (`noeramirezcortes/elotes-site`, práctica de sitio local)
- `https://memelas.appdeejemplo.site/` — La Comalería (`noeramirezcortes/memelas-site`, práctica de sitio local)

---

## 3. Datos de perfil y contacto confirmados

- **Nombre:** Noé Ramírez Cortés
- **Dominio principal:** `noeramirez.dev`
- **Correo principal:** `hola@noeramirez.dev`
- **GitHub:** `https://github.com/noeramirezcortes`
- **Iniciativa educativa asociada:** Noe+IA

---

## 4. Cómo agregar un nuevo proyecto en 3 minutos

1. Despliega el nuevo proyecto en su **propio repositorio** y su **propio Cloudflare Pages / Worker** (ej. `miapp.noeramirez.dev`).
2. Agrega su lámina 16:9 en `public/assets/plates/proj-miapp.png`.
3. En `src/data/projects.ts`, añade el objeto `ProjectEntry` en `PROJECTS` y su ruta en `ECOSYSTEM_ROUTES` (o `SANDBOX_ROUTES` si es práctica).
4. Actualiza el contador del filtro `Todos` en `src/i18n/ui.ts`, ejecuta `npm run build` y haz `git push origin main`.
