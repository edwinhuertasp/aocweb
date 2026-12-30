export const IS_STAGING = import.meta.env.PUBLIC_STAGING === 'true';

export function withBase(path: string): string {
  if (!path.startsWith('/')) return path;
  const rawBase = import.meta.env.BASE_URL || '/';
  const cleanBase = rawBase.endsWith('/') ? rawBase.slice(0, -1) : rawBase;
  if (!cleanBase) return path;
  return `${cleanBase}${path}`;
}

export const SITE = {
  url: 'https://www.andresortega.co',
  brandName: 'AndresOrtega.co',
  tagline: 'Ideas con corazón',
  founderName: 'Andrés Ortega Coello',
  founderAltName: 'Andres Ortega Coello',
  founderRole: 'Emprendedor tecnológico',
  country: 'Colombia',
  countryCode: 'CO',
  locale: 'es-CO',
  ogLocale: 'es_CO',
  sinceYear: 2014,
  defaultDescription:
    'Soy Andrés Ortega Coello, emprendedor tecnológico en Colombia. Desde 2014 construyo plataformas de movilidad, comercio directo y economía circular — ideas con corazón y ejecución real.',
} as const;

/**
 * Constantes editables en un único lugar antes de publicar en producción.
 * NOTA: Reemplaza `whatsappNumber` y `linkedinUrl` por los datos oficiales
 * confirmados por Andrés Ortega Coello antes de lanzar en el dominio definitivo.
 */
export const CONTACT = {
  email: 'hola@andresortega.co',
  whatsappNumber: '573000000000', // Reemplazar con número oficial E.164 (sin +)
  whatsappDisplayNote: 'Canal directo para alianzas, prensa, inversión e ideas.',
  linkedinUrl: 'https://www.linkedin.com/search/results/people/?keywords=Andr%C3%A9s%20Ortega%20Coello',
  googlePlayAppUrl: 'https://play.google.com/store/apps/details?id=com.ovniapp.user&hl=es_CO',
  googlePlayDeveloperNote: 'OvniApp Socio Pasajero en Google Play (com.ovniapp.user)',
  responseWindow: '1 a 2 días hábiles',
} as const;

export const SUPPORT_CHANNELS = [
  {
    name: 'Chao Multas',
    description: 'Alertas de pico y placa, SOAT y tecnomecánica en el radio del carro.',
    url: 'https://chaomultas.andresortega.co/?utm_source=andresortega.co&utm_medium=contacto_soporte&utm_campaign=triage',
    label: 'Ir a chaomultas.andresortega.co',
  },
  {
    name: 'Truequis',
    description: 'Dudas sobre publicaciones, intercambios o saldo en Truequis.',
    url: 'https://truequis.com/?utm_source=andresortega.co&utm_medium=contacto_soporte&utm_campaign=triage',
    label: 'Ir a truequis.com',
  },
  {
    name: 'Badena',
    description: 'Registro de fabricantes, fichas de producto o conexión con tiendas.',
    url: 'https://badena.com.co/?utm_source=andresortega.co&utm_medium=contacto_soporte&utm_campaign=triage',
    label: 'Ir a badena.com.co',
  },
  {
    name: 'Ovni Tiendas',
    description: 'Pedidos directos en comercios cercanos y activación de tiendas.',
    url: 'https://ovnitiendas.com/?utm_source=andresortega.co&utm_medium=contacto_soporte&utm_campaign=triage',
    label: 'Ir a ovnitiendas.com',
  },
  {
    name: 'OvniApp',
    description: 'Viajes, cuentas de socio pasajero/conductor o soporte en Google Play.',
    url: 'https://ovni.app/?utm_source=andresortega.co&utm_medium=contacto_soporte&utm_campaign=triage',
    label: 'Ir a ovni.app',
  },
] as const;

export interface TopicCluster {
  id: string;
  title: string;
  kicker: string;
  description: string;
  ventures: string[];
  upcomingTitle: string;
  upcomingExcerpt: string;
}

export const TOPIC_CLUSTERS: TopicCluster[] = [
  {
    id: 'movilidad',
    title: 'Movilidad consciente y tranquilidad vial',
    kicker: 'Eje editorial 1',
    description:
      'Reflexiones y herramientas prácticas sobre fotomultas, SOAT, tecnomecánica, pico y placa y economía justa para quienes conducen o se mueven en Colombia.',
    ventures: ['chao-multas', 'ovniapp'],
    upcomingTitle: 'Movilidad más justa para pasajeros y conductores',
    upcomingExcerpt:
      'Apuntes en preparación sobre por qué repartir valor entre quienes usan y operan una red de transporte cambia la sostenibilidad del modelo.',
  },
  {
    id: 'comercio-directo',
    title: 'Comercio directo y estándares abiertos',
    kicker: 'Eje editorial 2',
    description:
      'Cómo ayudar a comercios locales y fabricantes a vender directo sin pagar comisiones abusivas y manteniendo fichas de producto limpias y conectadas.',
    ventures: ['badena', 'ovni-tiendas'],
    upcomingTitle: 'Por qué los fabricantes necesitan un lenguaje común en línea',
    upcomingExcerpt:
      'Bitácora próxima sobre el reto de estandarizar catálogos de producto entre fábricas colombianas y tiendas digitales sin repetir trabajo manual.',
  },
  {
    id: 'economia-circular',
    title: 'Economía circular sin efectivo',
    kicker: 'Eje editorial 3',
    description:
      'Modelos de intercambio y liquidez ciudadana que convierten lo que ya no usamos en capacidad real de compra y fortalecen la confianza entre personas.',
    ventures: ['truequis', 'la-red-vecina'],
    upcomingTitle: 'Convertir lo que ya no usas en liquidez real (1 Truequis = 1 peso)',
    upcomingExcerpt:
      'Nota editorial en preparación sobre las reglas de confianza y valoración que permiten intercambiar sin depender únicamente del efectivo.',
  },
];

export const NAV_LINKS = [
  { label: 'Emprendimientos', href: '/#emprendimientos' },
  { label: 'Ideas', href: '/#ideas' },
  { label: 'Quién soy', href: '/#quien-soy' },
  { label: 'Contacto', href: '/#contacto' },
] as const;

export const CREDENTIALS = [
  '12+ años creando software',
  '5 plataformas activas',
  'Movilidad, comercio y circularidad · Colombia',
] as const;
