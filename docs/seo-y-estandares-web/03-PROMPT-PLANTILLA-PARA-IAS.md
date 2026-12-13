# 03 — Plantilla MUST reutilizable para cualquier IA (nuevos sitios web)

Copia y pega el bloque de abajo al inicio de cualquier proyecto web nuevo —ya sea con Antigravity, Claude, ChatGPT, Cursor o cualquier otro agente— para garantizar que el sitio cumpla desde el primer commit todos los estándares de **Google Search**, **Core Web Vitals**, **Cloudflare**, **Open Graph** y **descubrimiento por IA**.

---

## Bloque listo para copiar y pegar

````markdown
## Requisitos técnicos OBLIGATORIOS (MUST) — SEO de Google, Rendimiento y Cloudflare

Antes de dar por terminado el sitio web, DEBES implementar y verificar todos estos puntos sin omitir ninguno:

### 1. Datos base del proyecto (rellenar antes de ejecutar)
- Dominio canónico (sin www o con www, elegir UNO): `https://<DOMINIO>`
- Idioma(s): `<ej. es (principal en /) y en (/en/) | o solo es en />`
- Hosting / Edge: `<ej. Cloudflare Pages / Cloudflare Workers>`
- Tipo de sitio: `<ej. Portafolio / Landing de producto / SaaS / Extensión / Blog>`

### 2. Rastreo, Indexación y 404 (Google Search Essentials)
- MUST entregar HTML real en la respuesta inicial (SSG/SSR o pre-render); no depender de JS cliente para el texto e hipervínculos principales.
- MUST crear `public/robots.txt` con:
  - `User-agent: *`
  - `Allow: /`
  - `Disallow: /cdn-cgi/` (obligatorio si se usa Cloudflare)
  - `Sitemap: https://<DOMINIO>/sitemap-index.xml` (o `sitemap.xml`)
- MUST generar un sitemap XML automático que incluya ÚNICAMENTE URLs canónicas HTTP `200` (nunca `/404`, redirecciones `301` ni páginas `noindex`).
- MUST incluir una página `404` real (HTTP `404`, nunca Soft 404 con HTTP `200`) que:
  - Emita `<meta name="robots" content="noindex, nofollow">`
  - OMITA `<link rel="canonical">`, `hreflang`, `og:url` y JSON-LD
  - Tenga enlace claro para volver a la portada.
- MUST garantizar cero enlaces rotos (`404`): usar `<a href>` reales y nunca enlazar repositorios privados de GitHub.

### 3. Metadatos HTML, Canonicidad e i18n
- MUST usar `<!doctype html>`, `<html lang="...">`, `<meta charset="utf-8">` y `<meta name="viewport" content="width=device-width, initial-scale=1">`.
- MUST incluir `<title>` único (50–60 caracteres) y `<meta name="description">` única (120–160 caracteres) por página.
- MUST incluir `<link rel="canonical" href="https://..." />` absoluto y auto-referenciado en cada página indexable (nunca en 404/noindex).
- MUST usar exactamente un `<h1>` por página, jerarquía ordenada (`h1 → h2 → h3`), landmarks (`<header>`, `<nav>`, `<main>`, `<footer>`) y `alt` descriptivo en toda imagen informativa (`alt=""` en decorativas).
- Si es multilingüe (i18n):
  - MUST usar rutas separadas por idioma (ej. `/` y `/en/`), sin redirecciones forzadas por IP ni cookies.
  - MUST incluir `hreflang` bidireccional, auto-referenciado y `x-default` con URLs absolutas en HTML y sitemap.

### 4. Favicons y Tarjetas Sociales (Google Search + OG + X)
- MUST incluir el set completo de favicons (sin bloquearlos en `robots.txt`):
  - `favicon.ico`
  - `favicon.svg`
  - `favicon-32x32.png`
  - `favicon-192x192.png` (cuadrado múltiplo de 48px exigido por Google Search)
  - `apple-touch-icon.png` (180×180)
- MUST incluir Open Graph completo (`og:type`, `og:site_name`, `og:title`, `og:description`, `og:url`, `og:locale`, `og:image` absoluto de `1200×630` px con `og:image:width`, `og:image:height` y `og:image:alt`) y Twitter Cards (`twitter:card="summary_large_image"`).

### 5. Datos Estructurados (JSON-LD) y Descubrimiento por IA
- MUST incluir JSON-LD válido (`@graph` en `<head>`) coherente 100 % con el contenido visible (mínimo `WebSite` + `Person`/`Organization` + entidad principal de la página), escapando `<` como `\u003c`, y omitiéndolo en páginas `404`/`noindex`.
- SHOULD incluir `public/llms.txt` en Markdown limpio resumiendo el sitio, productos y URLs canónicas, servido como `text/plain; charset=utf-8`.

### 6. Rendimiento (Core Web Vitals) y Accesibilidad
- MUST poner `width` y `height` explícitos en todas las etiquetas `<img>` para evitar CLS.
- MUST usar `loading="eager"` en la imagen principal sobre el pliegue (LCP) y `loading="lazy"` debajo del pliegue; imágenes optimizadas.
- SHOULD autoalojar fuentes en `.woff2` con `preload` y `font-display: swap`.
- MUST incluir `skip-link` hacia `#main-content`, contraste mínimo WCAG AA (4.5:1), `:focus-visible` visible y respeto a `prefers-reduced-motion`.

### 7. Seguridad HTTP y Cloudflare (anti-problemas)
- MUST incluir `public/_headers` con cabeceras de seguridad (`X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`) y `Cache-Control` inmutable para assets con hash y fuentes.
- MUST evitar el error 404 de `/cdn-cgi/l/email-protection` de Cloudflare:
  - Si hay correos visibles o `mailto:`, envolverlos con `<!--email_off-->...<!--/email_off-->` Y/O desactivar `email_obfuscation` en la zona de Cloudflare (*Security → Settings → Client side abuse*).
  - Mantener `Disallow: /cdn-cgi/` en `robots.txt`.
- MUST configurar Redirect Rule `301` canónica (`www` → ápice o viceversa) y SSL `Full (strict)` + `Always Use HTTPS`.

### 8. Verificación obligatoria antes de entregar
Antes de responder que terminaste, ejecuta el build de producción y verifica los archivos generados (`dist/` o salida final):
1. `robots.txt` contiene `Disallow: /cdn-cgi/` y la URL absoluta del sitemap.
2. El sitemap XML contiene solo URLs `200` canónicas (no contiene `/404`).
3. `404.html` contiene `<meta name="robots" content="noindex, nofollow">` y NO contiene `canonical`, `hreflang` ni JSON-LD.
4. `index.html` (y cada idioma) tiene `canonical`, `title`, `description`, favicons, OG tags `1200×630` y JSON-LD válido.
5. Cero errores de TypeScript/build y cero enlaces rotos o a repos privados.
````

---

## Recordatorio rápido de infraestructura en Cloudflare (para cualquier dominio nuevo)

Cada vez que conectes un dominio nuevo a Cloudflare, ejecuta estos 4 pasos (desde Dashboard o con `cf` CLI):

1. **SSL/TLS:** modo **Full (strict)** y **Always Use HTTPS** activado.
2. **Redirect Rule (`301`):** `https://www.<dominio>/*` → `https://<dominio>/${1}` (*Preserve query string*).
3. **Email Address Obfuscation:** desactivarlo en **Security → Settings → Client side abuse** (o por CLI: `cf zones settings edit email_obfuscation -z <dominio> --value off` — revisar `--help` antes de ejecutar).
4. **Google Search Console:** verificar como **Propiedad de Dominio** (`sc-domain:<dominio>`) por DNS `TXT` y enviar `https://<dominio>/sitemap-index.xml`.
