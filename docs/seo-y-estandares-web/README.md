# Estándares Web, SEO de Google y Cloudflare (`docs/seo-y-estandares-web`)

Esta subcarpeta centraliza **todo lo aprendido y corregido** en `noeramirez.dev` (y su ecosistema en Cloudflare) a partir de las observaciones reales de **Google Search Console** y la documentación oficial de **Google Search Central**, convertido en un estándar reutilizable para cualquier proyecto futuro.

---

## Contenido de esta carpeta

| Archivo | Para qué sirve |
|---|---|
| [01-BITACORA-AJUSTES-GOOGLE-Y-CLOUDFLARE.md](./01-BITACORA-AJUSTES-GOOGLE-Y-CLOUDFLARE.md) | Resumen cronológico de todos los ajustes realizados en `noeramirez.dev` y `lienzotab.noeramirez.dev` (favicons, OG, JSON-LD, `llms.txt`, `404`, `robots.txt` y Cloudflare *Email Obfuscation*), con su causa raíz y solución. |
| [02-CHECKLIST-MUST-WEB-GOOGLE.md](./02-CHECKLIST-MUST-WEB-GOOGLE.md) | Lista completa de requisitos **MUST** (obligatorios) y **SHOULD** (recomendados) que debe cumplir cualquier sitio web moderno para Google Search, Core Web Vitals, redes sociales, IA y Cloudflare, más una guía para interpretar avisos de Search Console. |
| [03-PROMPT-PLANTILLA-PARA-IAS.md](./03-PROMPT-PLANTILLA-PARA-IAS.md) | Plantilla lista para copiar y pegar al iniciar un nuevo sitio web con cualquier IA (Antigravity, Claude, ChatGPT, Cursor, etc.) y asegurar que cumpla todos los `MUST` desde el primer commit. |

---

## Cómo usar esta carpeta en un proyecto nuevo

1. **Al arrancar el proyecto:** copia el bloque de [03-PROMPT-PLANTILLA-PARA-IAS.md](./03-PROMPT-PLANTILLA-PARA-IAS.md) y adjúntalo junto con los datos de tu nuevo dominio/producto a la IA que estés usando.
2. **Antes de publicar a producción:** revisa los puntos `MUST` de [02-CHECKLIST-MUST-WEB-GOOGLE.md](./02-CHECKLIST-MUST-WEB-GOOGLE.md).
3. **Si recibes un correo de Google Search Console:** consulta la sección de diagnóstico en [01-BITACORA-AJUSTES-GOOGLE-Y-CLOUDFLARE.md](./01-BITACORA-AJUSTES-GOOGLE-Y-CLOUDFLARE.md) y la tabla de interpretación de estados en [02-CHECKLIST-MUST-WEB-GOOGLE.md](./02-CHECKLIST-MUST-WEB-GOOGLE.md) antes de hacer cambios apresurados.
