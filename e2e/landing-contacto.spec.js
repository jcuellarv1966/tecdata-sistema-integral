import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

test('valida los campos obligatorios del formulario', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: 'Enviar solicitud' }).click()
  await expect(page.getByText('Complete nombre, correo válido y mensaje.')).toBeVisible()

  await page.getByRole('textbox', { name: 'Nombre' }).fill('Ana Pérez')
  await page.getByRole('textbox', { name: 'Correo electrónico' }).fill('correo-invalido')
  await page.getByRole('textbox', { name: 'Mensaje' }).fill('Consulta')
  await page.getByRole('button', { name: 'Enviar solicitud' }).click()
  await expect(page.getByText('Complete nombre, correo válido y mensaje.')).toBeVisible()
})

test('registra la solicitud y muestra la confirmación honesta', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('textbox', { name: 'Nombre' }).fill('Ana Pérez')
  await page.getByRole('textbox', { name: 'Correo electrónico' }).fill('ana@empresa.com')
  await page.getByRole('textbox', { name: 'Mensaje' }).fill('Consulta de prueba')
  await page.getByRole('button', { name: 'Enviar solicitud' }).click()
  await expect(page.getByText('Registramos su solicitud. Le contactaremos pronto.')).toBeVisible()
})

test('el pie ofrece privacidad, términos, acceso y nota de datos agregados', async ({ page }) => {
  await page.goto('/')
  const footer = page.locator('footer')
  await expect(footer.getByRole('navigation', { name: 'Enlaces legales' })).toBeVisible()
  await expect(footer.getByRole('link', { name: 'Privacidad' })).toBeVisible()
  await expect(footer.getByRole('link', { name: 'Términos' })).toBeVisible()
  await expect(footer.getByRole('button', { name: 'Acceso' })).toBeVisible()
  await expect(footer.getByText('Contenido público y datos agregados. Sin información de terceros.')).toBeVisible()
})

test('la portada con formulario y pie cumple axe WCAG AA', async ({ page }) => {
  await page.goto('/')
  const resultados = await new AxeBuilder({ page }).exclude('header').withTags(['wcag2a', 'wcag2aa']).analyze()
  const graves = resultados.violations.filter((v) => ['serious', 'critical'].includes(v.impact))
  expect(graves).toEqual([])
})
