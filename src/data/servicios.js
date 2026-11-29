// Contenido de las tarjetas de la portada y de sus vistas de detalle.
export const SERVICIOS = [
  {
    slug: 'planes-de-negocios',
    label: 'Planes de negocios y estudios de factibilidad',
    desc: 'Diagnóstico, modelo y viabilidad de su proyecto.',
    image: '/images/servicio-01.webp',
    detalle:
      'Elaboramos un plan de negocios completo con análisis de mercado, proyecciones financieras y evaluación de riesgos. El estudio de factibilidad determina si la iniciativa es técnica, comercial y económicamente viable antes de invertir recursos.',
    beneficios: [
      'Análisis de mercado y competencia',
      'Proyecciones a 3 y 5 años',
      'Evaluación de riesgos y mitigaciones',
      'Recomendaciones accionables'
    ]
  },
  {
    slug: 'corretaje-de-inmuebles',
    label: 'Corretaje de inmuebles',
    desc: 'Compraventa y gestión de propiedades.',
    image: '/images/servicio-02.webp',
    detalle:
      'Acompañamos la compraventa y arrendamiento de propiedades con tasación, publicación, negociación y gestión documental. Nuestro objetivo es cerrar operaciones seguras y con valor justo para ambas partes.',
    beneficios: [
      'Tasación comercial',
      'Difusión en canales propios y aliados',
      'Negociación asistida',
      'Revisión legal documental'
    ]
  },
  {
    slug: 'asesoria-en-inversiones',
    label: 'Asesoría en inversiones financieras',
    desc: 'Estrategias y acompañamiento financiero.',
    image: '/images/servicio-inversiones.webp',
    detalle:
      'Diseñamos estrategias de inversión alineadas a su perfil de riesgo y objetivos. Brindamos seguimiento periódico, reportes claros y recomendaciones basadas en el comportamiento del mercado.',
    beneficios: [
      'Perfilado de inversionista',
      'Estrategia personalizada',
      'Reportes periódicos',
      'Rebalanceo de cartera'
    ]
  },
  {
    slug: 'gestion-de-cartera',
    label: 'Gestión de cartera de inversiones',
    desc: 'Seguimiento y diversificación de cartera.',
    image: '/images/servicio-03.webp',
    detalle:
      'Administramos su cartera con criterios de diversificación, liquidez y control de riesgo. Cada decisión queda registrada y se comunica mediante el portal del titular.',
    beneficios: [
      'Diversificación por activo y sector',
      'Control de riesgo',
      'Seguimiento de rendimiento',
      'Información disponible en extranet'
    ]
  },
  {
    slug: 'fondo-de-inversiones',
    label: 'Oferta de participaciones en Fondo de Inversiones',
    desc: 'Acceso a fondos de inversión colectiva.',
    image: '/images/servicio-04.webp',
    detalle:
      'Gestionamos la suscripción de participaciones en fondos colectivos, con información clara sobre composición, riesgo, rentabilidad y condiciones de rescate.',
    beneficios: [
      'Acceso a fondos diversificados',
      'Información de composición y riesgo',
      'Seguimiento de aportes',
      'Gestión de rescates'
    ]
  },
  {
    slug: 'pagares-y-letras',
    label: 'Pagarés, letras de cambio e instrumentos de mesa de dinero',
    desc: 'Instrumentos de mesa de dinero y descuento.',
    image: '/images/servicio-05.webp',
    detalle:
      'Facilitamos la emisión y negociación de pagarés, letras de cambio y otros instrumentos de corto plazo para optimizar liquidez y capital de trabajo.',
    beneficios: [
      'Emisión y descuento de documentos',
      'Plazos ajustados a su operación',
      'Tasas competitivas',
      'Seguimiento de vencimientos'
    ]
  },
  {
    slug: 'juntas-de-efectivo',
    label: 'Organización y gestión de juntas de efectivo',
    desc: 'Coordinación y control de juntas de efectivo.',
    image: '/images/servicio-06.webp',
    detalle:
      'Organizamos juntas de efectivo con reglas claras, control de aportes y reportes de saldo accesibles para cada titular desde la extranet.',
    beneficios: ['Convocatoria y reglas claras', 'Control de aportes', 'Cálculo de saldos', 'Reportes por titular']
  },
  {
    slug: 'lineas-de-credito',
    label: 'Líneas de crédito para capital de trabajo',
    desc: 'Financiamiento para capital de trabajo.',
    image: '/images/servicio-07.webp',
    detalle:
      'Gestionamos líneas de crédito para financiar operaciones corrientes, inventarios y crecimiento, con estructura de pagos acorde a su flujo de caja.',
    beneficios: [
      'Evaluación de capacidad de pago',
      'Plazos flexibles',
      'Desembolsos ágiles',
      'Acompañamiento en la operación'
    ]
  },
  {
    slug: 'criptomonedas',
    label: 'Oferta de criptomonedas',
    desc: 'Operaciones con activos digitales.',
    image: '/images/servicio-08.webp',
    detalle:
      'Ofrecemos información y acompañamiento para operar con activos digitales, con énfasis en seguridad, custodia y comprensión de riesgos.',
    beneficios: ['Información de mercado', 'Protocolos de seguridad', 'Custodia responsable', 'Gestión de riesgo']
  },
  {
    slug: 'transferencias-monetarias',
    label: 'Transferencias monetarias',
    desc: 'Remesas y transferencias nacionales.',
    image: '/images/servicio-09.webp',
    detalle:
      'Realizamos transferencias y remesas con seguimiento, confirmación y comprobante descargable desde el portal del titular.',
    beneficios: [
      'Seguimiento de la operación',
      'Confirmación por webhook',
      'Comprobante en PDF',
      'Historial en extranet'
    ]
  }
]

// Agrupación comercial aprobada en el Sprint 20 para la landing page.
export const GRUPOS_SERVICIOS = [
  {
    id: 'empresarial',
    titulo: 'Empresarial',
    slugs: ['planes-de-negocios', 'lineas-de-credito']
  },
  {
    id: 'inmobiliario',
    titulo: 'Inmobiliario',
    slugs: ['corretaje-de-inmuebles']
  },
  {
    id: 'financiero',
    titulo: 'Financiero y capitales',
    slugs: [
      'asesoria-en-inversiones',
      'gestion-de-cartera',
      'fondo-de-inversiones',
      'pagares-y-letras',
      'juntas-de-efectivo',
      'criptomonedas',
      'transferencias-monetarias'
    ]
  }
]

export const serviciosPorGrupo = () =>
  GRUPOS_SERVICIOS.map((grupo) => ({
    ...grupo,
    servicios: grupo.slugs.map((slug) => SERVICIOS.find((servicio) => servicio.slug === slug))
  }))

export const DESTACADOS = [
  {
    slug: 'inversiones-con-proposito',
    title: 'Inversiones con propósito',
    text: 'Estructuramos carteras y opciones de financiamiento para PYMES e inversionistas.',
    image: '/images/servicio-inversiones.webp',
    alt: 'Gráfico de inversiones financieras',
    detalle:
      'Construimos soluciones de inversión con impacto medible: entendemos su horizonte, definimos objetivos y diseñamos una cartera que combina rentabilidad, liquidez y responsabilidad.',
    beneficios: [
      'Estrategia alineada a sus objetivos',
      'Métricas de impacto',
      'Reportes transparentes',
      'Acompañamiento continuo'
    ]
  },
  {
    slug: 'soluciones-inmobiliarias',
    title: 'Soluciones inmobiliarias',
    text: 'Corretaje, tasación y gestión de propiedades con acompañamiento integral.',
    image: '/images/servicio-inmuebles.webp',
    alt: 'Edificios de oficinas',
    detalle:
      'Cubrimos todo el ciclo de la propiedad: tasación, comercialización, negociación y gestión posterior, con información centralizada para el titular.',
    beneficios: ['Tasación especializada', 'Gestión integral', 'Información centralizada', 'Operaciones seguras']
  }
]

export const DETALLES = Object.fromEntries(
  [...SERVICIOS, ...DESTACADOS].map((item) => [item.slug, { titulo: item.label || item.title, ...item }])
)
