import { describe, expect, it } from 'vitest'
import { secciones } from './landingCopy.js'
import { CAPITULOS_VIDEO, SPRINTS_PLAN02 } from './planLanding2.js'
import { TESTIMONIOS_ILUSTRATIVOS } from './testimoniosIlustrativos.js'
import { DISTANCIA_MAX_REVEAL, DURACION_REVEAL_MS, UMBRAL_REVEAL } from '../lib/reveal.js'

describe('cierre del plan 02 (UT-LP2-05)', () => {
  it('conserva las secciones nuevas y la capa reveal', () => {
    const ids = secciones.map((seccion) => seccion.id)
    expect(ids).toContain('about')
    expect(ids).toContain('proyectos')
    expect(ids).toContain('testimonios')
    expect(ids).toContain('contacto')
    expect(UMBRAL_REVEAL).toBe(0.15)
    expect(DISTANCIA_MAX_REVEAL).toBe(24)
    expect(DURACION_REVEAL_MS).toBe(700)
  })

  it('mantiene el mapa del plan y los doce testimonios ilustrativos', () => {
    expect(CAPITULOS_VIDEO).toHaveLength(10)
    expect(SPRINTS_PLAN02).toHaveLength(6)
    expect(TESTIMONIOS_ILUSTRATIVOS).toHaveLength(12)
  })
})
