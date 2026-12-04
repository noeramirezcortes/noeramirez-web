# 03 — Arquitectura técnica (`noeramirez.dev`)

## 1. Elección del stack

**Stack elegido:** **Astro 5 + TypeScript (modo estático puro `output: 'static'`)** desplegado en **Cloudflare Pages**.

### Por qué este stack encaja con `noeramirez.dev`
- **Rendimiento nativo en el Edge:** Astro entrega HTML y CSS estáticos con **0 KB de JavaScript innecesario**; el único JS mínimo es el estrictamente interactivo (filtrado de catálogo, copiar correo y micro-interacciones).
- **Escalabilidad de contenido sin CMS pesado:** cada nuevo producto (extensión, micro-SaaS, app o repo OSS) se declara en una estructura tipada de TypeScript (`src/data/projects.ts`) o Content Collections con validación en tiempo de build.
- **i18n limpio y SEO superior:** genera rutas estáticas reales (`/index.html` para español y `/en/index.html` para inglés), etiquetas `hreflang` exactas y `sitemap-index.xml` automático mediante `@astrojs/sitemap`.
- **Cero acoplamiento con el runtime de Cloudflare:** al ser 100 % estático, Cloudflare Pages lo compila en segundos y lo sirve globalmente desde su red CDN gratuita sin límites de invocación de Workers.

---

## 2. Estructura de carpetas del proyecto

```text
noeramirez-web/
├── docs/                           # Documentación viva del proyecto y fases
│   ├── README.md
│   ├── 01-VISION-Y-ALCANCE.md
│   ├── 02-FASES-DEL-PROYECTO.md
│   ├── 03-ARQUITECTURA-TECNICA.md
│   ├── 04-CONTENIDO-Y-PROYECTOS.md
│   ├── 05-DESPLIEGUE-GITHUB-CLOUDFLARE.md
│   └── 06-MANTENIMIENTO-Y-ECOSISTEMA.md
├── public/                         # Archivos estáticos servidos tal cual en la raíz
│   ├── _headers                    # Cabeceras HTTP de seguridad y caché (Cloudflare Pages)
│   ├── _redirects                  # Reglas de redirección limpias
│   ├── robots.txt                  # Directivas para buscadores + ruta del sitemap
│   ├── favicon.svg                 # Identidad de pestaña
│   ├── fonts/                      # Fuentes autoalojadas (cero dependencia de CDNs externos)
│   └── images/                     # Assets visuales y placas producidas para el sitio
├── src/
│   ├── components/                 # Componentes Astro modulares (Hero, ProjectCatalog, Ecosystem, Contact, Footer)
│   ├── data/
│   │   └── projects.ts             # Fuente única de verdad tipada para proyectos (ES y EN)
│   ├── i18n/
│   │   ├── ui.ts                   # Textos de interfaz en ES y EN
│   │   └── utils.ts                # Utilidades de idioma y enlaces alternos
│   ├── layouts/
│   │   └── BaseLayout.astro        # Shell HTML5, meta tags SEO, Open Graph, hreflang y fuentes
│   ├── pages/
│   │   ├── index.astro             # Portada principal en Español (/)
│   │   ├── en/
│   │   │   └── index.astro         # Portada principal en Inglés (/en/)
│   │   └── 404.astro               # Página de error 404 bilingüe y útil
│   └── styles/
│       └── global.css              # Design tokens, tipografía, layout y animaciones respetuosas
├── .impeccable/                    # Artefactos persistentes del sistema de diseño
├── PRODUCT.md                      # Contexto duradero del producto
├── DESIGN.md                       # Documentación del sistema visual (generada al finalizar build)
├── astro.config.mjs                # Configuración Astro (`site: 'https://noeramirez.dev'`, sitemap, i18n)
├── tsconfig.json                   # TypeScript estricto
└── package.json                    # Scripts `dev`, `build`, `preview`, `check`
```

---

## 3. Modelo de datos de proyectos (`src/data/projects.ts`)

Cada proyecto sigue un contrato TypeScript estricto para garantizar paridad entre español e inglés y evitar enlaces inválidos:

```ts
export type ProjectCategory =
  | 'extension'
  | 'micro-saas'
  | 'ai-audio'
  | 'web-app'
  | 'dev-tool';

export type ProjectStatus = 'live' | 'lab' | 'open-source' | 'private-mvp';

export interface LocalizedText {
  es: string;
  en: string;
}

export interface ProjectLink {
  kind: 'website' | 'chrome-store' | 'live-demo' | 'github';
  url: string;
  label: LocalizedText;
}

export interface ProjectEntry {
  slug: string;
  name: string;
  year: string;
  category: ProjectCategory;
  status: ProjectStatus;
  featured?: boolean;
  domain?: string;                 // ej. "lienzotab.noeramirez.dev"
  tagline: LocalizedText;
  summary: LocalizedText;
  architectureNote: LocalizedText; // Detalle técnico honesto del sistema
  stack: string[];
  links: ProjectLink[];            // Solo URLs públicas verificadas (nunca repos privados)
}
```

### Regla de integridad de enlaces
- Si un repositorio es **privado** (como `lienzotab`, `Musivox-Lab`, `shotapi` o `promptvault`), **nunca** se incluye un enlace a `github.com/noeramirezcortes/<repo>` porque mostraría un 404 al visitante.
- En su lugar, se enlaza el **sitio en producción**, **Chrome Web Store**, **demo pública** o se indica honestamente su estado (*MVP privado / en desarrollo*).

---

## 4. Estrategia bilingüe (i18n) y SEO

| Aspecto | Español (principal) | Inglés |
|---|---|---|
| Ruta | `https://noeramirez.dev/` | `https://noeramirez.dev/en/` |
| Atributo `<html lang>` | `es` | `en` |
| `rel="canonical"` | `https://noeramirez.dev/` | `https://noeramirez.dev/en/` |
| `hreflang="es"` | `https://noeramirez.dev/` | `https://noeramirez.dev/` |
| `hreflang="en"` | `https://noeramirez.dev/en/` | `https://noeramirez.dev/en/` |
| `hreflang="x-default"` | `https://noeramirez.dev/` | `https://noeramirez.dev/` |

- **Sin redirecciones forzadas por IP:** los buscadores y los usuarios con enlaces directos deben poder abrir `/` o `/en/` sin sorpresas; el selector de idioma visible en la cabecera permite alternar al instante.
- **Datos estructurados JSON-LD:** esquema `Person` + `WebSite` en `<head>` vinculando `https://noeramirez.dev`, `hola@noeramirez.dev` y `https://github.com/noeramirezcortes`.

---

## 5. Seguridad y caché en Cloudflare Pages (`public/_headers`)

Se incluirán cabeceras HTTP de producción en `public/_headers`:
- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: DENY`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy: camera=(), microphone=(), geolocation=()`
- Caché larga inmutable (`Cache-Control: public, max-age=31536000, immutable`) para `/_astro/*` y `/fonts/*`.

---

## 6. Control de versiones (`.gitignore`)

**Qué SÍ se sube a Git:**
- Código fuente (`src/`, `public/`, `astro.config.mjs`, `package.json`, `package-lock.json`, `tsconfig.json`)
- Documentación (`docs/`, `README.md`, `PRODUCT.md`, `DESIGN.md`)
- Artefactos persistentes de diseño: `.impeccable/config.json`, `.impeccable/surfaces/`, `.impeccable/design.json`, `.impeccable/live/config.json` (si aplica)

**Qué NO se sube a Git:**
- `node_modules/`, `dist/`, `.astro/`, `.env*`
- Directorios efímeros de sesión/capturas: `.impeccable/mocks/`, `.impeccable/review/`, `.impeccable/questions/`, `.impeccable/build/`, `.impeccable/config.local.json`
