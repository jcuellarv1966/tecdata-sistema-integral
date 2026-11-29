import { describe, expect, it } from 'vitest'
import {
  CLASE_ACTIVA,
  CLASE_REVEAL,
  DISTANCIA_MAX_REVEAL,
  DURACION_REVEAL_MS,
  UMBRAL_REVEAL,
  activarReveal,
  debeActivarReveal
} from './reveal.js'

describe('configuración del scroll reveal (UT-LP2-04)', () => {
  it('usa umbral 0,15, desplazamiento de 24 px y duración de 700 ms', () => {
    expect(UMBRAL_REVEAL).toBe(0.15)
    expect(DISTANCIA_MAX_REVEAL).toBe(24)
    expect(DURACION_REVEAL_MS).toBe(700)
    expect(CLASE_REVEAL).toBe('reveal-visible')
    expect(CLASE_ACTIVA).toBe('js-reveal')
  })

  it('no activa la animación con movimiento reducido (UT-LP2-04b)', () => {
    expect(debeActivarReveal(false)).toBe(true)
    expect(debeActivarReveal(true)).toBe(false)
  })
})

describe('activarReveal sin soporte de IntersectionObserver', () => {
  it('no marca el documento y devuelve una función de limpieza', () => {
    const root = { querySelectorAll: () => [] }
    const limpiar = activarReveal('[data-reveal]', root)
    expect(typeof limpiar).toBe('function')
    expect(document.documentElement.classList.contains('js-reveal')).toBe(false)
  })
})
