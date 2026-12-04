# 02 — Fases del proyecto (`noeramirez.dev`)

Plan de ejecución integral desde la definición inicial hasta la puesta en producción en **Cloudflare Pages** con los dominios `noeramirez.dev` y `www.noeramirez.dev`.

---

## Resumen de fases

| Fase | Nombre | Objetivo principal | Estado |
|---|---|---|---|
| **Fase 0** | Definición y documentación | Cerrar `PRODUCT.md`, preferencias de diseño y suite completa en `docs/`. | **Completada** |
| **Fase 1** | Dirección visual y comp aprobado | Definir el mundo visual único (comp-first), elegir dirección y aprobar comp de referencia. | **Completada** |
| **Fase 2** | Base técnica Astro + modelo de datos | Inicializar Astro + TypeScript, rutas i18n (`/`, `/en/`), catálogo tipado de proyectos y assets. | **Completada** |
| **Fase 3** | Construcción de la interfaz | Implementar el primer viewport fiel al comp, catálogo interactivo, perfil técnico, contacto y versión EN. | **Completada** |
| **Fase 4** | Verificación, QA y `DESIGN.md` | Validar fidelidad visual, rediseño oscuro tecnológico, responsive (escritorio + móvil), accesibilidad y documentar `DESIGN.md`. | **Completada** |
| **Fase 5** | GitHub + Cloudflare Pages | Crear `noeramirezcortes/noeramirez-web`, conectar Cloudflare Pages y configurar `noeramirez.dev` + `www` (301 → ápice). | **Completada** |
| **Fase 6** | Operación y nuevos lanzamientos | Protocolo para añadir futuras extensiones, apps, micro-SaaS y notas técnicas. | Continuo |

---

## Detalle por fase

### Fase 0 — Definición de producto y documentación base
**Entregables:**
- `PRODUCT.md` con audiencias, stack delegado (Astro + TypeScript), catálogo real verificado y restricciones.
- `.impeccable/config.json` con el flujo `comp-first` confirmado.
- Carpeta `docs/` completa (`README.md` y documentos `01` a `06`).

**Criterio de cierre:**
- Toda la arquitectura, lista real de proyectos, dominios y plan de despliegue quedan documentados sin datos inventados.

---

### Fase 1 — Dirección visual y referencia aprobada (`comp-first`)
**Entregables:**
- Exploración y selección de dirección visual mediante `impeccable concept-seed` (sin plantillas genéricas de portafolio).
- Contrato de dirección registrado en el *surface brief* del sitio.
- Composición visual de referencia (*comp*) generada y aprobada por Noé.
- Especificación medida (`spec.json`) y assets gráficos propios si la composición los requiere.

**Criterio de cierre:**
- Dirección visual y comp principal aprobados explícitamente antes de programar la UI final.

---

### Fase 2 — Base técnica e infraestructura del proyecto (Astro + TypeScript)
**Entregables:**
- Proyecto Astro (`output: 'static'`) inicializado con TypeScript estricto y `@astrojs/sitemap`.
- Sistema i18n limpio:
  - `/` → Español (idioma por defecto)
  - `/en/` → Inglés
  - Diccionario tipado `src/i18n/ui.ts` y helpers de ruta.
- Colección tipada de proyectos (`src/data/projects.ts`) con los 6 proyectos verificados en ES y EN.
- Configuración de seguridad y SEO base: `public/robots.txt`, `public/_headers`, `public/_redirects`, favicon e iconos.

**Criterio de cierre:**
- `npm run build` compila limpio sin errores ni warnings de TypeScript y genera `dist/index.html` y `dist/en/index.html`.

---

### Fase 3 — Construcción completa de la interfaz bilingüe
**Entregables:**
- **Primer viewport (Hero / Tesis):** fiel al comp aprobado, presentando a Noé Ramírez Cortés, su identidad de creador indie / ingeniería y el acceso inmediato a los proyectos destacados.
- **Catálogo de proyectos interactivo:** filtrado fluido por categoría (Todos, Extensión, Micro-SaaS, IA & Audio, Web / Open Source), diferenciación honesta de estado (*En producción*, *Laboratorio*, *Open Source*, *Privado / MVP*) y enlaces verificados (sitio web, Chrome Web Store o GitHub público).
- **Sección de ecosistema y capacidades:** explicación visual de la arquitectura independiente `*.noeramirez.dev` y áreas técnicas reales (Cloudflare Edge, Full-Stack TypeScript/Node, Chrome Extensions MV3, Audio/IA, Linux/Windows Tooling).
- **Sección de contacto y cierre:** enlace `mailto:hola@noeramirez.dev`, botón de copiar correo con feedback accesible y perfil `github.com/noeramirezcortes`.
- **Paridad ES / EN:** cambio instantáneo entre `/` y `/en/` conservando claridad y ritmo tipográfico en ambos idiomas.

**Criterio de cierre:**
- Todas las interacciones funcionan con ratón y teclado, sin enlaces rotos ni contenido placeholder sin etiquetar.

---

### Fase 4 — Verificación visual, rediseño Midnight Sapphire y `DESIGN.md`
**Entregables:**
- Rediseño integral en estética oscura tecnológica (*Midnight Sapphire Tech Portfolio*): fondo azul medianoche (`#060d1a`), acentos cobalto accesibles (`#1862dc` / `#5ca2ff`), 7 láminas tecnológicas propias en `public/assets/plates/` (sin retratos humanos ni paisajes naturales) y paridad completa ES/EN.
- Revisión en escritorio (`1440px`), móvil (`390px`) y página `404`, más pruebas automatizadas de filtros e interacciones en Chrome sin errores de consola.
- Revisión con detector automático (`impeccable detect`) y revisión independiente (`finish-reviewer`, veredicto `ship`).
- Comprobación de accesibilidad: contraste WCAG AA, foco visible, landmarks semánticos, `prefers-reduced-motion`, atributos `lang` y `hreflang`.
- `DESIGN.md` y `.impeccable/design.json` actualizados a partir del sitio real en producción.

**Criterio de cierre:**
- Veredicto de revisión aprobado (`ship`), `npm run build` limpio y `DESIGN.md` documentado.

---

### Fase 5 — Repositorio en GitHub y despliegue en Cloudflare Pages
**Entregables:**
- Repositorio `noeramirezcortes/noeramirez-web` creado en GitHub con commit inicial limpio en `main` y `.gitignore` correcto (incluyendo `PRODUCT.md`, `DESIGN.md`, `docs/` y archivos versionables de `.impeccable/`).
- Proyecto `noeramirez-web` desplegado en Cloudflare Pages (`npm run build` → `dist/`).
- Dominios personalizados conectados y verificados:
  - `https://noeramirez.dev` (activo con SSL)
  - `https://www.noeramirez.dev` (redirige 301 → `https://noeramirez.dev`)
- Verificación de que **no se alteraron** los registros MX/SPF de `hola@noeramirez.dev` ni el CNAME de `lienzotab.noeramirez.dev`.

**Criterio de cierre:**
- `https://noeramirez.dev` y `https://noeramirez.dev/en/` responden HTTP 200 con HTTPS válido, `www` redirige al ápice y el correo sigue operando normalmente.

---

### Fase 6 — Operación continua y crecimiento del ecosistema
**Entregables:**
- Flujo repetible para añadir cada nuevo producto (extensión, app o micro-SaaS) editando un solo archivo de datos y haciendo `git push`.
- Evolución opcional futura: sección de notas técnicas / changelog (`/notas/` y `/en/notes/`), analítica ligera con Cloudflare Web Analytics y enlaces de redes sociales cuando se confirmen.
