# 01 — Bitácora de ajustes por observaciones de Google, SEO y Cloudflare

Registro histórico de todas las mejoras técnicas, correcciones y decisiones aplicadas en **`noeramirez.dev`** (y su zona DNS en **Cloudflare**, que también cubre `lienzotab.noeramirez.dev`) para cumplir con Google Search Central, evitar falsos errores en Google Search Console y mejorar la presencia en buscadores, redes sociales y sistemas de IA.

---

## 1. Resumen rápido de lo corregido y endurecido

| Fecha / Commit | Qué se detectó o buscó resolver | Qué se implementó | Archivos / Lugar |
|---|---|---|---|
| **Base inicial** (`951b7f3`) | Evitar SPA vacía para Googlebot, contenido duplicado entre idiomas y enlaces rotos a repositorios privados. | HTML estático puro con Astro (`output: 'static'`), rutas reales `/` y `/en/`, `canonical`, `hreflang` (`es`, `en`, `x-default`), `sitemap-index.xml`, `robots.txt`, `404.astro`, fuentes WOFF2 autoalojadas con `preload`, `_headers` de seguridad/caché y regla de no enlazar repos privados. | `astro.config.mjs`, `src/layouts/BaseLayout.astro`, `public/_headers`, `public/robots.txt`, `src/pages/404.astro` |
| **Favicons y OG cards** (`9693cd4`) | Un solo `favicon.svg` no siempre basta para Google Search ni iOS; al compartir enlaces faltaban tarjetas visuales diferenciadas por idioma. | Set completo de íconos (`favicon.ico`, `favicon.svg`, `favicon-32x32.png`, `favicon-192x192.png`, `apple-touch-icon.png` 180×180) con cache-busting `?v=2`, e imágenes Open Graph `1200×630` en español e inglés (`og-image.png`, `og-image-en.png`) con dimensiones y `alt`. | `public/favicon*`, `public/apple-touch-icon.png`, `public/og-image*.png`, `src/layouts/BaseLayout.astro` |
| **JSON-LD, `llms.txt` y `email_off`** (`8f56052`) | Dar contexto estructurado completo a Google y a asistentes de IA, y evitar que Cloudflare reescribiera los `mailto:` del portafolio con `/cdn-cgi/l/email-protection`. | Grafo JSON-LD bilingüe (`WebSite`, `Person`, `ProfilePage`, `OfferCatalog`, `ItemList` de productos) en `src/data/schema.ts`, archivo `public/llms.txt` con cabecera `text/plain; charset=utf-8` en `_headers`, y comentarios `<!--email_off-->` alrededor de los correos en `PortfolioPage.astro`. | `src/data/schema.ts`, `public/llms.txt`, `public/_headers`, `src/components/PortfolioPage.astro`, `src/layouts/BaseLayout.astro` |
| **Correo de Search Console: `No se ha encontrado (404)`** (`8646139` + Cloudflare) | Google Search Console envió correo alertando *1 página con error 404* en la propiedad `sc-domain:noeramirez.dev`. Al inspeccionarla, resultó ser `https://lienzotab.noeramirez.dev/cdn-cgi/l/email-protection` (inyectada por Cloudflare en el subdominio de LienzoTab). Además, `404.astro` emitía `canonical`, `hreflang` y JSON-LD sin `noindex`. | 1) Se desactivó **Email Address Obfuscation** (`email_obfuscation: off`) a nivel de toda la zona `noeramirez.dev` en Cloudflare (*Security → Settings → Client side abuse*).<br>2) Se añadió `Disallow: /cdn-cgi/` en `public/robots.txt`.<br>3) Se añadió la prop `noindex` en `BaseLayout.astro` y se activó en `404.astro` para emitir `<meta name="robots" content="noindex, nofollow">` y omitir `canonical`, `hreflang`, `og:url` y JSON-LD. | Cloudflare Zone `noeramirez.dev`, `public/robots.txt`, `src/layouts/BaseLayout.astro`, `src/pages/404.astro` |
| **Canonicidad de dominio (`www` → ápice)** (Cloudflare Rules) | En Search Console aparecían *3 páginas con redirección* (`http://`, `www.noeramirez.dev`, etc.). | Confirmado como comportamiento sano y deseado: Redirect Rule `301` permanente `https://www.noeramirez.dev/*` → `https://noeramirez.dev/${1}` + `Always Use HTTPS` y HSTS propio del TLD `.dev`. | Cloudflare → Rules → Redirect Rules / SSL/TLS |

---

## 2. Detalle de los aprendizajes clave que causaron más vueltas

### A. La trampa de Cloudflare `Email Address Obfuscation` (`/cdn-cgi/l/email-protection`)
- **Qué hace Cloudflare por defecto:** cuando *Email Address Obfuscation* está activado, Cloudflare reescribe cualquier dirección de correo o enlace `mailto:` en el HTML por un enlace a `/cdn-cgi/l/email-protection#<hash>`.
- **Por qué molesta a Google Search Console:** los buscadores no envían el `#hash` al hacer peticiones HTTP; rastrean `/cdn-cgi/l/email-protection`, reciben un `404` y disparan alertas por correo (*"Nuevos motivos que impiden la indexación: No se ha encontrado (404)"*).
- **Cómo evitarlo para siempre en proyectos nuevos:**
  1. Desactivar **Email Address Obfuscation** en la zona de Cloudflare (*Security → Settings → Client side abuse*).
  2. Agregar siempre `Disallow: /cdn-cgi/` en `public/robots.txt` (en el dominio principal y en cada subdominio).
  3. Opcionalmente, si en alguna zona debes dejarlo encendido, envolver cada correo con `<!--email_off-->...<!--/email_off-->`.

### B. Propiedad de dominio (`sc-domain:`) en Google Search Console incluye todos los subdominios
- Cuando das de alta `sc-domain:tudominio.dev`, Search Console agrupa `http://`, `https://`, `www.`, el dominio raíz **y todos los subdominios** (`app.`, `lienzotab.`, etc.).
- Por eso un problema en `lienzotab.noeramirez.dev` apareció en el informe de `noeramirez.dev`, y por eso el conteo de páginas indexadas y redirigidas era mayor que las 2 rutas del portafolio (`/` y `/en/`).
- **Regla práctica:** antes de buscar un error en el código del sitio principal, abrir el motivo en Search Console y revisar la **URL exacta** y su **Página de referencia**.

### C. Cómo debe comportarse una página `404` ante Google
- Que Search Console diga **"No se ha encontrado (404)"** NO significa que falte diseñar una página 404; significa que Google intentó abrir una URL que devolvió código HTTP `404`.
- Una página `404.html` bien hecha debe:
  1. Servirse con código HTTP **`404` real** (nunca `200`, o Google lo marca como *Soft 404*).
  2. Llevar `<meta name="robots" content="noindex, nofollow">`.
  3. **NO** emitir `<link rel="canonical">`, `hreflang`, `og:url` ni JSON-LD que sugieran que `/404` es una página canónica indexable.
  4. **NO** aparecer en `sitemap-index.xml` / `sitemap-0.xml`.

### D. Qué NO hacer en Google Search Console ante un 404 legítimo
- Si la URL que devolvió 404 es una ruta que **no debe existir** (como `/cdn-cgi/l/email-protection` o una URL basura/antigua):
  - **NO** hacer clic en **"VALIDAR CORRECCIÓN"** ni en **"SOLICITAR INDEXACIÓN"** sobre esa URL 404 (fallará porque sigue devolviendo 404).
  - En su lugar, corregir o quitar el enlace roto en la **página de referencia** y, opcionalmente, pedir re-indexación de la **página de referencia** (p. ej. `https://lienzotab.noeramirez.dev/`).

### E. Favicons en resultados de búsqueda de Google
- Google recomienda un favicon cuadrado múltiplo de `48px` (`48×48`, `96×96`, `144×144` o `192×192`), accesible sin bloqueo en `robots.txt` y estable en el tiempo.
- Mantener el conjunto completo (`favicon.ico`, `favicon.svg`, `favicon-32x32.png`, `favicon-192x192.png`, `apple-touch-icon.png`) cubre Google Search, navegadores desktop, Android y Apple sin sorpresas.
