import { describe, expect, it } from 'vitest'
import { CAPITULOS_VIDEO, SPRINTS_PLAN02 } from './planLanding2.js'

describe('plan landing 02 · capítulos (UT-LP2-00)', () => {
  it('mapea los diez capítulos del video con estado y destino', () => {
    expect(CAPITULOS_VIDEO).toHaveLength(10)
    CAPITULOS_VIDEO.forEach((capitulo, indice) => {
      expect(capitulo.id).toBe(indice + 1)
      expect(capitulo.nombre).toBeTruthy()
      expect(capitulo.minuto).toBeTruthy()
      expect(['cubierto', 'a reforzar', 'nuevo']).toContain(capitulo.estado)
      expect(capitulo.destino).toBeTruthy()
      expect(capitulo.evidencia).toBeTruthy()
    })
  })

  it('clasifica exactamente cuatro capítulos como nuevos', () => {
    const nuevos = CAPITULOS_VIDEO.filter((capitulo) => capitulo.estado === 'nuevo')
    expect(nuevos).toHaveLength(4)
    expect(nuevos.map((capitulo) => capitulo.nombre)).toEqual([
      'About',
      'Projects',
      'Testimonials',
      'Scroll Reveal Animations'
    ])
  })
})

describe('plan landing 02 · sprints (UT-LP2-00)', () => {
  it('define seis sprints con objetivo, entregable y KPI', () => {
    expect(SPRINTS_PLAN02).toHaveLength(6)
    expect(SPRINTS_PLAN02.map((sprint) => sprint.id)).toEqual(['S22', 'S23', 'S24', 'S25', 'S26', 'S27'])
    SPRINTS_PLAN02.forEach((sprint) => {
      expect(sprint.semana).toBeGreaterThan(0)
      expect(sprint.objetivo).toBeTruthy()
      expect(sprint.entregable).toBeTruthy()
      expect(sprint.kpi).toBeTruthy()
    })
  })
})

describe('plan landing 02 · contenido público (UT-LP2-00b)', () => {
  it('no define tareas con datos privados', () => {
    const texto = JSON.stringify({ CAPITULOS_VIDEO, SPRINTS_PLAN02 }).toLowerCase()
    ;['factura', 'cartera', 'aporte', 'contrato'].forEach((termino) => {
      expect(texto).not.toContain(termino)
    })
  })
})
