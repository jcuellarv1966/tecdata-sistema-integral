import { describe, expect, it } from 'vitest'
import { POLITICA_TESTIMONIOS, TESTIMONIOS, testimoniosAutorizados } from './testimonios.js'

describe('política de testimonios (UT-LP2-03)', () => {
  it('permite nombres e imágenes solo con autorización y licencia válida', () => {
    expect(POLITICA_TESTIMONIOS.requiereAutorizacion).toBe(true)
    expect(POLITICA_TESTIMONIOS.permiteNombres).toBe(true)
    expect(POLITICA_TESTIMONIOS.permiteImagenes).toBe(true)
    expect(POLITICA_TESTIMONIOS.requiereLicenciaImagen).toBe(true)
    expect(POLITICA_TESTIMONIOS.plantillaCargo).toBe('Cliente TEC DATA')
  })

  it('define un estado vacío honesto', () => {
    expect(POLITICA_TESTIMONIOS.estadoVacio.titulo).toBeTruthy()
    expect(POLITICA_TESTIMONIOS.estadoVacio.descripcion).toContain('autorizaciones')
  })
})

describe('selección de testimonios', () => {
  it('no publica la lista actual mientras no haya autorizaciones', () => {
    expect(TESTIMONIOS).toHaveLength(0)
    expect(testimoniosAutorizados(TESTIMONIOS)).toHaveLength(0)
  })

  it('descarta testimonios sin autorizar y acepta solo los aprobados', () => {
    const propuestos = [
      { id: 'a', texto: 'Buen servicio', autorizado: false },
      { id: 'b', texto: 'Excelente acompañamiento', autorizado: true, cargo: 'Cliente TEC DATA', iniciales: 'CT' }
    ]
    const autorizados = testimoniosAutorizados(propuestos)
    expect(autorizados).toHaveLength(1)
    expect(autorizados[0].id).toBe('b')
  })
})
