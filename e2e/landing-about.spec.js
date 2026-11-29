import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

test('About muestra misión, visión 2030 y sede', async ({ page }) => {
  await page.goto('/')
  const seccion = page.locator('#about')
  await expect(seccion.getByRole('heading', { name: 'Quiénes somos' })).toBeVisible()
  for (const titulo of ['Misión', 'Visión 2030', 'Sede']) {
    await expect(seccion.getByRole('heading', { name: titulo })).toBeVisible()
  }
  await expect(
    seccion.getByText('Urb. Cáceres Aramayo Mza. D prima Lote 50, Nuevo Chimbote, Ancash, Perú')
  ).toBeVisible()
})

test('la propuesta de valor conserva los tres pilares dentro de About', async ({ page }) => {
  await page.goto('/')
  const propuesta = page.locator('#about #propuesta')
  await expect(propuesta).toBeVisible()
  await expect(propuesta.getByRole('heading', { name: 'Por qué TEC DATA' })).toBeVisible()
  for (const nombre of ['Asesoría empresarial', 'Soluciones inmobiliarias', 'Mercado de capitales']) {
    await expect(propuesta.getByRole('heading', { name: nombre })).toBeVisible()
  }
})

test('la sección About cumple axe WCAG AA', async ({ page }) => {
  await page.goto('/')
  const resultados = await new AxeBuilder({ page }).exclude('header').withTags(['wcag2a', 'wcag2aa']).analyze()
  const graves = resultados.violations.filter((violacion) => ['serious', 'critical'].includes(violacion.impact))
  expect(graves).toEqual([])
})
