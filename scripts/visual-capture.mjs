// Capturas de regresión visual y métricas por ruta/formato.
// Uso: npm run test:visual (levanta Vite si no está corriendo).
import { chromium } from '@playwright/test'
import { createHmac } from 'node:crypto'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { spawn } from 'node:child_process'

const env = {}
for (const line of readFileSync('.env', 'utf8').split('\n')) {
  const i = line.indexOf('=')
  if (i > 0 && !line.startsWith('#')) env[line.slice(0, i)] = line.slice(i + 1)
}
const base = 'http://localhost:5173'
const supabaseUrl = env.VITE_SUPABASE_URL
const storageKey = `sb-${new URL(supabaseUrl).hostname.split('.')[0]}-auth-token`

function makeSession(userId, rol) {
  const now = Math.floor(Date.now() / 1000)
  const b64 = (o) => Buffer.from(JSON.stringify(o)).toString('base64url')
  const payload = {
    sub: userId, role: 'authenticated', aud: 'authenticated', iss: `${supabaseUrl}/auth/v1`,
    iat: now, exp: now + 3600, aal: 'aal2', email: `${rol}@demo.local`,
    app_metadata: { rol, provider: 'google', providers: ['google'] }, user_metadata: {},
  }
  const unsigned = `${b64({ alg: 'HS256', typ: 'JWT' })}.${b64(payload)}`
  const signature = createHmac('sha256', env.JWT_SECRET).update(unsigned).digest('base64url')
  return {
    access_token: `${unsigned}.${signature}`, token_type: 'bearer', expires_in: 3600,
    expires_at: now + 3600, refresh_token: 'test-refresh-token',
    user: { id: userId, aud: 'authenticated', role: 'authenticated', email: `${rol}@demo.local`, app_metadata: payload.app_metadata, user_metadata: {} },
  }
}

const sesiones = {
  admin: makeSession('f4a8b7b0-33b3-4306-9ed4-e6420fdc05fd', 'admin'),
  cliente: makeSession('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'cliente'),
}

const rutas = [
  { path: '/', sesion: null },
  { path: '/login', sesion: null },
  { path: '/intranet', sesion: 'admin' },
  { path: '/intranet/finanzas', sesion: 'admin' },
  { path: '/intranet/kpis', sesion: 'admin' },
  { path: '/extranet', sesion: 'cliente' },
  { path: '/extranet/pagos', sesion: 'cliente' },
]
const anchos = [390, 768, 1440]

let servidor = null
try {
  const res = await fetch(base, { signal: AbortSignal.timeout(1500) })
  if (!res.ok) throw new Error('servidor no listo')
} catch {
  servidor = spawn('npm', ['run', 'dev'], { stdio: 'ignore', detached: true })
  for (let i = 0; i < 30; i++) {
    try {
      const res = await fetch(base, { signal: AbortSignal.timeout(1000) })
      if (res.ok) break
    } catch { /* esperando */ }
    await new Promise(r => setTimeout(r, 500))
  }
}

const out = 'test-results/visual'
mkdirSync(out, { recursive: true })
const browser = await chromium.launch()
const reporte = { fecha: new Date().toISOString(), entradas: [] }
let fallos = 0

for (const ancho of anchos) {
  for (const ruta of rutas) {
    const ctx = await browser.newContext({ viewport: { width: ancho, height: 900 } })
    if (ruta.sesion) {
      await ctx.addInitScript(({ key, session }) => localStorage.setItem(key, JSON.stringify(session)),
        { key: storageKey, session: sesiones[ruta.sesion] })
    }
    const page = await ctx.newPage()
    await page.goto(base + ruta.path, { waitUntil: 'domcontentloaded' })
    await page.waitForTimeout(1500)
    const slug = ruta.path === '/' ? 'inicio' : ruta.path.replaceAll('/', '_').replace(/^_/, '')
    const nombre = `${slug}-${ancho}`
    await page.screenshot({ path: `${out}/${nombre}.png`, fullPage: false })
    const metricas = await page.evaluate(() => ({
      overflow: document.documentElement.scrollWidth - window.innerWidth,
      fuera: [...document.querySelectorAll('*')].filter(el => {
        const r = el.getBoundingClientRect()
        return r.right > window.innerWidth + 2 && r.width > 0
      }).length,
      pequenos: [...document.querySelectorAll('button')]
        .filter(b => b.offsetParent !== null && b.getBoundingClientRect().height < 44).length,
      minFont: Math.min(...[...document.querySelectorAll('p,span,td,th,button,input,label')]
        .map(el => parseFloat(getComputedStyle(el).fontSize)).filter(Boolean)),
      imagenes: [...document.images].filter(i => i.complete && i.naturalWidth > 0).length,
    }))
    const ok = metricas.overflow <= 1 && metricas.fuera === 0 && metricas.pequenos === 0
    if (!ok) fallos++
    reporte.entradas.push({ ruta: ruta.path, ancho, captura: `${nombre}.png`, ok, ...metricas })
    await ctx.close()
  }
}

await browser.close()
writeFileSync(`${out}/report.json`, JSON.stringify(reporte, null, 2))
if (servidor) { try { process.kill(-servidor.pid, 'SIGTERM') } catch { /* ya detenido */ } }
console.log(`capturas=${reporte.entradas.length} fallos=${fallos} reporte=${out}/report.json`)
if (fallos) process.exitCode = 1
