import { test, expect } from '@playwright/test'

test('el header queda por encima de cualquier elemento', async ({ page }) => {
  await page.goto('/')
  const dentroDelHeader = () => page.evaluate(() => Boolean(document.elementFromPoint(700, 30)?.closest('header')))
  expect(await dentroDelHeader()).toBe(true)
  await page.evaluate(() => window.scrollTo(0, 800))
  await page.waitForTimeout(200)
  expect(await dentroDelHeader()).toBe(true)
})

test('el logotipo devuelve al inicio de la página', async ({ page }) => {
  await page.goto('/')
  await page.evaluate(() => window.scrollTo(0, 900))
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(100)
  await page.getByRole('button', { name: 'TEC DATA, ir al inicio' }).click()
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeLessThanOrEqual(1)
})

test('el header pasa a blanco al hacer scroll y vuelve transparente al inicio', async ({ page }) => {
  await page.goto('/')
  const cabecera = page.locator('header')
  const fondo = () => cabecera.evaluate((elemento) => getComputedStyle(elemento).backgroundColor)

  await expect.poll(fondo).toBe('rgba(0, 0, 0, 0)')

  await page.evaluate(() => window.scrollTo(0, 800))
  await expect.poll(fondo).toBe('rgb(255, 255, 255)')
  const enlace = page.getByRole('link', { name: 'Servicios' })
  const colorEnlace = await enlace.evaluate((elemento) => getComputedStyle(elemento).color)
  expect(colorEnlace).not.toBe('rgb(255, 255, 255)')
  await expect(page.getByRole('button', { name: 'Iniciar sesión' })).toBeVisible()

  await page.evaluate(() => window.scrollTo(0, 0))
  await expect.poll(fondo).toBe('rgba(0, 0, 0, 0)')
})
