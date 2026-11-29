import { describe, expect, it } from 'vitest'
import { about } from './landingAbout.js'
import { pillares } from './landingCopy.js'

describe('sección About (UT-LP2-01)', () => {
  it('presenta tres bloques institucionales con contenido completo', () => {
    expect(about.id).toBe('about')
    expect(about.titulo).toBe('Quiénes somos')
    expect(about.bloques).toHaveLength(3)
    expect(about.bloques.map((bloque) => bloque.titulo)).toEqual(['Misión', 'Visión 2030', 'Sede'])
    about.bloques.forEach((bloque) => {
      expect(bloque.texto.length).toBeGreaterThan(10)
    })
  })

  it('no incluye términos reservados ni datos privados', () => {
    const texto = JSON.stringify(about).toLowerCase()
    ;['factura', 'cartera', 'aporte', 'contrato'].forEach((termino) => {
      expect(texto).not.toContain(termino)
    })
  })
})

describe('pilares reutilizados (UT-LP2-01b)', () => {
  it('conserva los tres pilares aprobados en S17', () => {
    expect(pillares).toHaveLength(3)
    expect(pillares.map((pilar) => pilar.titulo)).toEqual([
      'Asesoría empresarial',
      'Soluciones inmobiliarias',
      'Mercado de capitales'
    ])
  })
})
