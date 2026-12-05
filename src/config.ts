// Datos generales del negocio. Cambia aquí y se actualiza en todo el sitio.
export const empresa = {
  nombre: 'Fondos y Aceros Inoxidables El Panelero',
  nombreCorto: 'El Panelero',
  ciudad: 'Moniquirá, Boyacá',
  pais: 'Colombia',
  whatsapp: '573223108184', // con indicativo 57, sin espacios ni +
  whatsappVisible: '322 310 8184',
  descripcion:
    'Equipos para la industria panelera en acero inoxidable, aluminio y cobre: fondos, pailas, enfalcados, calderas, bateas, filtros, lavagaveras y herramientas. Moniquirá, Boyacá.',

  // Opcionales: si los llenas, aparecen solos en el pie de página. Déjalos vacíos ('') para ocultarlos.
  correo: '', // ej. 'ventas@elpanelero.com.co'
  facebook: '', // ej. 'https://facebook.com/elpanelero'
  instagram: '', // ej. 'https://instagram.com/elpanelero'
  horario: '', // ej. 'Lunes a sábado, 7:00 a. m. – 5:00 p. m.'
};

export function enlaceWhatsApp(mensaje: string) {
  return `https://wa.me/${empresa.whatsapp}?text=${encodeURIComponent(mensaje)}`;
}

// Ruta base del sitio (en GitHub Pages es /proyecto-web-fondos). Úsala para todos los enlaces internos.
const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export function ruta(camino: string) {
  return `${base}${camino}`;
}
