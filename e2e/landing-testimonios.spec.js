import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import { AVISO_ILUSTRATIVO, TESTIMONIOS_ILUSTRATIVOS } from '../src/data/testimoniosIlustrativos.js'

test('Testimonials muestra el carrusel ilustrativo con su aviso', async ({ page }) => {
  await page.goto('/')
  const seccion = page.locator('#testimonios')
  await expect(seccion.getByRole('heading', { name: 'Lo que dicen nuestros clientes' })).toBeVisible()
  await expect(seccion.getByText(AVISO_ILUSTRATIVO)).toBeVisible()
  await expect(seccion.getByRole('region', { name: 'Carrusel de testimonios ilustrativos' })).toBeVisible()
  await expect(seccion.getByText(new RegExp(TESTIMONIOS_ILUSTRATIVOS[0].texto.slice(0, 20)))).toBeVisible()
  await expect(seccion.getByRole('button', { name: 'Ir al grupo 4' })).toBeVisible()
})

test('el testimonio muestra un avatar ilustrado local', async ({ page }) => {
  await page.goto('/')
  const imagen = page.locator('#testimonios [aria-live] img')
  await imagen.scrollIntoViewIfNeeded()
  await expect(imagen).toBeVisible()
  await expect.poll(() => imagen.evaluate((img) => img.naturalWidth)).toBeGreaterThan(0)
  const datos = await imagen.evaluate((img) => ({ src: img.getAttribute('src'), ancho: img.naturalWidth }))
  expect(datos.src.startsWith('/images/avatares/')).toBe(true)
  expect(datos.ancho).toBeGreaterThan(0)
})

test('el carrusel avanza y retrocede con accesibilidad', async ({ page }) => {
  await page.goto('/')
  const seccion = page.locator('#testimonios')
  await seccion.getByRole('button', { name: 'Testimonio siguiente' }).click()
  await expect(seccion.getByText(new RegExp(TESTIMONIOS_ILUSTRATIVOS[1].texto.slice(0, 20)))).toBeVisible()
  await seccion.getByRole('button', { name: 'Testimonio anterior' }).click()
  await expect(seccion.getByText(new RegExp(TESTIMONIOS_ILUSTRATIVOS[0].texto.slice(0, 20)))).toBeVisible()
  await seccion.getByRole('button', { name: 'Ir al grupo 2' }).click()
  await expect(seccion.getByText(new RegExp(TESTIMONIOS_ILUSTRATIVOS[3].texto.slice(0, 20)))).toBeVisible()
})

test('la sección Testimonials cumple axe WCAG AA', async ({ page }) => {
  await page.goto('/')
  const resultados = await new AxeBuilder({ page }).exclude('header').withTags(['wcag2a', 'wcag2aa']).analyze()
  const graves = resultados.violations.filter((violacion) => ['serious', 'critical'].includes(violacion.impact))
  expect(graves).toEqual([])
})

test('Testimonials no genera desbordamiento a 390 px', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
  expect(overflow).toBeLessThanOrEqual(1)
})
