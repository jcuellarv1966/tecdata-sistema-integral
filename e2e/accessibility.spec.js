import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

const graves = (violations) => violations.filter(v => ['serious', 'critical'].includes(v.impact))

test('página pública sin violaciones WCAG graves', async ({ page }) => {
  await page.goto('/')
  const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze()
  expect(graves(results.violations)).toEqual([])
})

test('login sin violaciones WCAG graves', async ({ page }) => {
  await page.goto('/login')
  const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze()
  expect(graves(results.violations)).toEqual([])
})

test('menú móvil tiene etiqueta accesible', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 })
  await page.goto('/')
  await expect(page.getByRole('button', { name: 'Abrir menú de navegación' })).toBeVisible()
})
