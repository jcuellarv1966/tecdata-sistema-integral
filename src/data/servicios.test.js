import { describe, expect, it } from 'vitest'
import { GRUPOS_SERVICIOS, SERVICIOS, serviciosPorGrupo } from './servicios.js'

describe('catálogo de servicios (UT-20-01)', () => {
  it('publica diez servicios con datos completos', () => {
    expect(SERVICIOS).toHaveLength(10)
    SERVICIOS.forEach((servicio) => {
      expect(servicio.slug).toBeTruthy()
      expect(servicio.label).toBeTruthy()
      expect(servicio.desc).toBeTruthy()
      expect(servicio.detalle).toBeTruthy()
    })
  })

  it('agrupa los diez servicios en tres áreas sin duplicados', () => {
    expect(GRUPOS_SERVICIOS).toHaveLength(3)
    const grupos = serviciosPorGrupo()
    const slugs = grupos.flatMap((grupo) => grupo.servicios.map((servicio) => servicio.slug))
    expect(slugs).toHaveLength(10)
    expect(new Set(slugs).size).toBe(10)
    expect(new Set(slugs)).toEqual(new Set(SERVICIOS.map((servicio) => servicio.slug)))
    grupos.forEach((grupo) => expect(grupo.servicios.every(Boolean)).toBe(true))
  })

  it('usa una imagen distinta por tarjeta (UT-20-02)', () => {
    expect(new Set(SERVICIOS.map((servicio) => servicio.image)).size).toBe(10)
    SERVICIOS.forEach((servicio) => expect(servicio.image.startsWith('/images/')).toBe(true))
  })
})
