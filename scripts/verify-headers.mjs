// Verificación operativa de cabeceras de seguridad y caché del frontend publicado.
// Lee APP_URL desde .env (por defecto, el dominio canonical del proyecto).
import { readFileSync } from 'node:fs'

const env = {}
for (const line of readFileSync('.env', 'utf8').split('\n')) {
  const i = line.indexOf('=')
  if (i > 0 && !line.startsWith('#')) env[line.slice(0, i)] = line.slice(i + 1)
}
const url = env.APP_URL || 'https://systecdata-62-72-8-25.sslip.io'
const esperadas = {
  'content-security-policy': v => v.includes("default-src 'self'"),
  'strict-transport-security': v => v.includes('max-age='),
  'x-content-type-options': v => v === 'nosniff',
  'x-frame-options': v => v === 'DENY',
  'referrer-policy': v => v.includes('strict-origin'),
  'cache-control': v => v.includes('no-cache'),
}
const res = await fetch(url, { signal: AbortSignal.timeout(20000) })
const h = res.headers
let fallos = 0
console.log(`GET ${url} -> ${res.status}`)
for (const [clave, validar] of Object.entries(esperadas)) {
  const valor = h.get(clave)
  const ok = Boolean(valor && validar(valor))
  if (!ok) fallos++
  console.log(`${ok ? 'OK  ' : 'FAIL'} ${clave}: ${valor || '(ausente)'}`)
}
console.log(`resultado=${fallos === 0 ? 'OK' : 'FALLOS'}`)
if (res.status !== 200 || fallos) process.exitCode = 1
