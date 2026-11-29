// Copy institucional aprobado en el Sprint 17 para la landing page pública.
// Fuente: Manual de Identidad Visual, BRD, estudio de viabilidad y docs/landing_contenido.md.

export const marca = {
  razonSocial: 'TEC DATA S.A.C.',
  lema: 'Alta tecnología en inversiones rentables',
  lemaDestacado: 'ALTA TECNOLOGÍA EN INVERSIONES RENTABLES',
  sede: 'Urb. Cáceres Aramayo Mza. D prima Lote 50, Nuevo Chimbote, Ancash, Perú'
}

export const secciones = [
  { id: 'cabecera', titulo: 'Cabecera', proposito: 'Identidad y navegación' },
  { id: 'inicio', titulo: 'TEC DATA S.A.C.', proposito: 'Comunicar el valor en 10 segundos' },
  { id: 'about', titulo: 'Quiénes somos', proposito: 'Presentar la institución' },
  { id: 'propuesta', titulo: 'Por qué TEC DATA', proposito: 'Generar confianza' },
  { id: 'servicios', titulo: 'Servicios', proposito: 'Ordenar la oferta' },
  { id: 'proyectos', titulo: 'Proyectos', proposito: 'Mostrar casos públicos agregados' },
  { id: 'inmuebles', titulo: 'Portal inmobiliario', proposito: 'Mostrar ofertas públicas' },
  { id: 'mercado', titulo: 'Información de mercado', proposito: 'Contextualizar cifras' },
  { id: 'testimonios', titulo: 'Testimonios', proposito: 'Mostrar experiencia ilustrada y autorizada' },
  { id: 'contacto', titulo: 'Contacto', proposito: 'Convertir la visita' },
  { id: 'pie', titulo: 'Pie institucional', proposito: 'Cerrar y cumplir' }
]

export const navegacion = [
  { etiqueta: 'Inicio', to: '/' },
  { etiqueta: 'Nosotros', to: '/#about' },
  { etiqueta: 'Servicios', to: '/#servicios' },
  { etiqueta: 'Proyectos', to: '/#proyectos' },
  { etiqueta: 'Inmuebles', to: '/#inmuebles' },
  { etiqueta: 'Mercado', to: '/#mercado' },
  { etiqueta: 'Contacto', to: '/#contacto' }
]

export const hero = {
  eyebrow: marca.lema,
  titulo: marca.razonSocial,
  descripcion: 'Información, asesoría e intermediación para PYMES, inversionistas y empresarios.'
}

export const cta = {
  primario: { etiqueta: 'Solicitar información', destino: '#contacto' },
  secundario: { etiqueta: 'Ver servicios', destino: '#servicios' }
}

export const pillares = [
  {
    titulo: 'Asesoría empresarial',
    descripcion: 'Diagnóstico, planes de negocios y acompañamiento para decidir con información.'
  },
  {
    titulo: 'Soluciones inmobiliarias',
    descripcion: 'Corretaje, tasación y gestión de propiedades con seguimiento cercano.'
  },
  {
    titulo: 'Mercado de capitales',
    descripcion: 'Instrumentos de inversión y financiamiento para distintos perfiles.'
  }
]

export const contacto = {
  titulo: 'Hablemos de su proyecto',
  descripcion: 'Complete el formulario y registraremos su solicitud para darle seguimiento.',
  confirmacion: 'Registramos su solicitud. Le contactaremos pronto.',
  sede: marca.sede
}

export const pie = {
  enlaces: ['Privacidad', 'Términos', 'Acceso'],
  nota: 'Contenido público y datos agregados. Sin información de terceros.'
}
