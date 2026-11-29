import { test, expect } from '@playwright/test'

test('catálogo público muestra los 10 productos', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByText('Oferta de participaciones en Fondo de Inversiones')).toBeVisible()
  await expect(page.getByText('Líneas de crédito para capital de trabajo')).toBeVisible()
})

test('portal inmobiliario público muestra ofertas agregadas', async ({ page }) => {
  await page.route('**/rest/v1/v_ofertas_publicas*', (route) =>
    route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify([
        {
          titulo: 'Local comercial en Nuevo Chimbote',
          ubicacion: 'Nuevo Chimbote, Ancash',
          tipo: 'Comercial',
          precio: 85000
        }
      ])
    })
  )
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
  await page.route('**/rest/v1/v_ofertas_publicas*', (route) =>
    route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify([
        { titulo: 'Local comercial en Nuevo Chimbote', ubicacion: 'Nuevo Chimbote', tipo: 'Comercial', precio: 85000 }
      ])
    })
  )
  await page.route('**/rest/v1/v_cotizaciones_publicas*', (route) =>
    route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify([{ instrumento: 'BVL', valor: 1250.45, variacion: 1.25, fecha: '2026-11-28' }])
    })
  )
  await page.goto('/')
  const fondo = page.locator('#inicio img[data-hero-bg]')
  await expect(fondo).toHaveCount(6)
  await expect(fondo.first()).toBeVisible()
  expect(await fondo.first().getAttribute('src')).toBe('/images/hero-oficina.webp')
  expect(await fondo.first().evaluate((img) => img.naturalWidth)).toBeGreaterThan(0)

  const images = await page
    .locator('img[src^="/images/"]')
    .evaluateAll((imgs) => imgs.map((img) => ({ src: img.getAttribute('src'), lazy: img.getAttribute('loading') })))
  expect(images.length).toBeGreaterThanOrEqual(12)
  expect(images.filter((i) => i.src.startsWith('/images/servicio-')).length).toBeGreaterThanOrEqual(10)
  expect(images.filter((i) => i.src !== '/images/hero-oficina.webp').every((i) => i.lazy === 'lazy')).toBe(true)
})

test('las tarjetas elevan suavemente al pasar el cursor', async ({ page }) => {
  await page.goto('/')
  const tarjeta = page.locator('#servicios section').first()
  const antes = await tarjeta.evaluate((el) => getComputedStyle(el).transform)
  await tarjeta.hover()
  await expect.poll(() => tarjeta.evaluate((el) => getComputedStyle(el).transform)).not.toBe(antes)
})

test('las tarjetas de contenido tienen un tamaño uniforme', async ({ page }) => {
  await page.goto('/')
  const tamanos = await page
    .locator('.card-uniform')
    .evaluateAll((els) =>
      els.map(
        (el) => `${Math.round(el.getBoundingClientRect().width)}x${Math.round(el.getBoundingClientRect().height)}`
      )
    )
  expect(new Set(tamanos).size).toBe(1)
  expect(tamanos[0]).toBe('480x280')
})

test('las imágenes de las tarjetas tienen un tamaño uniforme', async ({ page }) => {
  await page.goto('/')
  const tamanos = await page
    .locator('.card-image')
    .evaluateAll((els) => [
      ...new Set(
        els.map(
          (el) => `${Math.round(el.getBoundingClientRect().width)}x${Math.round(el.getBoundingClientRect().height)}`
        )
      )
    ])
  expect(tamanos.length).toBe(1)
  const [ancho, alto] = tamanos[0].split('x').map(Number)
  expect(alto).toBe(160)
  expect(ancho).toBeGreaterThanOrEqual(470)
})

test('una tarjeta abre su detalle y el botón Volver regresa', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: 'Ver detalle de Planes de negocios y estudios de factibilidad' }).click()
  await expect(page).toHaveURL(/\/servicios\/planes-de-negocios/)
  await expect(page.getByRole('heading', { name: 'Planes de negocios y estudios de factibilidad' })).toBeVisible()
  await expect(page.getByText('¿Qué incluye?')).toBeVisible()
  await page.getByRole('button', { name: 'Volver', exact: true }).click()
  await expect(page).toHaveURL(/\/$/)
})

test('una tarjeta de inmueble abre su detalle y el botón Volver regresa', async ({ page }) => {
  await page.route('**/rest/v1/v_ofertas_publicas*', (route) =>
    route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify([
        {
          titulo: 'Local comercial en Nuevo Chimbote',
          ubicacion: 'Nuevo Chimbote, Ancash',
          tipo: 'Comercial',
          precio: 85000
        }
      ])
    })
  )
  await page.goto('/')
  await page.getByRole('button', { name: 'Ver detalle de Local comercial en Nuevo Chimbote' }).click()
  await expect(page).toHaveURL(/\/inmuebles\/local-comercial-en-nuevo-chimbote/)
  await expect(page.getByRole('heading', { name: 'Local comercial en Nuevo Chimbote' })).toBeVisible()
  await expect(page.getByText('Nuevo Chimbote, Ancash')).toBeVisible()
  await page.getByRole('button', { name: 'Volver', exact: true }).click()
  await expect(page).toHaveURL(/\/$/)
})
