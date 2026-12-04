# 06 — Mantenimiento y gobierno del ecosistema `*.noeramirez.dev`

Este documento define las reglas prácticas para escalar tu portafolio conforme publiques nuevas extensiones, aplicaciones web, micro-SaaS o herramientas open source.

---

## 1. Regla de oro: un producto = un repositorio = un proyecto independiente

Cuando nazca un nuevo proyecto (por ejemplo `miproyecto`):

1. **Carpeta local aparte:** `c:\labs\NIA\miproyecto`
2. **Repositorio aparte:** `noeramirezcortes/miproyecto`
3. **Despliegue aparte:**
   - Si es sitio estático / landing / Astro / SPA → nuevo proyecto en **Cloudflare Pages** con dominio `miproyecto.noeramirez.dev`.
   - Si es API / micro-SaaS full-stack en Edge → **Cloudflare Workers** (+ R2 / D1) con Custom Domain `miproyecto.noeramirez.dev` o `api.miproyecto.noeramirez.dev`.
   - Si requiere contenedores / GPU / Python pesado → **Google Cloud Run** (como Musivox Lab), opcionalmente mapeado a un subdominio propio.
4. **Enlace limpio desde `noeramirez.dev`:** agregar una entrada en `src/data/projects.ts` apuntando al nuevo dominio.

### Ventajas de esta separación
- Un fallo o refactor en un micro-SaaS nunca tumba tu portafolio principal ni otras extensiones.
- Cada proyecto puede elegir el stack que mejor le sirva (HTML puro, Astro, React, FastAPI, Cloudflare Workers, Lua) sin imponer dependencias al resto.
- Si algún día vendes, transfieres o archivas un proyecto, su repo y su subdominio se desconectan limpiamente en un minuto.

---

## 2. Checklist al lanzar un nuevo proyecto

- [ ] Repositorio propio creado con `README.md` y documentación mínima.
- [ ] Si es extensión o micro-SaaS público, incluir páginas `/privacidad` y `/soporte` apuntando a `hola@noeramirez.dev`.
- [ ] Subdominio `<proyecto>.noeramirez.dev` configurado con HTTPS activo en Cloudflare.
- [ ] Enlace de retorno discreto en el footer del proyecto hacia `https://noeramirez.dev`.
- [ ] Nueva ficha agregada en `noeramirez-web/src/data/projects.ts` con textos en **ES** y **EN**.
- [ ] `npm run build` ejecutado sin errores y cambios publicados en `main`.

---

## 3. Mantenimiento periódico recomendado

- **Dependencias:** cada trimestre revisar actualizaciones menores de Astro (`npm outdated`) y probar `npm run build` antes de fusionar.
- **Vigencia de enlaces:** verificar que los proyectos listados como *En producción* o *Laboratorio* sigan respondiendo; si alguno se archiva o pausa, actualizar su `status` con transparencia en `src/data/projects.ts`.
- **Analítica sin cookies (opcional):** cuando quieras medir visitas de `noeramirez.dev` sin banners de cookies, activa **Cloudflare Web Analytics** directamente desde Cloudflare Pages (1 clic, cero impacto en privacidad).
- **Evolución de contenido:** cuando decidas añadir artículos técnicos o *changelogs* de tus lanzamientos, crea `src/content/notes/` con Content Collections de Astro manteniendo las rutas `/notas/` (ES) y `/en/notes/` (EN).
