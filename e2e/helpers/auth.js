import { createHmac } from 'node:crypto'
import { readFileSync } from 'node:fs'

export function envValue(name) {
  const line = readFileSync('.env', 'utf8').split('\n').find(l => l.startsWith(name + '='))
  return line ? line.slice(name.length + 1) : ''
}

const secret = envValue('JWT_SECRET')
export const supabaseUrl = envValue('VITE_SUPABASE_URL')
export const uid = 'f4a8b7b0-33b3-4306-9ed4-e6420fdc05fd'

export function makeSession(userId = uid, rol = 'admin') {
  const now = Math.floor(Date.now() / 1000)
  const b64 = (obj) => Buffer.from(JSON.stringify(obj)).toString('base64url')
  const payload = {
    sub: userId, role: 'authenticated', aud: 'authenticated',
    iss: `${supabaseUrl}/auth/v1`, iat: now, exp: now + 3600,
    aal: 'aal2', email: `${rol}@demo.local`,
    app_metadata: { rol, provider: 'google', providers: ['google'] },
    user_metadata: {},
  }
  const unsigned = `${b64({ alg: 'HS256', typ: 'JWT' })}.${b64(payload)}`
  const signature = createHmac('sha256', secret).update(unsigned).digest('base64url')
  return {
    access_token: `${unsigned}.${signature}`,
    token_type: 'bearer',
    expires_in: 3600,
    expires_at: now + 3600,
    refresh_token: 'test-refresh-token',
    user: {
      id: userId, aud: 'authenticated', role: 'authenticated',
      email: `${rol}@demo.local`, app_metadata: payload.app_metadata, user_metadata: {},
    },
  }
}

export const storageKey = `sb-${new URL(supabaseUrl).hostname.split('.')[0]}-auth-token`

export async function loginAs(page, userId = uid, rol = 'admin') {
  await page.addInitScript(({ key, session }) => {
    localStorage.setItem(key, JSON.stringify(session))
  }, { key: storageKey, session: makeSession(userId, rol) })
}

export async function loginAsAdmin(page) { await loginAs(page) }
