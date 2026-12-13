# Documentación — `noeramirez.dev`

Repositorio principal del portafolio técnico y hub de productos independientes de **Noé Ramírez Cortés** (`noeramirezcortes/noeramirez-web`), desplegado en **Cloudflare Pages** bajo los dominios `https://noeramirez.dev` (canónico) y `https://www.noeramirez.dev`.

---

## Mapa del ecosistema `*.noeramirez.dev`

Cada producto (extensión, app web, micro-SaaS o herramienta) vive en su **propio repositorio y despliegue independiente**, evitando acoplamientos o riesgos cruzados, y queda indexado y enlazado desde este portafolio principal:

| Dominio / URL | Propósito | Repositorio / Despliegue |
|---|---|---|
| `https://noeramirez.dev` | Portafolio principal y hub bilingüe (ES / EN) | `noeramirezcortes/noeramirez-web` → Cloudflare Pages |
| `https://www.noeramirez.dev` | Redirección 301 canónica hacia `https://noeramirez.dev` | Cloudflare Pages / Redirect Rule |
| `https://lienzotab.noeramirez.dev` | Sitio oficial, soporte y privacidad de la extensión **LienzoTab** | `noeramirezcortes/lienzotab` → Cloudflare Pages (`site/`) |
| `https://<proyecto>.noeramirez.dev` | Futuras extensiones, apps o micro-SaaS | Repo propio + proyecto independiente en Cloudflare Pages / Workers |

---

## Índice de documentación

| Documento | Qué contiene |
|---|---|
| [01-VISION-Y-ALCANCE.md](./01-VISION-Y-ALCANCE.md) | Propósito del sitio, audiencias, propuesta de valor, principios, alcance v1 y decisiones abiertas. |
| [02-FASES-DEL-PROYECTO.md](./02-FASES-DEL-PROYECTO.md) | Hoja de ruta completa por fases (Fase 0 a Fase 6), entregables, criterios de aceptación y estado actual. |
| [03-ARQUITECTURA-TECNICA.md](./03-ARQUITECTURA-TECNICA.md) | Stack (Astro + TypeScript estático), estructura de carpetas, modelo de datos, i18n ES/EN, SEO y cabeceras HTTP. |
| [04-CONTENIDO-Y-PROYECTOS.md](./04-CONTENIDO-Y-PROYECTOS.md) | Inventario real de los 6 proyectos iniciales (ES/EN), reglas de visibilidad de enlaces y guía para sumar proyectos nuevos. |
| [05-DESPLIEGUE-GITHUB-CLOUDFLARE.md](./05-DESPLIEGUE-GITHUB-CLOUDFLARE.md) | Runbook paso a paso para publicar en GitHub y Cloudflare Pages sin afectar `hola@noeramirez.dev` ni `lienzotab.noeramirez.dev`. |
| [06-MANTENIMIENTO-Y-ECOSISTEMA.md](./06-MANTENIMIENTO-Y-ECOSISTEMA.md) | Checklist operativo para lanzar futuros productos, añadir subdominios y mantener el portafolio al día. |
| [seo-y-estandares-web/](./seo-y-estandares-web/README.md) | Subcarpeta reutilizable con bitácora de ajustes de Google/Cloudflare, checklist completa de requisitos `MUST` y plantilla de prompt para futuras IAs. |

---

## Documentos de diseño y producto en la raíz

Además de `docs/`, el proyecto mantiene en la raíz los artefactos duraderos de diseño y producto:

- [`PRODUCT.md`](../PRODUCT.md): Fuente de verdad del producto (audiencias, stack, evidencias verificadas y principios).
- `DESIGN.md` *(se generará al cierre de la fase de construcción)*: Sistema visual y tokens documentados del sitio terminado.
- `.impeccable/`: Configuración del flujo de diseño (`config.json`, `surfaces/` y `design.json`).
