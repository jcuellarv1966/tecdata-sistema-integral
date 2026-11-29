import { describe, expect, it } from 'vitest'
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs'
import { resolve } from 'node:path'

const root = process.cwd()
const imagesDir = resolve(root, 'public/images')
const indexPath = resolve(root, 'index.html')
const recursosDoc = resolve(root, 'docs/RECURSOS_GRAFICOS.md')
const manualDoc = resolve(root, 'docs/MANUAL_VISUAL.md')

const webpFiles = () => readdirSync(imagesDir).filter((file) => file.endsWith('.webp'))

describe('activos gráficos de la landing (UT-18-02)', () => {
  it('conserva los 16 WebP del catálogo y añade los 2 nuevos', () => {
    expect(webpFiles()).toHaveLength(18)
    expect(existsSync(resolve(imagesDir, 'og-landing.webp'))).toBe(true)
    expect(existsSync(resolve(imagesDir, 'cierre-institucional.webp'))).toBe(true)
  })

  it('mantiene cada imagen por debajo de 150 KB', () => {
    webpFiles().forEach((file) => {
      expect(statSync(resolve(imagesDir, file)).size).toBeLessThan(150 * 1024)
    })
  })

  it('incluye el logotipo completo, la versión compacta y el favicon', () => {
    ;['logo.svg', 'logo-compacto.svg', 'favicon.svg'].forEach((file) => {
      expect(existsSync(resolve(imagesDir, file))).toBe(true)
    })
  })
})

describe('metadatos de la landing (UT-18-03)', () => {
  it('declara favicon, descripción y propiedades Open Graph', () => {
    const html = readFileSync(indexPath, 'utf8')
    expect(html).toContain('rel="icon"')
    expect(html).toContain('name="description"')
    ;['og:title', 'og:type', 'og:image', 'og:url', 'og:description', 'og:locale', 'og:image:alt'].forEach((prop) => {
      expect(html).toContain(`property="${prop}"`)
    })
  })
})

describe('trazabilidad de licencias (UT-18-04)', () => {
  it('registra todos los WebP y la licencia correcta de Lucide', () => {
    const recursos = readFileSync(recursosDoc, 'utf8')
    webpFiles().forEach((file) => expect(recursos).toContain(file))
    expect(recursos).toContain('Unsplash')
    const manual = readFileSync(manualDoc, 'utf8')
    expect(manual).toContain('ISC License')
    expect(manual).not.toContain('lucide-react` (MIT)')
  })
})
