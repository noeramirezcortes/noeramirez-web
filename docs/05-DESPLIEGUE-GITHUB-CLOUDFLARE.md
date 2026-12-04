# 05 — Despliegue en GitHub y Cloudflare Pages (`noeramirez.dev`)

Guía operativa para publicar `c:\labs\NIA\noeramirez-web` en el repositorio **`noeramirezcortes/noeramirez-web`** y servirlo en **`https://noeramirez.dev`** y **`https://www.noeramirez.dev`** mediante **Cloudflare Pages**, sin afectar el correo **`hola@noeramirez.dev`** ni el subdominio **`lienzotab.noeramirez.dev`**.

---

## 1. Preparar y subir el repositorio a GitHub

### Opción rápida con GitHub CLI (`gh`)
Desde `c:\labs\NIA\noeramirez-web`:

```powershell
git init
git branch -M main
git add .
git commit -m "feat: initial bilingual portfolio and docs for noeramirez.dev"
gh repo create noeramirezcortes/noeramirez-web --public --source=. --remote=origin --push --description "Sitio web oficial y portafolio de productos independientes de Noé Ramírez Cortés (noeramirez.dev)"
```

*(Si prefieres que el repositorio sea privado, sustituye `--public` por `--private`; Cloudflare Pages despliega ambos sin costo).*

---

## 2. Conectar el repositorio con Cloudflare Pages (CI/CD automático)

### Opción A — Recomendada: Integración Git en Cloudflare Dashboard
1. Entra a [dash.cloudflare.com](https://dash.cloudflare.com/) → **Workers & Pages** → **Create** → **Pages** → **Import an existing Git repository**.
2. Selecciona la cuenta **GitHub (`noeramirezcortes`)** y el repositorio **`noeramirez-web`**.
3. Configura los parámetros de compilación exactamente así:
   - **Project name:** `noeramirez-web`
   - **Production branch:** `main`
   - **Framework preset:** `Astro`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
   - **Variable de entorno recomendada:** `NODE_VERSION` = `22` *(o `20`/`24`)*
4. Haz clic en **Save and Deploy**.
5. En ~45 segundos tendrás una URL de vista previa funcional en `https://noeramirez-web.pages.dev`.

### Opción B — Despliegue directo con Wrangler CLI (si estás autenticado localmente)
```powershell
npm run build
npx wrangler pages project create noeramirez-web --production-branch=main
npx wrangler pages deploy dist --project-name=noeramirez-web
```

> **Consejo:** Incluso si creas el primer despliegue con Wrangler, conectar GitHub en el panel de Cloudflare te da despliegues automáticos en cada `git push` a `main` y URLs de *preview* por rama/PR.

---

## 3. Configurar dominios personalizados (`noeramirez.dev` y `www.noeramirez.dev`)

### 3.1 Asociar ambos dominios al proyecto `noeramirez-web`
1. En Cloudflare Dashboard, abre el proyecto **Pages → `noeramirez-web` → Custom domains**.
2. Haz clic en **Set up a custom domain** y agrega **`noeramirez.dev`**.
   - Cloudflare creará automáticamente el registro CNAME raíz (`@` → `noeramirez-web.pages.dev`, con *CNAME flattening*) y emitirá el certificado SSL/TLS.
3. Repite **Set up a custom domain** y agrega **`www.noeramirez.dev`**.
   - Cloudflare creará el registro CNAME (`www` → `noeramirez-web.pages.dev`) y su certificado SSL.

### 3.2 Redirigir `www.noeramirez.dev` → `noeramirez.dev` (301 canónico)
Para evitar contenido duplicado entre `www` y el dominio raíz:
1. En Cloudflare Dashboard selecciona la zona **`noeramirez.dev`**.
2. Ve a **Rules → Redirect Rules → Create rule**.
3. Nombre: `Redirect www to apex`.
4. Condición (*When incoming requests match*):
   - **Field:** `Hostname` · **Operator:** `equals` · **Value:** `www.noeramirez.dev`
5. Acción (*Then*):
   - **Type:** `Dynamic`
   - **Expression:** `concat("https://noeramirez.dev", http.request.uri.path)`
   - **Status code:** `301`
   - Marca **Preserve query string**.
6. Guarda y despliega la regla.

---

## 4. Checklist de seguridad DNS (NO romper correo ni subdominios)

Antes y después de activar los dominios personalizados, confirma en **Cloudflare → `noeramirez.dev` → DNS → Records** que sigan intactos:

| Tipo | Nombre | Contenido esperado | Proxy | Propósito |
|---|---|---|---|---|
| `MX` | `@` | `mx1.privateemail.com` (Prioridad `10`) | Solo DNS (gris) | Correo `hola@noeramirez.dev` |
| `MX` | `@` | `mx2.privateemail.com` (Prioridad `10`) | Solo DNS (gris) | Correo `hola@noeramirez.dev` |
| `TXT` | `@` | `v=spf1 include:spf.privateemail.com ~all` | Solo DNS | Autenticación SPF de correo |
| `CNAME` | `lienzotab` | `lienzotab.pages.dev` | Proxied (naranja) | Sitio oficial de LienzoTab |
| `CNAME` | `@` | `noeramirez-web.pages.dev` | Proxied (naranja) | Portafolio principal (`noeramirez.dev`) |
| `CNAME` | `www` | `noeramirez-web.pages.dev` | Proxied (naranja) | Redirección 301 hacia ápice |

> **Importante sobre dominios `.dev`:** el TLD `.dev` está en la lista HSTS preload de todos los navegadores modernos. En Cloudflare **SSL/TLS → Overview**, asegúrate de usar modo **Full** o **Full (strict)** y **Always Use HTTPS** activado.

---

## 5. Verificación post-despliegue

Ejecuta estas comprobaciones cuando Cloudflare marque ambos dominios como **Active**:

1. `https://noeramirez.dev/` carga en español (HTTP `200`) con candado HTTPS válido.
2. `https://noeramirez.dev/en/` carga en inglés (HTTP `200`).
3. `https://www.noeramirez.dev/` redirige `301` a `https://noeramirez.dev/`.
4. `https://noeramirez.dev/sitemap-index.xml` y `https://noeramirez.dev/robots.txt` responden correctamente.
5. `https://lienzotab.noeramirez.dev/` sigue operando normalmente.
6. Enviar un correo de prueba a `hola@noeramirez.dev` y confirmar recepción.
