export type VentureStatus = 'activo' | 'incubacion' | 'historico';

export interface VentureFaq {
  question: string;
  answer: string;
}

export interface Emprendimiento {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  status: VentureStatus;
  statusLabel: string;
  sinceLabel: string;
  untilLabel?: string;
  sinceYear: number;
  untilYear?: number;
  audience: string;
  thesisPillar: string;
  categorySchema:
    | 'TravelApplication'
    | 'ShoppingApplication'
    | 'BusinessApplication'
    | 'SocialNetworkingApplication';
  operatingSystem: string;
  externalUrl?: string;
  externalDomainLabel?: string;
  logoPath: string;
  logoAlt: string;
  logoWidth: number;
  logoHeight: number;
  placaBg: string;
  placaLight?: boolean;
  highlightMetric: string;
  problem: string;
  solution: string;
  collaborationPrompt: string;
  relatedIdeaId?: string;
  playStoreUrl?: string;
  faqs: VentureFaq[];
}

export const EMPRENDIMIENTOS: Emprendimiento[] = [
  {
    slug: 'chao-multas',
    name: 'Chao Multas',
    tagline: 'Prevención vial desde el radio de tu carro',
    description:
      'La app para el radio del carro que avisa si tienes pico y placa, o el SOAT o la tecnomecánica vencidos.',
    status: 'activo',
    statusLabel: 'Activo',
    sinceLabel: 'Desde 2026',
    sinceYear: 2026,
    audience: 'Conductores en Colombia',
    thesisPillar: 'Tranquilidad ciudadana',
    categorySchema: 'TravelApplication',
    operatingSystem: 'Android Automotive / Android Auto / Web',
    externalUrl: 'https://chaomultas.andresortega.co',
    externalDomainLabel: 'chaomultas.andresortega.co',
    logoPath: '/assets/logos/chao-multas.svg',
    logoAlt: 'Logo de Chao Multas',
    logoWidth: 180,
    logoHeight: 23,
    placaBg: '#0e282b',
    highlightMetric: 'Alertas preventivas al encender el vehículo',
    problem:
      'Un descuido humano —olvidar la fecha del SOAT o la revisión tecnomecánica, o salir con pico y placa por una urgencia familiar— suele terminar en una fotomulta automática e innecesaria que golpea el bolsillo y la tranquilidad.',
    solution:
      'Chao Multas lleva el recordatorio al momento exacto donde importa: cuando enciendes el carro. Desde la pantalla del radio te avisa antes de arrancar si hay restricción de pico y placa o documentos próximos a vencer.',
    collaborationPrompt:
      '¿Representas un taller, aseguradora, flota o comunidad de conductores interesada en prevención vial?',
    relatedIdeaId: 'no-pases-por-fotomultas-cuida-tu-tranquilidad',
    faqs: [
      {
        question: '¿Qué avisa Chao Multas al encender el carro?',
        answer:
          'Advierte de manera preventiva si el vehículo tiene restricción de pico y placa ese día, o si el SOAT o la revisión tecnomecánica están vencidos o próximos a vencer.',
      },
      {
        question: '¿A quién está dirigida Chao Multas?',
        answer:
          'A conductores particulares y propietarios de vehículos en Colombia que quieren evitar sanciones por olvidos involuntarios antes de salir a rodar.',
      },
      {
        question: '¿Dónde se puede conocer o descargar Chao Multas?',
        answer:
          'Puedes acceder directamente al sitio oficial en chaomultas.andresortega.co para ver los detalles de instalación y compatibilidad.',
      },
    ],
  },
  {
    slug: 'truequis',
    name: 'Truequis',
    tagline: 'Intercambio transparente sin depender del efectivo',
    description:
      'Un mercado para comprar sin plata y hacer truequis con cosas que ya no usas. Un Truequis equivale a un peso.',
    status: 'activo',
    statusLabel: 'Activo',
    sinceLabel: 'Desde 2026',
    sinceYear: 2026,
    audience: 'Personas y hogares · Economía circular',
    thesisPillar: 'Economía circular y liquidez',
    categorySchema: 'ShoppingApplication',
    operatingSystem: 'Web',
    externalUrl: 'https://truequis.com',
    externalDomainLabel: 'truequis.com',
    logoPath: '/assets/logos/truequis.svg',
    logoAlt: 'Logo de Truequis',
    logoWidth: 84,
    logoHeight: 84,
    placaBg: '#0d6efd',
    highlightMetric: 'Equivalencia clara: 1 Truequis = 1 peso (COP)',
    problem:
      'En millones de hogares y negocios hay artículos en buen estado que ya no se usan, mientras al mismo tiempo faltan otros. El trueque directo falla cuando las dos partes no necesitan exactamente lo que ofrece la otra.',
    solution:
      'Truequis introduce una unidad de intercambio fácil de entender —1 Truequis equivale a 1 peso colombiano— para romper la barrera del trueque bilateral: publicas lo que ya no usas, acumulas valor y compras lo que sí necesitas sin sacar efectivo.',
    collaborationPrompt:
      '¿Tienes una comunidad, empresa o iniciativa de sostenibilidad que quiera activar jornadas de trueque digital?',
    faqs: [
      {
        question: '¿A cuánto equivale un Truequis?',
        answer:
          'Un Truequis equivale exactamente a un peso colombiano (1 COP), lo que facilita valorar artículos y comprar dentro del mercado sin confusiones.',
      },
      {
        question: '¿En qué se diferencia Truequis del trueque tradicional uno a uno?',
        answer:
          'No necesitas encontrar a alguien que quiera exactamente tu artículo y tenga justo lo que buscas: el valor circula dentro del mercado para que compres libremente con otros participantes.',
      },
      {
        question: '¿Dónde ingresar a Truequis?',
        answer: 'Puedes explorar la plataforma oficial en truequis.com.',
      },
    ],
  },
  {
    slug: 'badena',
    name: 'Badena',
    tagline: 'Infraestructura de datos para el comercio electrónico',
    description:
      'El directorio que estandariza las fichas de producto de los fabricantes y las conecta con tiendas en línea.',
    status: 'activo',
    statusLabel: 'Activo',
    sinceLabel: 'Desde 2026',
    sinceYear: 2026,
    audience: 'Fabricantes y tiendas en línea · B2B',
    thesisPillar: 'Estandarización y desintermediación',
    categorySchema: 'BusinessApplication',
    operatingSystem: 'Web',
    externalUrl: 'https://badena.com.co',
    externalDomainLabel: 'badena.com.co',
    logoPath: '/assets/logos/badena.svg',
    logoAlt: 'Logo de Badena',
    logoWidth: 180,
    logoHeight: 38,
    placaBg: '#1f3159',
    highlightMetric: 'Fichas estandarizadas de fabricante a tienda online',
    problem:
      'Cada tienda en línea vuelve a digitar manualmente fotos, referencias, variantes y descripciones de los mismos productos, generando errores de inventario, catálogos pobres y una enorme fricción para los fabricantes.',
    solution:
      'Badena funciona como un directorio maestro que estandariza las fichas de producto desde la fuente —el fabricante— y facilita su conexión ordenada con tiendas digitales para vender más rápido y con información confiable.',
    collaborationPrompt:
      '¿Eres fabricante, distribuidor o manejas una tienda en línea y quieres estandarizar tu catálogo con Badena?',
    faqs: [
      {
        question: '¿Qué problema resuelve Badena para los fabricantes?',
        answer:
          'Evita enviar catálogos dispersos en PDF u hojas de cálculo desactualizadas, centralizando fichas técnicas y comerciales listas para conectarse con múltiples canales digitales.',
      },
      {
        question: '¿Cómo beneficia Badena a las tiendas en línea?',
        answer:
          'Reduce el trabajo repetitivo de carga de productos y mejora la precisión de las fichas con datos consistentes provenientes del fabricante.',
      },
      {
        question: '¿Cuál es el sitio web oficial de Badena?',
        answer: 'Puedes consultar el proyecto en badena.com.co.',
      },
    ],
  },
  {
    slug: 'ovni-tiendas',
    name: 'Ovni Tiendas',
    tagline: 'Compra directo a comercios cercanos, sin intermediarios costosos',
    description:
      'Productos y servicios de comercios cercanos. Pides directo y ahorras dinero.',
    status: 'activo',
    statusLabel: 'Activo',
    sinceLabel: 'Desde 2023',
    sinceYear: 2023,
    audience: 'Comercios locales y compradores',
    thesisPillar: 'Comercio directo sin comisiones abusivas',
    categorySchema: 'ShoppingApplication',
    operatingSystem: 'Web / WhatsApp / Móvil',
    externalUrl: 'https://ovnitiendas.com',
    externalDomainLabel: 'ovnitiendas.com',
    logoPath: '/assets/logos/ovni-tiendas.svg',
    logoAlt: 'Logo de Ovni Tiendas',
    logoWidth: 180,
    logoHeight: 34,
    placaBg: '#6ecc6e',
    highlightMetric: 'Venta directa sin comisiones por pedido',
    problem:
      'Las plataformas de intermediación encarecen los productos para el comprador y se quedan con márgenes altos de cada venta del comercio local, debilitando al tendero y al emprendimiento de barrio.',
    solution:
      'Ovni Tiendas conecta a compradores con productos y servicios de comercios cercanos mediante pedidos directos —apoyando flujos simples como WhatsApp— para que el comercio conserve su venta y el cliente pague lo justo.',
    collaborationPrompt:
      '¿Tienes una red de comercios locales, asociación barrial o franquicia que busque digitalizar pedidos sin perder margen?',
    faqs: [
      {
        question: '¿Qué diferencia a Ovni Tiendas de otras apps de domicilios?',
        answer:
          'Prioriza la relación directa entre comprador y comercio cercano, evitando comisiones elevadas por cada venta y permitiendo un trato más transparente.',
      },
      {
        question: '¿Desde cuándo está activo Ovni Tiendas?',
        answer:
          'Ovni Tiendas opera desde 2023 como parte del ecosistema de comercio directo y logística local liderado por Andrés Ortega Coello.',
      },
    ],
  },
  {
    slug: 'ovniapp',
    name: 'OvniApp',
    tagline: 'Movilidad, logística y apps con marca propia',
    description:
      'Viajes para pasajeros y conductores, logística de domicilios y apps con marca propia.',
    status: 'activo',
    statusLabel: 'Activo',
    sinceLabel: 'Desde 2019',
    sinceYear: 2019,
    audience: 'Pasajeros, conductores y operadores logísticos',
    thesisPillar: 'Movilidad y tecnología compartida',
    categorySchema: 'TravelApplication',
    operatingSystem: 'Android / iOS / Web',
    externalUrl: 'https://ovni.app',
    externalDomainLabel: 'ovni.app',
    logoPath: '/assets/logos/ovniapp.svg',
    logoAlt: 'Logo de OvniApp',
    logoWidth: 180,
    logoHeight: 45,
    placaBg: '#20c045',
    highlightMetric: 'En operación desde 2019 · Disponible en Google Play',
    problem:
      'Las plataformas tradicionales de transporte concentran la utilidad lejos de las ciudades donde operan, mientras muchos operadores locales carecen de tecnología propia para competir con marca independiente.',
    solution:
      'OvniApp nació en 2019 para ofrecer viajes, logística de domicilios y soluciones de apps con marca propia, permitiendo incluso que pasajeros y conductores actúen como socios que comparten el crecimiento de la red.',
    collaborationPrompt:
      '¿Operas una empresa de transporte, flota de domicilios o quieres lanzar una app de movilidad con tu propia marca?',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.ovniapp.user&hl=es_CO',
    faqs: [
      {
        question: '¿Qué servicios ofrece OvniApp?',
        answer:
          'Combina viajes para pasajeros y conductores, logística de domicilios y desarrollo/operación de aplicaciones con marca propia para aliados locales.',
      },
      {
        question: '¿Dónde se encuentra disponible la app de pasajeros?',
        answer:
          'Cuenta con ficha pública en Google Play como OvniApp Socio Pasajero y portal informativo en ovni.app.',
      },
      {
        question: '¿Desde qué año existe OvniApp?',
        answer:
          'OvniApp está activa desde 2019, consolidando más de seis años de aprendizaje real en movilidad, logística y operación con usuarios en Colombia.',
      },
    ],
  },
  {
    slug: 'la-red-vecina',
    name: 'La Red Vecina',
    tagline: 'Nos cuidamos: confianza y colaboración hiperlocal',
    description:
      'Iniciativa en fase de incubación enfocada en conectar vecinos para el cuidado mutuo, alertas preventivas y apoyo cotidiano en cada barrio.',
    status: 'incubacion',
    statusLabel: 'En incubación',
    sinceLabel: 'Laboratorio 2026',
    sinceYear: 2026,
    audience: 'Comunidades y barrios',
    thesisPillar: 'Tejido social y cuidado mutuo',
    categorySchema: 'SocialNetworkingApplication',
    operatingSystem: 'En definición',
    logoPath: '/assets/logos/la-red-vecina.svg',
    logoAlt: 'Logo de La Red Vecina',
    logoWidth: 100,
    logoHeight: 84,
    placaBg: '#ffffff',
    placaLight: true,
    highlightMetric: 'En etapa de diseño y validación de hipótesis',
    problem:
      'Aunque vivimos pared con pared, los canales digitales actuales suelen dividir la atención entre ruido masivo y desconfianza, dejando sin herramienta simple a los vecinos que quieren apoyarse y cuidarse mutuamente.',
    solution:
      'La Red Vecina —bajo el lema «Nos cuidamos»— explora una experiencia hiperlocal sencilla para fortalecer el tejido barrial, compartir alertas útiles y coordinar ayuda cotidiana sin fricción.',
    collaborationPrompt:
      '¿Lideras una junta de acción comunal, conjunto residencial o comunidad interesada en probar el piloto de La Red Vecina?',
    faqs: [
      {
        question: '¿Por qué La Red Vecina aparece como «En incubación»?',
        answer:
          'Porque es una iniciativa activa en exploración conceptual y validación de modelo, antes de abrir un sitio o app definitiva al público general. Si quieres enterarte de su lanzamiento, puedes escribir desde la sección Contacto.',
      },
    ],
  },
  {
    slug: 'quiera',
    name: 'Quiera',
    tagline: 'Comunidad de compradores (aprendizaje fundacional)',
    description:
      'Comunidad de compradores. Primer ciclo emprendedor que sentó las bases de lo que luego evolucionó hacia comercio directo y economía colaborativa.',
    status: 'historico',
    statusLabel: 'Ciclo cerrado',
    sinceLabel: '2014 – 2017',
    untilLabel: 'Aprendizaje clave',
    sinceYear: 2014,
    untilYear: 2017,
    audience: 'Comunidad de compradores',
    thesisPillar: 'Experiencia fundacional',
    categorySchema: 'ShoppingApplication',
    operatingSystem: 'Web (histórico)',
    externalUrl: 'https://quiera.co',
    externalDomainLabel: 'quiera.co (archivo)',
    logoPath: '/assets/logos/quiera.svg',
    logoAlt: 'Logo de Quiera',
    logoWidth: 180,
    logoHeight: 53,
    placaBg: '#ffffff',
    placaLight: true,
    highlightMetric: 'Ciclo 2014–2017 · Semilla de Ovni Tiendas y Truequis',
    problem:
      'En 2014 los compradores y pequeños vendedores en Colombia todavía enfrentaban mucha desconfianza y falta de espacios comunitarios claros para descubrir productos y coordinar compras.',
    solution:
      'Quiera reunió a una comunidad de compradores durante tres años de operación real. Aunque cerró su ciclo en 2017, los aprendizajes sobre incentivos, fricción logística y confianza directa guiaron el nacimiento de OvniApp (2019), Ovni Tiendas (2023) y Truequis (2026).',
    collaborationPrompt:
      '¿Te interesa conversar sobre lecciones aprendidas de un primer marketplace comunitario en Colombia?',
    faqs: [
      {
        question: '¿Por qué mantener Quiera en el portafolio si cerró en 2017?',
        answer:
          'Porque construir tecnología real implica iterar y aprender. Mostrar el ciclo completo desde 2014 refleja transparencia y explica cómo la experiencia de Quiera alimentó los emprendimientos actuales.',
      },
    ],
  },
];

export const ACTIVE_VENTURES = EMPRENDIMIENTOS.filter((v) => v.status === 'activo');
export const INCUBATION_VENTURES = EMPRENDIMIENTOS.filter((v) => v.status === 'incubacion');
export const HISTORICAL_VENTURES = EMPRENDIMIENTOS.filter((v) => v.status === 'historico');

export function getVentureBySlug(slug: string): Emprendimiento | undefined {
  return EMPRENDIMIENTOS.find((v) => v.slug === slug);
}
