// Contenido institucional aprobado en el Sprint 23 para la sección About.
// Fuentes: Manual de Identidad Visual y Organigrama y Manual (MOF) de TEC DATA.

import { marca } from './landingCopy.js'

export const about = {
  id: 'about',
  eyebrow: 'Institución',
  titulo: 'Quiénes somos',
  descripcion: 'Somos una firma de asesoría empresarial, inmobiliaria y financiera con sede en Nuevo Chimbote, Ancash.',
  bloques: [
    {
      titulo: 'Misión',
      texto:
        'Asesorar en finanzas, valoración de empresas y gerencia estratégica, entregando instrumentos que optimicen los recursos de los clientes en un entorno global competitivo.'
    },
    {
      titulo: 'Visión 2030',
      texto:
        'Ser empresa líder en el mercado objetivo para 2030, reconocida por confiabilidad, calidad y seguridad en servicios financieros y de asesoría.'
    },
    {
      titulo: 'Sede',
      texto: marca.sede
    }
  ]
}
