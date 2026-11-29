import { test, expect } from '@playwright/test'

test('muestra diez servicios en tres áreas', async ({ page }) => {
  await page.goto('/')
  const seccion = page.locator('#servicios')
  await expect(seccion.getByRole('heading', { name: 'Productos y servicios' })).toBeVisible()
  for (const grupo of ['Empresarial', 'Inmobiliario', 'Financiero y capitales']) {
    await expect(seccion.getByRole('heading', { name: grupo })).toBeVisible()
  }
  await expect(seccion.locator('[role="button"][aria-label^="Ver detalle de "]')).toHaveCount(10)
})

test('muestra tres inmuebles y tres cotizaciones agregadas', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('#inmuebles [role="button"][aria-label^="Ver detalle de "]')).toHaveCount(3)
  await expect(page.locator('#mercado tbody tr')).toHaveCount(3)
  await expect(page.getByText('Índice general BVL')).toBeVisible()
  await expect(page.getByText(/85,000\.00/)).toBeVisible()
})

test('muestra estados vacíos cuando no hay datos públicos', async ({ page }) => {
  await page.route('**/rest/v1/v_ofertas_publicas*', (route) =>
    route.fulfill({ status: 200, contentType: 'application/json', body: '[]' })
  )
  await page.route('**/rest/v1/v_cotizaciones_publicas*', (route) =>
    route.fulfill({ status: 200, contentType: 'application/json', body: '[]' })
  )
  await page.goto('/')
  await expect(page.getByText('Sin ofertas publicadas')).toBeVisible()
  await expect(page.getByText('Sin cotizaciones')).toBeVisible()
})

test('conserva tarjetas uniformes y sin desbordamiento a 390 px', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
  expect(overflow).toBeLessThanOrEqual(1)
  const tamanos = await page
    .locator('#servicios .card-uniform')
    .evaluateAll((els) =>
      els.map(
        (el) => `${Math.round(el.getBoundingClientRect().width)}x${Math.round(el.getBoundingClientRect().height)}`
      )
    )
  expect(new Set(tamanos).size).toBe(1)
  expect(tamanos[0].endsWith('x280')).toBe(true)
})
