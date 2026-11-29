import { describe, expect, it } from 'vitest'
import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { AVISO_ILUSTRATIVO, TESTIMONIOS_ILUSTRATIVOS } from './testimoniosIlustrativos.js'

describe('testimonios ilustrativos', () => {
  it('define doce testimonios con identificadores únicos', () => {
    expect(TESTIMONIOS_ILUSTRATIVOS).toHaveLength(12)
    expect(new Set(TESTIMONIOS_ILUSTRATIVOS.map((t) => t.id)).size).toBe(12)
    TESTIMONIOS_ILUSTRATIVOS.forEach((testimonio) => {
      expect(testimonio.texto.trim().length).toBeGreaterThan(20)
      expect(testimonio.cargo).toBeTruthy()
      expect(testimonio.iniciales).toHaveLength(2)
    })
  })

  it('usa doce avatares SVG locales en lugar de fotos de personas', () => {
    const imagenes = TESTIMONIOS_ILUSTRATIVOS.map((testimonio) => testimonio.imagen)
    expect(new Set(imagenes).size).toBe(12)
    imagenes.forEach((imagen) => {
      expect(imagen.startsWith('/images/avatares/')).toBe(true)
      expect(existsSync(resolve(process.cwd(), 'public', imagen.slice(1)))).toBe(true)
    })
    expect(JSON.stringify(TESTIMONIOS_ILUSTRATIVOS).toLowerCase()).not.toMatch(/\.jpg|\.png|\.webp/)
    expect(AVISO_ILUSTRATIVO).toContain('No representan personas reales')
  })
})
