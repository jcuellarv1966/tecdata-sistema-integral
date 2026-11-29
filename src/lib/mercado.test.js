import { describe, expect, it } from 'vitest'
import { claseVariacion, tendenciaVariacion } from './mercado.js'

describe('tendencia de cotizaciones (UT-20-04)', () => {
  it('clasifica variaciones positivas y negativas', () => {
    expect(tendenciaVariacion(1.25)).toBe('positiva')
    expect(tendenciaVariacion(-0.18)).toBe('negativa')
    expect(tendenciaVariacion(0)).toBe('positiva')
  })

  it('aplica el color semántico correcto', () => {
    expect(claseVariacion(1.25)).toBe('text-success')
    expect(claseVariacion(-0.18)).toBe('text-danger')
  })
})
