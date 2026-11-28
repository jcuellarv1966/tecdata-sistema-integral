import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import { createHmac } from 'node:crypto'
import { readFileSync } from 'node:fs'

function envValue(name) {
  const line = readFileSync('.env', 'utf8').split('\n').find(l => l.startsWith(name + '='))
  return line ? line.slice(name.length + 1) : ''
}

const secret = envValue('JWT_SECRET')
const supabaseUrl = envValue('VITE_SUPABASE_URL')
const uid = 'f4a8b7b0-33b3-4306-9ed4-e6420fdc05fd'

function makeSession(userId = uid, rol = 'admin') {
  const now = Math.floor(Date.now() / 1000)
  const b64 = (obj) => Buffer.from(JSON.stringify(obj)).toString('base64url')
  const header = { alg: 'HS256', typ: 'JWT' }
  const payload = {
    sub: userId, role: 'authenticated', aud: 'authenticated',
    iss: `${supabaseUrl}/auth/v1`, iat: now, exp: now + 3600,
    aal: 'aal2', email: `${rol}@demo.local`,
    app_metadata: { rol, provider: 'google', providers: ['google'] },
    user_metadata: {},
  }
  const unsigned = `${b64(header)}.${b64(payload)}`
  const signature = createHmac('sha256', secret).update(unsigned).digest('base64url')
  const access_token = `${unsigned}.${signature}`
  return {
    access_token,
    token_type: 'bearer',
    expires_in: 3600,
    expires_at: now + 3600,
    refresh_token: 'test-refresh-token',
    user: {
      id: userId, aud: 'authenticated', role: 'authenticated',
      email: `${rol}@demo.local`,
      app_metadata: payload.app_metadata, user_metadata: {},
    },
  }
}

const host = new URL(supabaseUrl).hostname
const storageKey = `sb-${host.split('.')[0]}-auth-token`

async function loginAs(page, userId = uid, rol = 'admin') {
  await page.addInitScript(({ key, session }) => {
    localStorage.setItem(key, JSON.stringify(session))
  }, { key: storageKey, session: makeSession(userId, rol) })
}

async function loginAsAdmin(page) { await loginAs(page) }

for (const path of ['/intranet', '/intranet/usuarios', '/intranet/finanzas', '/intranet/kpis', '/extranet/pagos']) {
  test(`axe WCAG AA en ${path}`, async ({ page }) => {
    await loginAsAdmin(page)
    await page.goto(path)
    await expect(page.getByRole('heading', { name: /Panel de intranet|Usuarios y roles|Operaciones financieras|Panel de KPIs operativos|Pagos y servicios/ })).toBeVisible()
    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze()
    const graves = results.violations.filter(v => ['serious', 'critical'].includes(v.impact))
    expect(graves).toEqual([])
  })
}

test('carga de documento al bucket privado con sesión admin', async ({ page }) => {
  await loginAsAdmin(page)
  await page.goto('/intranet')
  await page.locator('input[type="file"]').setInputFiles({
    name: 'manual-auditoria.txt',
    mimeType: 'text/plain',
    buffer: Buffer.from('Contenido de prueba de auditoría'),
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
      Prefer: 'return=minimal',
    },
    data: {
      centro_costo: 'Operaciones', monto: 175, estado: 'registrada',
      registrado_por: 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',
    },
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
        'Content-Type': 'application/json',
      },
      data: body,
    })
    expect(res.status()).toBe(200)
  }
  const count = await request.get(`${supabaseUrl}/rest/v1/webhook_eventos?id=eq.${eventId}&select=id`, {
    headers: {
      apikey: envValue('SUPABASE_SERVICE_ROLE_KEY'),
      Authorization: `Bearer ${envValue('SUPABASE_SERVICE_ROLE_KEY')}`,
    },
  })
  expect((await count.json()).length).toBe(1)
})

test('pago desde extranet confirma factura', async ({ page }) => {
  await loginAs(page, 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'cliente')
  await page.goto('/extranet/pagos')
  await expect(page.getByRole('heading', { name: 'Pagos y servicios' })).toBeVisible()
  const botones = page.getByRole('button', { name: 'Pagar' })
  if (await botones.count() > 0) {
    await botones.first().click()
    await expect(page.getByRole('button', { name: 'Confirmar pago' })).toBeVisible()
    await page.getByRole('button', { name: 'Confirmar pago' }).click()
    await expect(page.getByText(/Pago confirmado/)).toBeVisible()
  }
})

test('aislamiento de facturas entre dos titulares', async ({ request }) => {
  const clientes = [
    { id: 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', esperado: 450 },
    { id: 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', esperado: 275 },
  ]
  for (const c of clientes) {
    const session = makeSession(c.id, 'cliente')
    const res = await request.get(`${supabaseUrl}/rest/v1/facturas?select=id,monto`, {
      headers: {
        apikey: envValue('VITE_SUPABASE_ANON_KEY'),
        Authorization: `Bearer ${session.access_token}`,
      },
    })
    expect(res.status()).toBe(200)
    const data = await res.json()
    expect(data.length).toBe(1)
    expect(Number(data[0].monto)).toBe(c.esperado)
  }
})

for (const viewport of [{ width: 390, height: 844 }, { width: 768, height: 1024 }]) {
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
    const pequeños = await page.evaluate(() =>
      [...document.querySelectorAll('button')]
        .filter(b => b.offsetParent !== null && b.getBoundingClientRect().height < 44).length)
    expect(pequeños).toBe(0)
  })
}

test('callback acepta sesión enviada en el hash', async ({ page }) => {
  const s = makeSession()
  await page.goto(`/auth/callback#access_token=${encodeURIComponent(s.access_token)}&refresh_token=${encodeURIComponent(s.refresh_token)}`)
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
