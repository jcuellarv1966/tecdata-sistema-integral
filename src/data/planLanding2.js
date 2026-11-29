// Estructura del plan 02 derivada del video de Cristian Mihai y de la landing 1.2.
// Sprint 22: fuente única para capítulos mapeados y sprints de reformulación.

export const CAPITULOS_VIDEO = [
  {
    id: 1,
    nombre: 'Project Intro',
    minuto: '0:00',
    estado: 'cubierto',
    destino: 'Plan y actas S0-S21',
    evidencia: 'Documentos corporativos y del ciclo de software ya aprobados'
  },
  {
    id: 2,
    nombre: 'Project Setup',
    minuto: '3:29',
    estado: 'cubierto',
    destino: 'React + Vite + Tailwind 4',
    evidencia: 'designTokens.js, @theme y compuertas de CI vigentes'
  },
  {
    id: 3,
    nombre: 'Header',
    minuto: '19:29',
    estado: 'cubierto',
    destino: 'Cabecera de la landing 1.2',
    evidencia: 'Sprint S19: logo y botón de acceso; 7 anclas tras revisar R-05'
  },
  {
    id: 4,
    nombre: 'Hero',
    minuto: '33:48',
    estado: 'cubierto',
    destino: 'Hero de la landing 1.2',
    evidencia: 'Sprint S19: LCP, lema, H1 y dos CTA; Sprint S21: preload de imagen'
  },
  {
    id: 5,
    nombre: 'About',
    minuto: '50:46',
    estado: 'nuevo',
    destino: 'Sprint S23',
    evidencia: 'Sección a incorporar con misión, visión 2030 y sede'
  },
  {
    id: 6,
    nombre: 'Services',
    minuto: '1:05:30',
    estado: 'cubierto',
    destino: 'Sección #servicios',
    evidencia: 'Sprint S20: 10 servicios en 3 áreas'
  },
  {
    id: 7,
    nombre: 'Projects',
    minuto: '1:31:00',
    estado: 'nuevo',
    destino: 'Sprint S24',
    evidencia: 'Galería de casos públicos agregados'
  },
  {
    id: 8,
    nombre: 'Testimonials',
    minuto: '1:48:30',
    estado: 'nuevo',
    destino: 'Sprint S25',
    evidencia: 'Prueba social autorizada o estado vacío elegante'
  },
  {
    id: 9,
    nombre: 'Contact',
    minuto: '1:57:32',
    estado: 'cubierto',
    destino: 'Sección #contacto',
    evidencia: 'Sprint S21: formulario validado y copy honesto'
  },
  {
    id: 10,
    nombre: 'Scroll Reveal Animations',
    minuto: '2:14:38',
    estado: 'nuevo',
    destino: 'Sprint S26',
    evidencia: 'Movimiento discreto con prefers-reduced-motion'
  }
]

export const SPRINTS_PLAN02 = [
  {
    id: 'S22',
    semana: 1,
    objetivo: 'Auditoría visual y mapa del plan 02',
    entregable: 'Mapa LP2, brechas y moodboard',
    kpi: '10 capítulos traducidos'
  },
  {
    id: 'S23',
    semana: 2,
    objetivo: 'Sección About institucional',
    entregable: 'Quiénes somos',
    kpi: '3 bloques aprobados'
  },
  {
    id: 'S24',
    semana: 3,
    objetivo: 'Sección Projects con casos públicos',
    entregable: 'Galería de proyectos',
    kpi: '3 casos agregados'
  },
  {
    id: 'S25',
    semana: 4,
    objetivo: 'Sección Testimonials autorizada',
    entregable: 'Prueba social segura',
    kpi: '0 testimonios sin autorización'
  },
  {
    id: 'S26',
    semana: 5,
    objetivo: 'Capa de scroll reveal accesible',
    entregable: 'Animaciones y microinteracciones',
    kpi: '0 regresiones responsive'
  },
  { id: 'S27', semana: 6, objetivo: 'QA final y release 2.0', entregable: 'Versión publicada', kpi: 'Lighthouse ≥ 90' }
]
