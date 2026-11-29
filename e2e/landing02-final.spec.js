import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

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

test('el cierre mantiene accesibilidad AA y sin desbordamiento en tres formatos', async ({ page }) => {
  for (const ancho of [390, 768, 1440]) {
    await page.setViewportSize({ width: ancho, height: 900 })
    await page.goto('/')
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
    expect(overflow).toBeLessThanOrEqual(1)
  }
  const resultados = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze()
  const graves = resultados.violations.filter((violacion) => ['serious', 'critical'].includes(violacion.impact))
  expect(graves).toEqual([])
})
