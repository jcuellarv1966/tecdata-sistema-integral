import { test, expect } from '@playwright/test'

test('Projects muestra tres casos públicos agregados', async ({ page }) => {
  await page.goto('/')
  const seccion = page.locator('#proyectos')
  await expect(seccion.getByRole('heading', { name: 'Proyectos' })).toBeVisible()
  await expect(seccion.locator('.card-uniform')).toHaveCount(3)
  for (const nombre of ['Asesoría empresarial', 'Soluciones inmobiliarias', 'Mercado de capitales']) {
    await expect(seccion.getByRole('heading', { name: nombre })).toBeVisible()
  }
})

test('las imágenes de Projects son locales y usan carga diferida', async ({ page }) => {
  await page.goto('/')
  await page.locator('#proyectos').scrollIntoViewIfNeeded()
  await expect
    .poll(() =>
      page
        .locator('#proyectos img')
        .first()
        .evaluate((img) => img.naturalWidth)
    )
    .toBeGreaterThan(0)
  const imagenes = await page
    .locator('#proyectos img')
    .evaluateAll((imgs) =>
      imgs.map((img) => ({ src: img.getAttribute('src'), lazy: img.getAttribute('loading'), ancho: img.naturalWidth }))
    )
  expect(imagenes).toHaveLength(3)
  imagenes.forEach((imagen) => {
    expect(imagen.src.startsWith('/images/')).toBe(true)
    expect(imagen.lazy).toBe('lazy')
    expect(imagen.ancho).toBeGreaterThan(0)
  })
})

test('Projects mantiene las tarjetas uniformes y sin desbordamiento a 390 px', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
  expect(overflow).toBeLessThanOrEqual(1)
  const alturas = await page
    .locator('#proyectos .card-uniform')
    .evaluateAll((els) => els.map((el) => Math.round(el.getBoundingClientRect().height)))
  expect(new Set(alturas).size).toBe(1)
  expect(alturas[0]).toBe(280)
})
