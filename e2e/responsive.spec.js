import { test, expect } from '@playwright/test'
import { loginAsAdmin } from './helpers/auth.js'

const viewports = [
  { width: 360, height: 800 },
  { width: 768, height: 1024 },
  { width: 1024, height: 900 }
]

for (const viewport of viewports) {
  test(`sin desbordamiento horizontal a ${viewport.width}px`, async ({ page }) => {
    await page.setViewportSize(viewport)
    await page.goto('/')
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1)
    expect(overflow).toBe(false)
  })
}

const rutas = [
  '/',
  '/login',
  '/intranet',
  '/intranet/usuarios',
  '/intranet/finanzas',
  '/intranet/kpis',
  '/extranet',
  '/extranet/pagos'
]

const anchos = [390, 768, 1440]

for (const ancho of anchos) {
  for (const ruta of rutas) {
    test(`responsive ${ruta} a ${ancho}px`, async ({ page }) => {
      await page.setViewportSize({ width: ancho, height: 900 })
      await loginAsAdmin(page)
      await page.goto(ruta)
      await expect(page.getByRole('heading').first()).toBeVisible()
      const metricas = await page.evaluate(() => ({
        overflow: document.documentElement.scrollWidth - window.innerWidth,
        fuera: [...document.querySelectorAll('*')].filter((el) => {
          const r = el.getBoundingClientRect()
          return r.right > window.innerWidth + 2 && r.width > 0
        }).length,
        pequenos: [...document.querySelectorAll('button')].filter(
          (b) => b.offsetParent !== null && b.getBoundingClientRect().height < 44
        ).length
      }))
      expect(metricas.overflow).toBeLessThanOrEqual(1)
      expect(metricas.fuera).toBe(0)
      expect(metricas.pequenos).toBe(0)
    })
  }
}

test('las acciones de aprobación siguen visibles en móvil', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await loginAsAdmin(page)
  await page.goto('/intranet/finanzas')
  const aprobar = page.getByRole('button', { name: 'Aprobar' }).first()
  if (await aprobar.count()) await expect(aprobar).toBeVisible()
})

test('el menú móvil muestra las opciones completas', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await loginAsAdmin(page)
  await page.goto('/intranet')
  await page.getByRole('button', { name: 'Abrir menú de navegación' }).click()
  const anchoMenu = await page.locator('#menu-principal').evaluate((el) => Math.round(el.getBoundingClientRect().width))
  expect(anchoMenu).toBeGreaterThanOrEqual(190)
  expect(anchoMenu).toBeLessThanOrEqual(200)
  const cajas = await page.locator('#menu-principal button').evaluateAll((els) =>
    els.map((el) => ({
      derecha: Math.round(el.getBoundingClientRect().right),
      ancho: Math.round(el.getBoundingClientRect().width)
    }))
  )
  expect(cajas.length).toBeGreaterThan(5)
  expect(cajas.every((c) => c.derecha <= 390 && c.ancho > 140)).toBe(true)
})

test('el menú completo está visible en tablet y PC', async ({ page }) => {
  for (const ancho of [768, 1024, 1440]) {
    await page.setViewportSize({ width: ancho, height: 900 })
    await page.goto('/')
    await expect(page.getByRole('button', { name: 'Nosotros' })).toBeVisible()
    await expect(page.getByRole('button', { name: 'Contacto', exact: true })).toBeVisible()
    await expect(page.getByRole('button', { name: 'Abrir menú de navegación' })).toBeHidden()
  }
})

test('cada opción del menú del encabezado muestra un icono', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await loginAsAdmin(page)
  await page.goto('/intranet')
  const iconos = await page
    .locator('#menu-principal button')
    .evaluateAll((els) => els.map((el) => el.querySelectorAll('svg').length))
  expect(iconos.length).toBeGreaterThan(5)
  expect(iconos.every((n) => n === 1)).toBe(true)
})
