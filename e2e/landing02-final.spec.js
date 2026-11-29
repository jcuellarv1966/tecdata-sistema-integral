import { test, expect } from '@playwright/test'

test('la landing 2.0 conserva todas las secciones del recorrido', async ({ page }) => {
  await page.goto('/')
  for (const id of [
    'inicio',
    'about',
    'propuesta',
    'servicios',
    'proyectos',
    'inmuebles',
    'mercado',
    'testimonios',
    'contacto'
  ]) {
    await expect(page.locator(`#${id}`)).toBeAttached()
  }
  await expect(page.getByRole('heading', { name: 'Hablemos de su proyecto' })).toBeVisible()
})

test('el cierre mantiene la landing sin desbordamiento en tres formatos', async ({ page }) => {
  for (const ancho of [390, 768, 1440]) {
    await page.setViewportSize({ width: ancho, height: 900 })
    await page.goto('/')
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
    expect(overflow).toBeLessThanOrEqual(1)
  }
})
