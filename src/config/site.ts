/**
 * DATOS EDITABLES DE LA FINCA
 * Todo lo que cambia con la finca está aquí: contacto, redes, ubicación y textos de experiencias.
 * Los campos vacíos ('') no se muestran en la página.
 */
export const site = {
  name: 'La Vida Que Me Merezco',
  kicker: 'Finca',
  tagline: 'Un lugar para desconectar, disfrutar y vivir la vida que mereces.',

  /**
   * WhatsApp en formato internacional, solo números (Colombia: 57 + celular). Ej: '573001234567'.
   * Mientras esté vacío, los botones abren WhatsApp para que la persona elija el chat.
   */
  whatsapp: '573045905544',
  /** Cómo se muestra el número en la página. */
  whatsappDisplay: '+57 304 590 5544',
  /** Mensaje con el que abren los botones generales de WhatsApp (flotante, contacto, pie de página). */
  whatsappMessage: '¡Hola! Estoy interesado(a) en conocer más sobre Finca La Vida Que Me Merezco. ¿Podrían brindarme más información, por favor?',
  email: '',
  instagram: '', // URL completa, p. ej. 'https://instagram.com/usuario'
  facebook: '',

  location: {
    /** Dirección o referencia visible, p. ej. 'Vereda ..., Municipio, Departamento'. */
    address: '',
    /** Texto de búsqueda para el botón «Abrir en Google Maps». */
    mapsQuery: '',
    /**
     * Enlace de inserción del mapa (Google Maps → Compartir → Insertar un mapa → copiar solo el src del iframe).
     * Vacío: se muestra una tarjeta con el botón para pedir la ubicación por WhatsApp.
     */
    mapsEmbedUrl: '',
    /** Indicaciones para llegar, una por línea. Vacío: se invita a pedirlas por WhatsApp. */
    directions: [] as string[],
  },
}

export type Experience = { title: string; text: string; image: string; alt: string }

/** Tipos de experiencia: tarjetas de la sección «La experiencia» y opciones del formulario de reservas. */
export const experiences: Experience[] = [
  {
    title: 'Descanso y desconexión',
    text: 'Días sin prisa junto a la piscina, entre jardines y con la montaña de fondo.',
    image: 'fotos/piscina.webp',
    alt: 'Piscina de la finca rodeada de jardines, vista desde el aire',
  },
  {
    title: 'Escapadas románticas',
    text: 'Un rincón para celebrar el amor bajo los guayacanes en flor.',
    image: 'fotos/guayacan.webp',
    alt: 'Guayacán rosado florecido sobre un prado',
  },
  {
    title: 'Planes familiares',
    text: 'Amplias zonas verdes para compartir y crear recuerdos juntos.',
    image: 'fotos/prado.webp',
    alt: 'Prado verde de la finca con montañas al fondo',
  },
  {
    title: 'Celebraciones especiales',
    text: 'Fechas que merecen un escenario a la altura de lo que se celebra.',
    image: 'fotos/ceremonia.webp',
    alt: 'Arco decorado con flores bajo un guayacán rosado',
  },
  {
    title: 'Eventos privados',
    text: 'Espacios al aire libre para reunir a quienes más quieres.',
    image: 'fotos/ceremonia-aerea.webp',
    alt: 'Montaje de sillas al aire libre entre árboles, vista aérea',
  },
  {
    title: 'Naturaleza y bienestar',
    text: 'Aire puro, caminos entre árboles y vistas abiertas a la montaña.',
    image: 'fotos/jardines.webp',
    alt: 'Jardines con cipreses y caminos de piedra con la montaña de fondo',
  },
]

export type Photo = { src: string; alt: string; shape: 'tall' | 'portrait' | 'square' | 'wide'; focus?: string }

/** Galería: fotogramas del video de la finca. `shape` define el tamaño; `focus` el punto de encuadre. */
export const gallery: Photo[] = [
  { src: 'fotos/montanas-guayacan.webp', alt: 'Guayacán rosado frente al prado y las montañas', shape: 'tall' },
  { src: 'fotos/casa.webp', alt: 'Casa principal de la finca vista desde el aire', shape: 'square', focus: '50% 40%' },
  { src: 'fotos/piscina-kiosko.webp', alt: 'Piscina y kiosco entre los árboles', shape: 'portrait', focus: '50% 55%' },
  { src: 'fotos/panorama.webp', alt: 'Panorámica de la finca con la montaña al fondo', shape: 'wide', focus: '50% 40%' },
  { src: 'fotos/ceremonia.webp', alt: 'Arco de ceremonia decorado bajo un guayacán', shape: 'portrait', focus: '50% 60%' },
  { src: 'fotos/guayacan-2.webp', alt: 'Guayacán en flor con pétalos sobre el césped', shape: 'tall' },
  { src: 'fotos/jardines.webp', alt: 'Jardines con cipreses y caminos de piedra', shape: 'wide', focus: '50% 62%' },
  { src: 'fotos/prado.webp', alt: 'Prado amplio con árboles y montañas', shape: 'square', focus: '50% 55%' },
  { src: 'fotos/ceremonia-aerea.webp', alt: 'Montaje de evento al aire libre, vista aérea', shape: 'portrait' },
  { src: 'fotos/piscina.webp', alt: 'Piscina de la finca desde el aire', shape: 'wide', focus: '50% 62%' },
]
