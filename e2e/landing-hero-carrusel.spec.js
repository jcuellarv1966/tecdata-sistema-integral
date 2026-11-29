import { test, expect } from '@playwright/test'

test('el hero muestra seis imágenes de fondo y permite pausar el carrusel', async ({ page }) => {
  await page.goto('/')
  const fondo = page.locator('#inicio img[data-hero-bg]')
  await expect(fondo).toHaveCount(6)
  await expect(fondo.first()).toHaveClass(/opacity-100/)

  const pausar = page.getByRole('button', { name: 'Pausar carrusel de imágenes' })
  await expect(pausar).toBeVisible()
  await pausar.click()
  await expect(page.getByRole('button', { name: 'Reanudar carrusel de imágenes' })).toBeVisible()
})

test('los textos del hero mantienen contraste sobre el velo oscuro', async ({ page }) => {
  await page.goto('/')
  const titulo = page.getByRole('heading', { level: 1 })
  await expect(titulo).toBeVisible()
  const color = await titulo.evaluate((elemento) => getComputedStyle(elemento).color)
  expect(color).toBe('rgb(255, 255, 255)')
  await expect(page.getByRole('button', { name: 'Solicitar información' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Ver servicios' })).toBeVisible()
})
