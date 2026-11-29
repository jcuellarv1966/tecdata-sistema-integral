import { describe, expect, it } from 'vitest'
import { cta, contacto, hero, marca, navegacion, pie, pillares, secciones } from './landingCopy.js'

describe('landing copy · estructura (UT-17-01)', () => {
  it('define diez secciones con identificadores únicos', () => {
    expect(secciones).toHaveLength(10)
    expect(new Set(secciones.map((s) => s.id)).size).toBe(10)
    secciones.forEach((s) => {
      expect(s.id).toBeTruthy()
      expect(s.titulo).toBeTruthy()
      expect(s.proposito).toBeTruthy()
    })
  })

  it('las anclas del menú corresponden a secciones definidas', () => {
    const ids = new Set(secciones.map((s) => s.id))
    navegacion.forEach((item) => {
      const ancla = item.to.replace('/#', '').replace('/', '')
      expect(ids.has(ancla || 'inicio')).toBe(true)
    })
  })
})

describe('landing copy · contenido público (UT-17-02)', () => {
  it('no incluye términos reservados ni identificadores de terceros', () => {
    const texto = JSON.stringify({ cta, contacto, hero, marca, navegacion, pie, pillares, secciones }).toLowerCase()
    ;['factura', 'cartera', 'aporte', 'contrato'].forEach((termino) => {
      expect(texto).not.toContain(termino)
    })
    expect(texto).not.toMatch(/\b[0-9a-f]{8}-[0-9a-f]{4}-/i)
  })
})

describe('landing copy · navegación y CTA (UT-17-03)', () => {
  it('mantiene siete etiquetas cortas y destinos únicos (R-05)', () => {
    expect(navegacion).toHaveLength(7)
    expect(new Set(navegacion.map((i) => i.etiqueta)).size).toBe(7)
    expect(new Set(navegacion.map((i) => i.to)).size).toBe(7)
    navegacion.forEach((item) => {
      expect(item.etiqueta.trim().split(/\s+/).length).toBeLessThanOrEqual(5)
      expect(item.to.startsWith('/')).toBe(true)
    })
  })

  it('usa los textos de CTA aprobados y los enlaces legales del pie', () => {
    expect(cta.primario.etiqueta).toBe('Solicitar información')
    expect(cta.secundario.etiqueta).toBe('Ver servicios')
    expect(pie.enlaces).toEqual(['Privacidad', 'Términos', 'Acceso'])
  })
})
