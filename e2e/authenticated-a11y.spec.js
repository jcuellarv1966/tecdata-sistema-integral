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

function makeSession() {
  const now = Math.floor(Date.now() / 1000)
  const b64 = (obj) => Buffer.from(JSON.stringify(obj)).toString('base64url')
  const header = { alg: 'HS256', typ: 'JWT' }
  const payload = {
    sub: uid, role: 'authenticated', aud: 'authenticated',
    iss: `${supabaseUrl}/auth/v1`, iat: now, exp: now + 3600,
    aal: 'aal2', email: 'jcuellarv1966@gmail.com',
    app_metadata: { rol: 'admin', provider: 'google', providers: ['google'] },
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
      id: uid, aud: 'authenticated', role: 'authenticated',
      email: 'jcuellarv1966@gmail.com',
      app_metadata: payload.app_metadata, user_metadata: {},
    },
  }
}

const host = new URL(supabaseUrl).hostname
const storageKey = `sb-${host.split('.')[0]}-auth-token`

async function loginAsAdmin(page) {
  await page.addInitScript(({ key, session }) => {
    localStorage.setItem(key, JSON.stringify(session))
  }, { key: storageKey, session: makeSession() })
}

for (const path of ['/intranet', '/intranet/usuarios']) {
  test(`axe WCAG AA en ${path}`, async ({ page }) => {
    await loginAsAdmin(page)
    await page.goto(path)
    await expect(page.getByRole('heading', { name: /Panel de intranet|Usuarios y roles/ })).toBeVisible()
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
  await expect(page.getByText('Documento cargado y versionado.')).toBeVisible()
})

test('generación de boleta PDF con sesión admin', async ({ page }) => {
  await loginAsAdmin(page)
  await page.goto('/intranet')
  const downloadPromise = page.waitForEvent('download')
  await page.getByRole('button', { name: 'Generar PDF' }).first().click()
  const download = await downloadPromise
  expect(download.suggestedFilename()).toMatch(/^boleta-.*\.pdf$/)
})
