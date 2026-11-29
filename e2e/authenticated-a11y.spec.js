import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import { envValue, makeSession, loginAs, loginAsAdmin, supabaseUrl } from './helpers/auth.js'

for (const path of ['/intranet', '/intranet/usuarios', '/intranet/finanzas', '/intranet/kpis', '/extranet/pagos']) {
  test(`axe WCAG AA en ${path}`, async ({ page }) => {
    await loginAsAdmin(page)
    await page.goto(path)
    await expect(
      page.getByRole('heading', {
        name: /Panel de intranet|Usuarios y roles|Operaciones financieras|Panel de KPIs operativos|Pagos y servicios/
      })
    ).toBeVisible()
    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze()
    const graves = results.violations.filter((v) => ['serious', 'critical'].includes(v.impact))
    expect(graves).toEqual([])
  })
}

test('carga de documento al bucket privado con sesión admin', async ({ page }) => {
  await loginAsAdmin(page)
  await page.goto('/intranet')
  await page.locator('input[type="file"]').setInputFiles({
    name: 'manual-auditoria.txt',
    mimeType: 'text/plain',
    buffer: Buffer.from('Contenido de prueba de auditoría')
  })
  await page.getByRole('button', { name: 'Cargar versión 1' }).click()
  await expect(page.getByText(/Documento cargado y versionado/)).toBeVisible()
})

test('generación de boleta PDF con sesión admin', async ({ page }) => {
  await loginAsAdmin(page)
  await page.goto('/intranet')
  const downloadPromise = page.waitForEvent('download')
  await page.getByRole('button', { name: 'Generar PDF' }).first().click()
  const download = await downloadPromise
  expect(download.suggestedFilename()).toMatch(/^boleta-.*\.pdf$/)
})

test('aprobación de compra genera asiento y egreso', async ({ page, request }) => {
  const session = makeSession()
  await request.post(`${supabaseUrl}/rest/v1/compras`, {
    headers: {
      apikey: envValue('VITE_SUPABASE_ANON_KEY'),
      Authorization: `Bearer ${session.access_token}`,
      'Content-Type': 'application/json',
      Prefer: 'return=minimal'
    },
    data: {
      centro_costo: 'Operaciones',
      monto: 175,
      estado: 'registrada',
      registrado_por: 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa'
    }
  })
  await loginAsAdmin(page)
  await page.goto('/intranet/finanzas')
  await page.getByRole('button', { name: 'Aprobar' }).first().click()
  await expect(page.getByRole('button', { name: 'Confirmar aprobación' })).toBeVisible()
  await page.getByRole('button', { name: 'Confirmar aprobación' }).click()
  await expect(page.getByText(/Compra aprobada: egreso, asiento y movimiento generados/)).toBeVisible()
})

test('payment webhook es idempotente', async ({ request }) => {
  const eventId = `evt_test_${Date.now()}`
  const body = { event_id: eventId, pago_id: '00000000-0000-0000-0000-000000000000', estado: 'pagado' }
  for (let i = 0; i < 2; i++) {
    const res = await request.post(`${supabaseUrl}/functions/v1/payment-webhook`, {
      headers: {
        apikey: envValue('VITE_SUPABASE_ANON_KEY'),
        'Content-Type': 'application/json'
      },
      data: body
    })
    expect(res.status()).toBe(200)
  }
  const count = await request.get(`${supabaseUrl}/rest/v1/webhook_eventos?id=eq.${eventId}&select=id`, {
    headers: {
      apikey: envValue('SUPABASE_SERVICE_ROLE_KEY'),
      Authorization: `Bearer ${envValue('SUPABASE_SERVICE_ROLE_KEY')}`
    }
  })
  expect((await count.json()).length).toBe(1)
})

test('pago desde extranet confirma factura', async ({ page }) => {
  await loginAs(page, 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'cliente')
  await page.goto('/extranet/pagos')
  await expect(page.getByRole('heading', { name: 'Pagos y servicios' })).toBeVisible()
  const botones = page.getByRole('button', { name: 'Pagar' })
  if ((await botones.count()) > 0) {
    await botones.first().click()
    await expect(page.getByRole('button', { name: 'Confirmar pago' })).toBeVisible()
    await page.getByRole('button', { name: 'Confirmar pago' }).click()
    await expect(page.getByText(/Pago confirmado/)).toBeVisible()
  }
})

test('aislamiento de facturas entre dos titulares', async ({ request }) => {
  const clientes = [
    { id: 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', esperado: 450 },
    { id: 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', esperado: 275 }
  ]
  for (const c of clientes) {
    const session = makeSession(c.id, 'cliente')
    const res = await request.get(`${supabaseUrl}/rest/v1/facturas?select=id,monto`, {
      headers: {
        apikey: envValue('VITE_SUPABASE_ANON_KEY'),
        Authorization: `Bearer ${session.access_token}`
      }
    })
    expect(res.status()).toBe(200)
    const data = await res.json()
    expect(data.length).toBe(1)
    expect(Number(data[0].monto)).toBe(c.esperado)
  }
})

for (const viewport of [
  { width: 390, height: 844 },
  { width: 768, height: 1024 }
]) {
  test(`sin desbordamiento y acciones visibles en finanzas a ${viewport.width}px`, async ({ page }) => {
    await page.setViewportSize(viewport)
    await loginAsAdmin(page)
    await page.goto('/intranet/finanzas')
    await expect(page.getByRole('heading', { name: 'Operaciones financieras' })).toBeVisible()
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
    expect(overflow).toBeLessThanOrEqual(1)
    const aprobar = page.getByRole('button', { name: 'Aprobar' }).first()
    if (await aprobar.count()) await expect(aprobar).toBeVisible()
  })
}

test('formulario público de contacto registra la solicitud', async ({ page }) => {
  await page.goto('/')
  await page.getByLabel('Nombre').fill('Auditoría UI')
  await page.getByLabel('Correo electrónico').fill('auditoria@demo.local')
  await page.getByLabel('Mensaje').fill('Verificación del formulario tras la corrección F0.')
  await page.getByRole('button', { name: 'Enviar solicitud' }).click()
  await expect(page.getByText(/Registramos su solicitud/)).toBeVisible()
})

for (const width of [390, 768, 1440]) {
  test(`objetivos táctiles mínimos a ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    await loginAsAdmin(page)
    await page.goto('/intranet/finanzas')
    const pequeños = await page.evaluate(
      () =>
        [...document.querySelectorAll('button')].filter(
          (b) => b.offsetParent !== null && b.getBoundingClientRect().height < 44
        ).length
    )
    expect(pequeños).toBe(0)
  })
}

test('callback acepta sesión enviada en el hash', async ({ page }) => {
  const s = makeSession()
  await page.goto(
    `/auth/callback#access_token=${encodeURIComponent(s.access_token)}&refresh_token=${encodeURIComponent(s.refresh_token)}`
  )
  await expect(page).toHaveURL(/\/intranet/)
})

test('validación visible al guardar un usuario sin nombre', async ({ page }) => {
  await loginAsAdmin(page)
  await page.goto('/intranet/usuarios')
  const nombre = page.locator('tbody input:not([type])').first()
  if (await nombre.count()) {
    await nombre.fill('')
    await page.getByRole('button', { name: 'Guardar' }).first().click()
    await expect(page.getByText('El nombre es obligatorio.')).toBeVisible()
  }
})

test('la confirmación de aprobación puede cancelarse', async ({ page }) => {
  await loginAsAdmin(page)
  await page.goto('/intranet/finanzas')
  const aprobar = page.getByRole('button', { name: 'Aprobar' }).first()
  if (await aprobar.count()) {
    await aprobar.click()
    await expect(page.getByRole('button', { name: 'Confirmar aprobación' })).toBeVisible()
    await page.getByRole('button', { name: 'Cancelar' }).click()
    await expect(page.getByRole('button', { name: 'Confirmar aprobación' })).toHaveCount(0)
  }
})

for (const ruta of ['/extranet', '/extranet/pagos']) {
  test(`axe WCAG AA en estado vacío de ${ruta}`, async ({ page }) => {
    await page.route('**/rest/v1/**', (route) =>
      route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: '[]'
      })
    )
    await loginAsAdmin(page)
    await page.goto(ruta)
    const resultados = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze()
    const graves = resultados.violations.filter((v) => ['serious', 'critical'].includes(v.impact))
    expect(graves).toEqual([])
  })
}

test('navegación por teclado con foco visible en intranet', async ({ page }) => {
  await loginAsAdmin(page)
  await page.goto('/intranet')
  await page.evaluate(() => {
    document.body.setAttribute('tabindex', '-1')
    document.body.focus()
  })
  await page.keyboard.press('Tab')
  const primero = await page.evaluate(() => ({
    etiqueta: document.activeElement?.tagName,
    outline: parseFloat(getComputedStyle(document.activeElement).outlineWidth) || 0
  }))
  // El primer foco es el skip link añadido en S19; después vienen los controles.
  expect(['A', 'BUTTON']).toContain(primero.etiqueta)
  expect(primero.outline).toBeGreaterThanOrEqual(2)

  const vistos = new Set()
  for (let i = 0; i < 12; i++) {
    await page.keyboard.press('Tab')
    vistos.add(
      await page.evaluate(() => {
        const el = document.activeElement
        return `${el?.tagName}:${el?.getAttribute('aria-label') || el?.textContent?.trim().slice(0, 25) || ''}`
      })
    )
  }
  expect(vistos.size).toBeGreaterThan(3)
})
test('las opciones del menú oscurecen al hover y vuelven al salir', async ({ page }) => {
  await loginAsAdmin(page)
  await page.goto('/intranet')
  const opcion = page.getByRole('button', { name: 'Panel' })
  const original = await opcion.evaluate((el) => getComputedStyle(el).backgroundColor)
  await opcion.hover()
  await expect.poll(() => opcion.evaluate((el) => getComputedStyle(el).backgroundColor)).not.toBe(original)
  await page.mouse.move(1200, 700)
  await expect.poll(() => opcion.evaluate((el) => getComputedStyle(el).backgroundColor)).toBe(original)
})
