import { describe, expect, it } from 'vitest'
import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { PROYECTOS } from './proyectos.js'

describe('casos públicos de Projects (UT-LP2-02)', () => {
  it('publica tres casos con identificadores únicos y resúmenes breves', () => {
    expect(PROYECTOS).toHaveLength(3)
    expect(new Set(PROYECTOS.map((proyecto) => proyecto.id)).size).toBe(3)
    PROYECTOS.forEach((proyecto) => {
      expect(proyecto.titulo).toBeTruthy()
      expect(proyecto.resumen.trim().split(/\s+/).length).toBeLessThanOrEqual(30)
      expect(proyecto.alt).toBeTruthy()
    })
  })

  it('no incluye nombres de clientes ni datos privados', () => {
    const texto = JSON.stringify(PROYECTOS).toLowerCase()
    ;['factura', 'cartera', 'aporte', 'contrato'].forEach((termino) => {
      expect(texto).not.toContain(termino)
    })
  })
})

describe('imágenes de Projects (UT-LP2-02b)', () => {
  it('referencia tres WebP existentes y únicos', () => {
    const imagenes = PROYECTOS.map((proyecto) => proyecto.imagen)
    expect(new Set(imagenes).size).toBe(3)
    imagenes.forEach((imagen) => {
      expect(imagen.startsWith('/images/')).toBe(true)
      expect(existsSync(resolve(process.cwd(), 'public', imagen.slice(1)))).toBe(true)
    })
  })
})
