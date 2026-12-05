import type { ImageMetadata } from 'astro';
import { getImage } from 'astro:assets';
import datos from '../data/productos.json';

export interface FotoProducto {
  archivo: string;
  alt: string;
  /** Opcional: qué parte de la foto mostrar en la tarjeta, ej. "center 68%". */
  encuadre?: string;
}

export interface Producto {
  slug: string;
  nombre: string;
  /** Opcional: título más corto para la tarjeta del catálogo. */
  titulo?: string;
  categoria: string;
  /** Opcional: texto de la etiqueta si es distinto de la categoría (ej. "Cobre fundido"). */
  etiqueta?: string;
  resumen: string;
  descripcion: string;
  consulta: string[];
  fotos: FotoProducto[];
}

export const productos = datos as Producto[];

// Orden de los filtros del catálogo. Una categoría nueva que no esté aquí se agrega al final.
const ordenCategorias = ['Acero inoxidable', 'Aluminio', 'Cobre', 'Herramientas', 'Madera'];
export const categorias = [...new Set([...ordenCategorias, ...productos.map((p) => p.categoria)])].filter((c) =>
  productos.some((p) => p.categoria === c),
);

// Carga todas las fotos de src/assets/productos para que Astro las optimice.
const archivos = import.meta.glob<{ default: ImageMetadata }>('../assets/productos/*.{jpg,jpeg,png,webp}', { eager: true });

export function imagen(nombreArchivo: string): ImageMetadata {
  const img = archivos[`../assets/productos/${nombreArchivo}`]?.default;
  if (!img) throw new Error(`No se encontró la foto "${nombreArchivo}" en src/assets/productos. Revisa productos.json.`);
  return img;
}

export interface FotoLista extends FotoProducto {
  imagen: ImageMetadata;
}

export function fotosDe(p: Producto): FotoLista[] {
  return p.fotos.map((f) => ({ ...f, imagen: imagen(f.archivo) }));
}

/** Todas las fotos del catálogo, en el orden de los productos, con su producto. */
export const todasLasFotos = productos.flatMap((p) => fotosDe(p).map((f) => ({ ...f, producto: p })));

/** Versión grande y liviana (WebP, máx. 1600 px) para el visor de fotos. */
export async function fotoGrande(img: ImageMetadata): Promise<string> {
  const r = await getImage({ src: img, width: Math.min(1600, img.width), format: 'webp', quality: 80 });
  return r.src;
}
