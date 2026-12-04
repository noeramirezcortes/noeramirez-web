# 01 — Visión y alcance (`noeramirez.dev`)

## 1. Propósito

`noeramirez.dev` es la sede principal en internet de **Noé Ramírez Cortés**: un **hub de creador indie y portafolio técnico** diseñado con dos objetivos complementarios:

1. **Centralizar el catálogo de software real publicado:** servir como puerta de entrada limpia hacia extensiones de navegador, micro-SaaS, plataformas de IA/audio, aplicaciones web y herramientas open source que viven en repositorios y subdominios separados (`*.noeramirez.dev`).
2. **Demostrar criterio de ingeniería y ejecución de producto:** ofrecer a clientes, colaboradores y reclutadores evidencia tangible de arquitectura cloud/edge (Cloudflare Pages, Workers, R2, D1, Google Cloud Run), desarrollo full-stack y cuidado de experiencia de usuario.

---

## 2. Audiencias principales

### A. Usuarios de productos indie y *early adopters*
- **Situación:** llegan desde Chrome Web Store (ej. LienzoTab), GitHub, enlaces compartidos o búsquedas de alguna herramienta específica.
- **Qué buscan:** ver qué más ha construido Noé, probar una herramienta en un clic o encontrar un canal directo y confiable de soporte (`hola@noeramirez.dev`).

### B. Clientes freelance, fundadores y reclutadores técnicos
- **Situación:** evalúan la capacidad real de Noé para diseñar, construir y desplegar productos completos de principio a fin.
- **Qué buscan:** proyectos reales verificables (no maquetas de relleno), claridad sobre el stack y decisiones técnicas detrás de cada sistema, acceso al código público en GitHub y una vía directa de contacto.

---

## 3. Posicionamiento y principios de producto

1. **El software real habla primero:** cada pieza destacada corresponde a un proyecto real construido por Noé, con stack y enlaces honestos.
2. **Arquitectura independiente por diseño:** ningún lanzamiento futuro (nueva extensión o micro-SaaS) obliga a tocar el código de otros productos; en `noeramirez.dev` solo se registra la ficha del nuevo proyecto.
3. **Paridad bilingüe (ES / EN):** español como idioma principal en `/` e inglés idiomático y completo en `/en/`, sin secciones a medias ni traducciones robóticas.
4. **Cero ficción comercial:** no se inventan cifras de usuarios, testimonios ficticios, logos de clientes ni enlaces a repositorios privados que devolverían error `404`.

---

## 4. Alcance de la versión 1.0 (Lanzamiento)

### Incluido en v1.0
- Portada completa en **Español (`/`)** e **Inglés (`/en/`)** con selector de idioma accesible.
- Catálogo estructurado y filtrable por categoría de los **6 proyectos verificados**:
  1. **LienzoTab** *(Extensión de Chrome · Manifest V3 · Cloudflare Pages)*
  2. **Musivox Lab** *(Plataforma IA & Audio 48kHz · FastAPI · Lyria 3.5 · Cloud Run)*
  3. **ShotAPI** *(Micro-SaaS de capturas web · Cloudflare Workers + R2 · Node/Puppeteer)*
  4. **PromptVault** *(Biblioteca de prompts · TypeScript · Cloudflare Workers + D1)*
  5. **Ruleta de la Suerte / Rulet Online** *(Web App Open Source · HTML/CSS/JS puro)*
  6. **WezTerm para Windows — Noe+IA** *(Configuración Open Source · Lua / Windows / WSL)*
- Vista / detalle técnico claro de cada proyecto (qué resuelve, arquitectura, estado y enlaces públicos reales).
- Sección de perfil técnico, áreas de especialidad y arquitectura del ecosistema `*.noeramirez.dev`.
- Sección de contacto directo (`hola@noeramirez.dev` y `github.com/noeramirezcortes`) con acción rápida para copiar correo o abrir cliente de email.
- SEO técnico completo: `canonical`, `hreflang` (`es`, `en`, `x-default`), Open Graph, `robots.txt` y `sitemap-index.xml`.
- Cabeceras de seguridad (`public/_headers`) y despliegue automatizado en Cloudflare Pages.

### Fuera de alcance en v1.0 (reservado para iteraciones futuras)
- Blog completo con decenas de artículos (la arquitectura en Astro queda preparada para añadir `src/content/writing/` en Fase 6 cuando se desee).
- Formularios con backend propio o CRM (el contacto inicial es directo por correo `hola@noeramirez.dev` para mantener cero fricción y cero mantenimiento).
- Analítica intrusiva o banners de cookies de terceros (si se desea analítica luego, usar **Cloudflare Web Analytics**, sin cookies).

---

## 5. Decisiones abiertas (sin inventar)

Estos elementos quedan documentados como opcionales para completar cuando Noé decida añadirlos:

- Fotografía o retrato personal oficial.
- Enlaces públicos de LinkedIn, X/Twitter o YouTube (cuando se confirmen las URLs exactas).
- Dominios personalizados propios para ShotAPI o PromptVault si pasan a lanzamiento público bajo `*.noeramirez.dev`.
- Disponibilidad laboral específica (ej. "Disponible para consultoría / proyectos selectos").
