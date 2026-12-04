# 04 — Catálogo de contenido y proyectos reales

Todos los proyectos registrados aquí corresponden a software real desarrollado por **Noé Ramírez Cortés** y verificado en su cuenta `noeramirezcortes`.

---

## 1. Inventario de lanzamiento (v1.0)

### 1) LienzoTab
- **Categoría:** Extensión de Chrome (`extension`)
- **Estado:** En producción (`live`)
- **Subdominio propio:** `lienzotab.noeramirez.dev`
- **Stack:** Chrome Manifest V3 · HTML · CSS · JavaScript · Chrome Storage API · Cloudflare Pages
- **Descripción ES:** Extensión de Google Chrome que transforma la nueva pestaña en un lienzo minimalista personalizado con cualquier color sólido o imagen propia, acompañada de su sitio web independiente de soporte y privacidad.
- **Descripción EN:** Google Chrome extension that replaces the new tab page with a clean personal canvas using any solid color or custom uploaded image, backed by its own dedicated static support and privacy site.
- **Nota técnica:** Arquitectura Manifest V3 sin dependencias externas ni telemetría; sitio estático desplegado de forma independiente en `lienzotab.noeramirez.dev`.
- **Enlaces públicos verificados:**
  - Sitio web: `https://lienzotab.noeramirez.dev`
  - Chrome Web Store: `https://chromewebstore.google.com/detail/lienzotab/lmghnghalkomillbacfcenedebcaflie`
- **Repo GitHub:** Privado (`noeramirezcortes/lienzotab` → no enlazar públicamente).

---

### 2) Musivox Lab
- **Categoría:** IA & Audio (`ai-audio`)
- **Estado:** Laboratorio en vivo (`lab`)
- **Stack:** FastAPI · Web Audio API · 3D Spectral Visualizer · Google DeepMind Lyria 3.5 · SQLite · Google Cloud Run
- **Descripción ES:** Plataforma de streaming de audio a 48 kHz con visualizador espectral esférico 3D en tiempo real, ecualizador gráfico circular de 6 bandas y estudio de síntesis musical impulsado por Google DeepMind Lyria 3.5.
- **Descripción EN:** 48 kHz audio streaming platform featuring a real-time 3D spherical soundwave visualizer, 6-band circular graphic EQ, and an AI music synthesis studio powered by Google DeepMind Lyria 3.5.
- **Nota técnica:** Procesamiento de audio en navegador con `AudioContext`, `AnalyserNode` y 6 nodos `BiquadFilterNode`, servido desde FastAPI en Google Cloud Run con autenticación y control de créditos.
- **Enlace público verificado:**
  - Laboratorio en Cloud Run: `https://musivox-lab-213181152987.us-central1.run.app`
- **Repo GitHub:** Privado (`noeramirezcortes/Musivox-Lab` → no enlazar públicamente).

---

### 3) ShotAPI
- **Categoría:** Micro-SaaS (`micro-saas`)
- **Estado:** En vivo / Beta (`live`)
- **Stack:** Cloudflare Workers · Cloudflare R2 · Node.js · Express · Puppeteer · PBKDF2-SHA256 · Google Auth
- **Descripción ES:** API y aplicación web micro-SaaS para capturar pantallas completas (`fullPage`) de sitios web en PNG, con cuentas de usuario, almacenamiento aislado en Cloudflare R2 y rotación automática FIFO según plan.
- **Descripción EN:** Full-page PNG website screenshot API and micro-SaaS web app with email/Google authentication, per-user isolated Cloudflare R2 storage buckets, automatic FIFO rotation, and tiered plans.
- **Nota técnica:** Capturador directo con *auth-gate* sin pérdida de URL, almacenamiento segmentado `users/{userId}/screenshots/` en R2 y ciclo completo de baja definitiva de cuenta.
- **Enlace público verificado:**
  - Aplicación / Demo: `https://shotapi.appdeejemplo.site/`
- **Repo GitHub:** Privado (`noeramirezcortes/shotapi` → no enlazar públicamente).

---

### 4) PromptVault
- **Categoría:** Herramienta Web / Edge (`micro-saas`)
- **Estado:** MVP privado (`private-mvp`)
- **Stack:** TypeScript · Cloudflare Workers · Cloudflare D1 (SQLite Edge) · Wrangler
- **Descripción ES:** Biblioteca personal full-stack para almacenar, etiquetar y administrar prompts de inteligencia artificial sobre Cloudflare Workers y base de datos distribuida D1.
- **Descripción EN:** Full-stack personal library to store, organize, and manage AI prompts built on Cloudflare Workers and edge-distributed Cloudflare D1 SQLite migrations.
- **Nota técnica:** Diseñada con migraciones SQLite reproducibles (`promptvault-db`) y arquitectura preparada para despliegue privado protegido con Cloudflare Access.
- **Enlaces públicos:** Ninguno todavía (se presenta con honestidad como herramienta interna / MVP privado sin botón roto).

---

### 5) Ruleta de la Suerte (`rulet-online`)
- **Categoría:** Web App Open Source (`web-app`)
- **Estado:** Open Source (`open-source`)
- **Stack:** HTML5 · CSS3 · Vanilla JavaScript · Canvas/Audio API · LocalStorage · i18n ES/EN
- **Descripción ES:** Ruleta aleatoria online sin dependencias ni compilación, con física de frenado suave, sonido de tics opcional, modo día/noche, atajos de teclado, historial de resultados y soporte bilingüe ES/EN.
- **Descripción EN:** Zero-dependency online random decision wheel built with vanilla HTML, CSS, and JavaScript, featuring smooth braking physics, tick audio, day/night themes, keyboard shortcuts, and bilingual ES/EN routes.
- **Nota técnica:** Carpeta estática pura (`public/`), accesible con foco visible, etiquetas ARIA y respeto a `prefers-reduced-motion`.
- **Enlace público verificado:**
  - Código en GitHub: `https://github.com/noeramirezcortes/rulet-online`

---

### 6) WezTerm para Windows — Noe+IA
- **Categoría:** Herramienta para desarrolladores (`dev-tool`)
- **Estado:** Open Source (`open-source`)
- **Stack:** Lua · WezTerm · Git Bash · PowerShell · Windows WSL (Kali / Ubuntu)
- **Descripción ES:** Configuración curada en Lua y guía en español (proyecto educativo Noe+IA) para organizar consolas en pestañas y paneles en Windows con selector dinámico de shells, tema Tokyo Night y JetBrains Mono.
- **Descripción EN:** Curated Lua configuration and Spanish documentation (Noe+IA educational project) for managing Windows terminal tabs and split panes across Git Bash, PowerShell, CMD, and WSL with Tokyo Night styling.
- **Nota técnica:** Uso de `InputSelector` nativo de WezTerm para elegir consola al vuelo al dividir paneles (`Ctrl+H` / atajos personalizados).
- **Enlace público verificado:**
  - Código y guía en GitHub: `https://github.com/noeramirezcortes/wezterm-terminal-config`

---

## 2. Datos de perfil y contacto confirmados

- **Nombre:** Noé Ramírez Cortés
- **Dominio:** `noeramirez.dev`
- **Correo principal:** `hola@noeramirez.dev`
- **GitHub:** `https://github.com/noeramirezcortes`
- **Iniciativa educativa asociada:** Noe+IA

---

## 3. Cómo agregar un nuevo proyecto en 3 minutos

Cuando lances una nueva extensión, app o micro-SaaS:

1. Despliega el nuevo proyecto en su **propio repositorio** y su **propio proyecto de Cloudflare Pages** (ej. `miapp.noeramirez.dev`).
2. En `noeramirez-web`, abre `src/data/projects.ts`.
3. Agrega un nuevo objeto `ProjectEntry` con `slug`, `name`, `year`, `category`, `status`, `tagline` (`es`/`en`), `summary` (`es`/`en`), `architectureNote` (`es`/`en`), `stack` y `links`.
4. Ejecuta `npm run build` para verificar tipos y compilación local.
5. Haz `git commit` y `git push` a `main`: Cloudflare Pages actualizará `https://noeramirez.dev` y `https://noeramirez.dev/en/` automáticamente en ~30 segundos.
