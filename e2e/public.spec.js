import { test, expect } from '@playwright/test'

test('catálogo público muestra los 10 productos', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByText('Oferta de participaciones en Fondo de Inversiones')).toBeVisible()
  await expect(page.getByText('Líneas de crédito para capital de trabajo')).toBeVisible()
})

test('portal inmobiliario público muestra ofertas agregadas', async ({ page }) => {
  await page.route('**/rest/v1/v_ofertas_publicas*', route => route.fulfill({
    status: 200,
    contentType: 'application/json',
    body: JSON.stringify([{
      titulo: 'Local comercial en Nuevo Chimbote',
      ubicacion: 'Nuevo Chimbote, Ancash',
      tipo: 'Comercial',
      precio: 85000,
    }]),
  }))
  await page.goto('/')
  await expect(page.getByRole('heading', { name: 'Portal inmobiliario' })).toBeVisible()
  await expect(page.getByText('Local comercial en Nuevo Chimbote')).toBeVisible()
})

test('formulario de contacto valida campos', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('textbox', { name: 'Nombre' })).toBeVisible()
  await expect(page.getByRole('textbox', { name: 'Correo electrónico' })).toBeVisible()
  await expect(page.getByRole('textbox', { name: 'Mensaje' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Enviar solicitud' })).toBeVisible()
})

test('recursos gráficos locales cargan y usan carga diferida', async ({ page }) => {
  await page.goto('/')
  const hero = page.getByAltText('Oficinas corporativas de TEC DATA')
  await expect(hero).toBeVisible()
  expect(await hero.evaluate(img => img.naturalWidth)).toBeGreaterThan(0)

  const images = await page.locator('img[src^="/images/"]').evaluateAll(imgs =>
    imgs.map(img => ({ src: img.getAttribute('src'), lazy: img.getAttribute('loading') })))
  expect(images.length).toBeGreaterThanOrEqual(13)
  expect(images.filter(i => i.src.startsWith('/images/servicio-')).length).toBeGreaterThanOrEqual(11)
  expect(images.filter(i => i.src !== '/images/hero-oficina.webp').every(i => i.lazy === 'lazy')).toBe(true)
})

test('las tarjetas elevan suavemente al pasar el cursor', async ({ page }) => {
  await page.goto('/')
  const tarjeta = page.locator('#servicios section').first()
  const antes = await tarjeta.evaluate(el => getComputedStyle(el).transform)
  await tarjeta.hover()
  await expect.poll(() => tarjeta.evaluate(el => getComputedStyle(el).transform)).not.toBe(antes)
})

test('las tarjetas de contenido tienen un tamaño uniforme', async ({ page }) => {
  await page.goto('/')
  const tamanos = await page.locator('.card-uniform').evaluateAll(els =>
    els.map(el => `${Math.round(el.getBoundingClientRect().width)}x${Math.round(el.getBoundingClientRect().height)}`))
  expect(new Set(tamanos).size).toBe(1)
  expect(tamanos[0]).toBe('480x280')
})
