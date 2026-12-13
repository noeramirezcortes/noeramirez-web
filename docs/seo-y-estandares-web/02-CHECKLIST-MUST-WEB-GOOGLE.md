# 02 — Lista COMPLETA de requisitos MUST para cualquier sitio web (Google Search + Cloudflare)

Estándar maestro basado en la documentación oficial de **Google Search Central** (*Search Essentials*, *Crawling & Indexing*, *Structured Data*, *Favicons*, *Internationalization* y *Core Web Vitals*), **Cloudflare Pages / Workers** y las lecciones prácticas de `noeramirez.dev`.

Usa este documento como **contrato técnico mínimo** antes de lanzar cualquier sitio web, portafolio, landing page o micro-SaaS.

- **`MUST`** = Obligatorio desde el día 1. Omitirlo genera avisos en Google Search Console, mala indexación o fallos en producción.
- **`SHOULD`** = Muy recomendado para calidad profesional, velocidad, redes sociales e IA.

---

## 1. Dominio, HTTPS, URLs y Canonicidad

- [ ] **`MUST` HTTPS obligatorio y válido:** todo el sitio debe servirse sobre `https://` con certificado TLS válido. En Cloudflare: SSL/TLS en **Full (strict)** y **Always Use HTTPS** activado.
- [ ] **`MUST` Un solo host canónico (`www` o ápice, nunca ambos duplicados):** definir uno (ej. `https://ejemplo.dev`) y redirigir el otro con **`301` permanente** preservando ruta y query string.
- [ ] **`MUST` Política consistente de barra final (`trailingSlash`):** elegir una convención (ej. `/` o sin barra) y usarla idéntica en enlaces internos, `canonical`, `hreflang` y `sitemap`.
- [ ] **`MUST` `<link rel="canonical">` absoluto en toda página indexable:** debe apuntar a la URL completa (`https://...`) de la propia página (auto-referenciado).
- [ ] **`MUST` URLs legibles y estables:** minúsculas, separadas por guiones (`-`), sin caracteres raros ni cambios innecesarios; si alguna ruta pública cambia después de lanzarse, poner redirección `301` en `public/_redirects` o Cloudflare Rules.

---

## 2. Rastreo, Indexación, `robots.txt`, Sitemap y 404

- [ ] **`MUST` `public/robots.txt` en la raíz:**
  - Debe permitir el rastreo general (`User-agent: *` / `Allow: /`).
  - Nunca bloquear CSS, JS, fuentes ni imágenes/favicons que Google necesita para renderizar la página.
  - Si el sitio está detrás de Cloudflare, incluir **`Disallow: /cdn-cgi/`**.
  - Incluir la ruta **absoluta** del sitemap (`Sitemap: https://ejemplo.dev/sitemap-index.xml`).
- [ ] **`MUST` Sitemap XML válido y limpio:**
  - Generado automáticamente en build (ej. `@astrojs/sitemap`) o mantenido en `sitemap.xml` / `sitemap-index.xml`.
  - Debe contener **únicamente URLs canónicas que respondan HTTP `200`** (nunca URLs `404`, `301`, `302` ni páginas con `noindex`).
  - Todas las URLs en el sitemap deben ser absolutas (`https://...`).
- [ ] **`MUST` Página `404` real (evitar Soft 404):**
  - El servidor/hosting debe devolver código **HTTP `404`** (o `410`) real para rutas inexistentes (Cloudflare Pages sirve automáticamente `dist/404.html` con HTTP `404`).
  - En SPAs (React/Vite/Vue) con *catch-all* a `index.html`, tener especial cuidado: devolver `200` con texto "No encontrado" provoca errores de **Soft 404** en Google.
  - La página `404` debe incluir **`<meta name="robots" content="noindex, nofollow">`**.
  - La página `404` **NO** debe incluir `<link rel="canonical">`, `hreflang`, `og:url` ni JSON-LD que sugieran que `/404` es indexable.
  - Debe ofrecer enlaces claros de regreso al inicio.
- [ ] **`MUST` Cero enlaces internos rotos (`404`):**
  - Usar siempre `<a href="...">` reales (nunca solo `<div onclick>` o `<button>` para navegación que Google deba rastrear).
  - **Regla de repositorios privados:** nunca enlazar `github.com/usuario/repo-privado` (devuelve `404` a visitantes y bots).
- [ ] **`MUST` HTML real en la respuesta inicial:** el contenido principal (títulos, textos clave, enlaces) debe venir renderizado en el HTML (SSG/SSR o pre-render) sin depender de llamadas JS tardías para mostrarse a Googlebot.

---

## 3. Metadatos HTML, Semántica y On-Page SEO

- [ ] **`MUST` Estructura HTML5 básica:** `<!doctype html>`, `<html lang="es">` (o el idioma exacto de la página), `<meta charset="utf-8">` y `<meta name="viewport" content="width=device-width, initial-scale=1">`.
- [ ] **`MUST` `<title>` único y descriptivo por página:** idealmente entre **50 y 60 caracteres**, con el tema principal al principio y la marca al final.
- [ ] **`MUST` `<meta name="description">` única por página:** entre **120 y 160 caracteres**, clara, real y sin relleno de palabras clave (*keyword stuffing*).
- [ ] **`MUST` Jerarquía semántica de encabezados:**
  - Exactamente **un solo `<h1>`** por página, alineado con el propósito de la página.
  - Subniveles en orden (`h1 → h2 → h3`) sin saltos arbitrarios.
- [ ] **`MUST` Landmarks semánticos:** usar `<header>`, `<nav>`, `<main id="main-content">`, `<section>`, `<article>` y `<footer>`.
- [ ] **`MUST` Imágenes accesibles e indexables:**
  - Todas las `<img>` informativas llevan `alt` descriptivo (las puramente decorativas llevan `alt=""` y `aria-hidden="true"`).
  - Enlaces externos con `target="_blank"` llevan `rel="noopener noreferrer"`.

---

## 4. Favicons y Tarjetas Sociales (Google Search, Open Graph y X)

Google documenta requisitos estrictos para mostrar el favicon en los resultados de búsqueda:

- [ ] **`MUST` Set completo de favicons (Google Search + navegadores + Apple):**
  - Ícono PNG cuadrado **múltiplo de `48px`** (recomendado `favicon-192x192.png` de `192×192`, o al menos `48×48` / `96×96`).
  - `favicon.ico` (fallback universal en raíz).
  - `favicon.svg` (nitidez vectorial en navegadores modernos).
  - `favicon-32x32.png` (pestañas estándar).
  - `apple-touch-icon.png` (`180×180` para iOS/Safari).
  - Accesibles sin bloqueo en `robots.txt` y con URL estable (si se renuevan, usar query string de versión `?v=2`).
- [ ] **`MUST` Open Graph completo (WhatsApp, LinkedIn, Facebook, Discord, Slack):**
  - `og:type` (`website` o `article`)
  - `og:site_name`
  - `og:title` y `og:description`
  - `og:url` (URL canónica absoluta; omitir en páginas `noindex` como `404`)
  - `og:locale` (ej. `es_MX`, `en_US`) y `og:locale:alternate` si es bilingüe
  - `og:image` (URL **absoluta** `https://...`, tamaño **`1200×630` px**), acompañado de `og:image:secure_url`, `og:image:type`, `og:image:width`, `og:image:height` y `og:image:alt`.
- [ ] **`SHOULD` Twitter / X Cards:** `twitter:card` (`summary_large_image`), `twitter:title`, `twitter:description`, `twitter:image`, `twitter:image:alt`.
- [ ] **`SHOULD` Metadatos de navegador:** `<meta name="theme-color" content="...">` y `<meta name="color-scheme" content="dark|light">`.

---

## 5. Internacionalización (i18n) — Solo si el sitio tiene 2+ idiomas

- [ ] **`MUST` URL distinta y rastreable por idioma:** ej. `/` (español) y `/en/` (inglés). Nunca servir dos idiomas en la misma URL dependiendo de cookies o `Accept-Language`.
- [ ] **`MUST` Sin redirección automática forzada por IP/navegador:** Googlebot suele rastrear desde EE. UU. y puede quedar atrapado si se fuerza redirect por idioma. Ofrecer selector visible en el header.
- [ ] **`MUST` Etiquetas `hreflang` bidireccionales y auto-referenciadas:**
  - Cada página indexable enlaza **su propio idioma**, **todos los idiomas alternos** y **`x-default`** (idioma por defecto), siempre con URLs absolutas canónicas.
  - Omitir `hreflang` en páginas `404` o `noindex`.
- [ ] **`SHOULD` Sitemap con `xhtml:link` alternos** y tarjetas `og:image` localizadas por idioma.

---

## 6. Datos Estructurados (JSON-LD / Schema.org)

- [ ] **`MUST` Coherencia total con el contenido visible:** Google penaliza datos estructurados que describan información oculta o inexistente en la página.
- [ ] **`MUST` Formato JSON-LD válido en `<head>`:** escapar `<` como `\u003c` al serializar (`JSON.stringify(data).replace(/</g, '\\u003c')`) para evitar cierres accidentales de `<script>`.
- [ ] **`MUST` Omitir JSON-LD en páginas `404` / `noindex`.**
- [ ] **`SHOULD` Grafo `@graph` conectado con `@id` según tipo de sitio:**
  - Sitio general / portafolio: `WebSite` + `Person` (o `Organization`) + `ProfilePage` + `ItemList` (`SoftwareApplication` / `WebApplication` / `SoftwareSourceCode`) + `OfferCatalog`.
  - SaaS / App / Extensión: `WebSite` + `Organization` + `SoftwareApplication` / `WebApplication`.
  - Blog / documentación: `WebSite` + `Article` / `TechArticle` + `BreadcrumbList`.
- [ ] **`MUST` Validar antes/después de publicar** en [Google Rich Results Test](https://search.google.com/test/rich-results) y [Schema Markup Validator](https://validator.schema.org/).

---

## 7. Rendimiento y Core Web Vitals (LCP, INP, CLS)

Umbrales oficiales de Google para estado **"Bueno" (Good)**:
- **LCP** (*Largest Contentful Paint*): **≤ 2.5 s**
- **INP** (*Interaction to Next Paint*): **≤ 200 ms**
- **CLS** (*Cumulative Layout Shift*): **≤ 0.1**

Checklist técnico:
- [ ] **`MUST` Dimensiones explícitas en toda imagen (`width` y `height`):** previene saltos de diseño (**CLS**).
- [ ] **`MUST` Priorizar la imagen LCP (hero):** usar `loading="eager"` (y `fetchpriority="high"` si es pesada) en el recurso principal sobre el pliegue; usar `loading="lazy"` en imágenes debajo del pliegue.
- [ ] **`MUST` Imágenes optimizadas:** evitar archivos PNG/JPG gigantes sin comprimir; preferir WebP/AVIF o PNG optimizado al tamaño real de despliegue.
- [ ] **`SHOULD` Fuentes web autoalojadas (`woff2`):** con `<link rel="preload" as="font" type="font/woff2" crossorigin>` para las fuentes críticas y `font-display: swap` en `@font-face` (cero bloqueos de render ni dependencias externas a Google Fonts).
- [ ] **`SHOULD` JavaScript mínimo:** enviar solo el JS estrictamente necesario para interactividad; evitar librerías pesadas en sitios estáticos/informativos.

---

## 8. Seguridad HTTP, Caché y Configuración Específica de Cloudflare

- [ ] **`MUST` Archivo `public/_headers` (en Cloudflare Pages):**
  ```text
  /*
    X-Content-Type-Options: nosniff
    X-Frame-Options: DENY
    Referrer-Policy: strict-origin-when-cross-origin
    Permissions-Policy: camera=(), microphone=(), geolocation=()

  /_astro/*
    Cache-Control: public, max-age=31536000, immutable

  /fonts/*
    Cache-Control: public, max-age=31536000, immutable

  /assets/*
    Cache-Control: public, max-age=2592000
  ```
- [ ] **`MUST` Cloudflare — Evitar 404 fantasma de `/cdn-cgi/l/email-protection`:**
  - En Cloudflare Dashboard → zona → **Security → Settings → Client side abuse** → desactivar **Email Address Obfuscation** (`email_obfuscation: off`), **o** envolver correos con `<!--email_off-->...<!--/email_off-->`.
  - Mantener `Disallow: /cdn-cgi/` en `public/robots.txt` de la raíz **y de cada subdominio**.
- [ ] **`MUST` Cloudflare — SSL y Redirecciones:**
  - SSL/TLS en **Full (strict)** y **Always Use HTTPS** activado.
  - Redirect Rule `301` de `www.<dominio>/*` → `https://<dominio>/${1}` (con *Preserve query string*).
- [ ] **`MUST` DNS seguros:** no modificar registros `MX`, `SPF`, `DKIM` ni `DMARC` del correo al conectar dominios personalizados.

---

## 9. Accesibilidad (WCAG) y Descubrimiento por IA

- [ ] **`MUST` Accesibilidad base:**
  - Enlace `skip-link` (*Saltar al contenido principal*) hacia `#main-content`.
  - Contraste de texto mínimo **4.5:1** (AA) y estados `:focus-visible` claros para navegación con teclado.
  - Respetar `@media (prefers-reduced-motion: reduce)`.
- [ ] **`SHOULD` Descubrimiento para agentes y LLMs (`public/llms.txt`):**
  - Archivo plano en Markdown resumiendo quién eres, qué hace el producto, URLs canónicas y documentación clave.
  - Servirlo con `Content-Type: text/plain; charset=utf-8` en `public/_headers`.
- [ ] **`MUST` Confianza y cumplimiento (si es app, extensión o SaaS):**
  - Páginas públicas `/privacidad` (o `/privacy`) y `/soporte` (o contacto verificable), enlazadas desde el footer y desde tiendas como Chrome Web Store / Stripe.

---

## 10. Alta en Google Search Console y cómo interpretar sus avisos

### Checklist post-lanzamiento (día 1)
1. [ ] Dar de alta la propiedad en [Google Search Console](https://search.google.com/search-console/) (preferir **Propiedad de Dominio** `sc-domain:tudominio.com` verificada por registro DNS `TXT` en Cloudflare).
2. [ ] Enviar el sitemap en **Indexación → Sitemaps** (`https://tudominio.com/sitemap-index.xml`).
3. [ ] Probar la portada (y `/en/` si aplica) en **Inspección de URLs → Probar URL publicada → Solicitar indexación**.
4. [ ] Pasar la URL por:
   - [PageSpeed Insights](https://pagespeed.web.dev/) (móvil y escritorio)
   - [Google Rich Results Test](https://search.google.com/test/rich-results)
   - Validador de Open Graph (ej. compartir enlace en WhatsApp/LinkedIn o [opengraph.xyz](https://www.opengraph.xyz/))

### Guía rápida para interpretar avisos de Search Console (sin entrar en pánico)

| Estado en Search Console | ¿Es un problema real? | Qué hacer |
|---|---|---|
| **Página con redirección** (`http://`, `www.`, sin barra final) | **Normal / sano** si son redirecciones `301` canónicas intencionales. | Nada. Solo revisar si aparece una URL que *no* debería redirigir. |
| **No se ha encontrado (404)** en ruta interna de Cloudflare (`/cdn-cgi/...`), ruta vieja o basura | **No afecta el SEO** si esa URL no debe existir. | Revisar **Página de referencia**: quitar el enlace que la generó (o apagar *Email Obfuscation*), **NO** dar clic en *Validar corrección* sobre el 404. |
| **No se ha encontrado (404)** en una página importante que sí debería existir | **Sí es problema.** | Corregir el enlace roto, restaurar la página o agregar redirección `301` hacia su nueva URL. |
| **Soft 404** | **Sí es problema.** | Hacer que las rutas inexistentes devuelvan HTTP `404` real en vez de `200`. |
| **Excluida por etiqueta "noindex"** en `/404` o páginas privadas | **Normal / sano.** | Nada; solo preocuparse si aparece en una página que sí quieres en Google. |
| **Duplicada: Google eligió una página canónica diferente** | **Revisar.** | Verificar que `<link rel="canonical">`, `sitemap`, `hreflang` y enlaces internos apunten todos exactamente a la misma URL. |
| **Rastreada: actualmente sin indexar** o **Descubierta: actualmente sin indexar** | **Frecuente en sitios nuevos.** | Esperar unos días, revisar calidad/unicidad del contenido y enlazarla bien internamente. |
