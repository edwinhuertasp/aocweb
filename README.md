# AndresOrtega.co — Prototipo Integral en Astro 7 (Camino B)

Implementación estática ultraligera de la propuesta integral de mejora para **https://www.andresortega.co** (**Andrés Ortega Coello — *Ideas con corazón***), construida con **Astro 7 + Vanilla CSS** y pensada para:

1. **Desplegarse de inmediato** en Cloudflare Pages, Netlify o Firebase Hosting (cero PHP, cero errores `HTTP 429` de Imunify360, `< 15 KB` de CSS/JS comprimido).
2. **Evaluar en vivo** la comparativa **Antes vs. Después** desde la vista ejecutiva no indexada `/propuesta/`.
3. **Portarse 1:1 a WordPress 7.2** si se decide conservar `/wp-admin`, reutilizando exactamente las mismas variables y clases CSS (`--sol`, `--tinta`, `--rojo`, `.band`, `.portada`, `.lista`, `.placa`, `.noche`, `.historia`, `.canales`).

---

## Comandos

```bash
npm install      # Instalar dependencias
npm run dev      # Servidor local en desarrollo
npm run build    # Compilar sitio estático en ./dist/
npm run preview  # Previsualizar ./dist/ compilado
```

## Estructura principal

```text
public/
  _redirects                  # Reglas 301 (/hello-world/) y 410 (/sample-page/)
  apple-touch-icon.png        # Icono iOS 180×180
  favicon.svg                 # Logosímbolo vectorial
  assets/
    gothic-libro.woff2        # Tipografía original (weight 400)
    gothic-negrita.woff2      # Tipografía original (weight 700)
    logosimbolo.svg           # Bombillo con corazón rojo (sin metadata C2PA)
    compartir.png             # Imagen Open Graph 1200×630
    logos/                    # Logotipos vectoriales de los 7 emprendimientos
src/
  config/site.ts              # Datos globales, contacto editable y ejes editoriales
  data/emprendimientos.ts     # Modelo tipado de los 7 emprendimientos y FAQs
  content.config.ts           # Content Layer API de Astro 7 (colección `ideas`)
  content/ideas/              # Artículos en Markdown
  styles/global.css           # Vanilla CSS compatible con wp-theme-andresortega (WCAG 2.2)
  layouts/BaseLayout.astro    # Metadatos SEO, OG, Twitter, preloads y hook sin cookies
  components/                 # Header, Footer, SchemaGraph, VentureList, IdeasSection, BioSection, ContactTriage
  pages/                      # Portada, /emprendimientos/, /ideas/, /politica-de-datos/, /propuesta/, endpoints SEO/GEO
```

## Checklist antes de publicar en producción

1. Editar `src/config/site.ts`:
   - Reemplazar `CONTACT.whatsappNumber` (`573000000000`) por el WhatsApp oficial en formato internacional sin `+`.
   - Reemplazar `CONTACT.email` si se usará una casilla distinta a `hola@andresortega.co`.
   - Reemplazar `CONTACT.linkedinUrl` por el perfil exacto de LinkedIn de Andrés Ortega Coello.
2. Reemplazar los 6 logotipos vectoriales recreados (`truequis.svg`, `badena.svg`, `ovni-tiendas.svg`, `ovniapp.svg`, `la-red-vecina.svg`, `quiera.svg`) por los archivos SVG/PNG maestros originales de cada marca si se desea fidelidad pixel-perfect. (Nota: `logosimbolo.svg` y `chao-multas.svg` ya usan los trazados vectoriales exactos del sitio en vivo.)
3. (Opcional) Añadir una fotografía real de Andrés en `public/assets/andres.webp` en `BioSection.astro`.
4. (Opcional) Conectar Plausible o Umami: `BaseLayout.astro` ya despacha el evento `aoc:track` y llama `window.plausible()` si está cargado.
5. Verificar la propiedad en **Google Search Console** y **Bing Webmaster Tools**, enviando `https://www.andresortega.co/sitemap.xml`.
6. Antes de publicar definitivo, añadir enlace recíproco desde `ovni.app`, `ovnitiendas.com`, `badena.com.co` y `truequis.com` hacia `https://www.andresortega.co`.

## Guía de portabilidad 1:1 a WordPress (`wp-theme-andresortega`)

Si después de la evaluación Andrés decide seguir usando WordPress:

| Archivo Astro | Destino en WordPress |
| :--- | :--- |
| `src/styles/global.css` | `wp-content/themes/andresortega/style.css` (con cabecera de tema y `filemtime()` en `wp_enqueue_style`) |
| `src/pages/index.astro` + `VentureList` + `IdeasSection` + `BioSection` + `ContactTriage` | `wp-content/themes/andresortega/front-page.php` |
| `src/pages/ideas/[slug].astro` | `wp-content/themes/andresortega/single.php` |
| `src/pages/politica-de-datos.astro` | `wp-content/themes/andresortega/page-politica-de-datos.php` |
| `src/components/SchemaGraph.astro` + `src/data/emprendimientos.ts` | `wp-content/mu-plugins/aoc-core.php` (CPT `emprendimiento` + `@graph` JSON-LD + desactivar `wp_generator` y `wp-sitemap-users-1.xml`) |
| `src/pages/llms.txt.ts` | Archivo estático `/llms.txt` en la raíz pública del servidor |
