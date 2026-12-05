# Web Fondos Paneleros — Fondos y Aceros Inoxidables El Panelero

Sitio web profesional hecho con [Astro](https://astro.build). Genera páginas HTML estáticas, muy rápidas, con fotos optimizadas y preparadas para Google.

## Qué incluye

- **Inicio** con catálogo, buscador (encuentra con o sin tildes) y filtros por categoría.
- **Una página por producto** (`/productos/calderas`, `/productos/pailas-aleteadas`, …) con galería, visor de fotos y formulario de cotización con el producto ya elegido.
- **Galería de trabajos** con filtros por material o tipo y visor (flechas, teclado y deslizar con el dedo).
- **Preguntas frecuentes**.
- **Cotización por WhatsApp**: el formulario arma el mensaje y abre WhatsApp. No guarda datos.
- **Menú para celular**, botón flotante de WhatsApp y página 404.
- **SEO**: mapa del sitio (sitemap), robots.txt, vista previa para WhatsApp/Facebook y datos estructurados de Negocio local, Producto y Preguntas frecuentes.
- **Fotos optimizadas automáticamente** a WebP en varios tamaños (cargan rápido incluso con datos móviles).

## Requisitos

- **Node.js 22 o más reciente** → https://nodejs.org (descarga la versión LTS).

## Cómo abrirlo

**Forma fácil (Windows):** doble clic en `INICIAR-SITIO.bat`. La primera vez descarga lo necesario; luego abre el sitio en `http://localhost:4321`.

**Desde la terminal (VS Code → Terminal → Nueva terminal):**

```bash
npm install      # solo la primera vez
npm run dev      # sitio en http://localhost:4321, se recarga al guardar cambios
npm run build    # crea la carpeta dist/ lista para publicar
npm run preview  # revisa la versión final
```

## Dónde se cambia cada cosa

| Quiero cambiar… | Archivo |
|---|---|
| WhatsApp, nombre, correo, horario, Facebook, Instagram | `src/config.ts` |
| Productos (nombre, textos, fotos) | `src/data/productos.json` |
| Preguntas frecuentes | `src/data/preguntas.json` |
| Fotos de productos | `src/assets/productos/` |
| Foto de portada | `src/assets/portada.jpg` |
| Colores y estilos generales | `src/styles/global.css` |
| Menú, pie de página y botón de WhatsApp | `src/layouts/Base.astro` |
| Página de inicio | `src/pages/index.astro` |
| Página de cada producto | `src/pages/productos/[slug].astro` |
| Galería | `src/pages/galeria.astro` |
| Dominio del sitio | `astro.config.mjs` y `public/robots.txt` |

Cada foto se llama como su producto: `pailas-de-cobre.jpg`, `calderas-en-acero-inoxidable.jpg`, etc.

### Agregar un producto o una foto

1. Copia la foto en `src/assets/productos/` con un nombre claro, por ejemplo `tanque-de-almacenamiento.jpg`.
2. En `src/data/productos.json` copia un bloque existente y cambia los datos:

```json
{
  "slug": "tanque-de-almacenamiento",
  "nombre": "Tanque de almacenamiento",
  "categoria": "Acero inoxidable",
  "resumen": "Texto corto que aparece en la tarjeta.",
  "descripcion": "Texto largo que aparece en la página del producto.",
  "consulta": ["Capacidad", "Medidas"],
  "fotos": [
    { "archivo": "tanque-de-almacenamiento.jpg", "alt": "Tanque de acero inoxidable" }
  ]
}
```

Automáticamente se crea la página `/productos/tanque-de-almacenamiento` y el producto aparece en el catálogo, la galería y el formulario. Los productos salen en el mismo orden del archivo.

- `slug`: minúsculas, sin tildes, con guiones.
- `categoria`: Acero inoxidable, Aluminio, Cobre, Herramientas o Madera (son los filtros del catálogo). Si escribes una nueva, aparece sola como filtro.
- `alt`: describe la foto (lo leen Google y las personas con lector de pantalla).
- Opcionales: `"etiqueta"` para mostrar otro texto en la tarjeta (ej. `"Cobre fundido"`), `"titulo"` para un nombre más corto en la tarjeta, y en la foto `"encuadre": "center 68%"` para elegir qué parte de la foto se ve en la tarjeta.
- Para mostrar varias fotos de un producto, agrega más elementos a `"fotos"`. La primera es la portada.

## Publicar gratis en Internet

**Rápido (Netlify Drop):** descomprime `sitio-listo-para-publicar.zip` (está en esta misma carpeta), entra a https://app.netlify.com/drop y arrastra la carpeta descomprimida. En segundos te da un enlace público.

**Recomendado (se actualiza solo):** sube esta carpeta a GitHub y conéctala en Netlify. El archivo `netlify.toml` ya trae la configuración. Cada cambio que subas se publica automáticamente.

**Dominio propio** (por ejemplo `elpanelero.com.co`): se compra en un registrador `.co` y se conecta en Netlify. Luego cambia el dominio en `astro.config.mjs` y en `public/robots.txt`.

## Pendientes

- Si quieres, agrega más fotos a cada producto (hoy cada uno tiene una).
- Llenar correo, horario y redes en `src/config.ts` si quieres que aparezcan.
