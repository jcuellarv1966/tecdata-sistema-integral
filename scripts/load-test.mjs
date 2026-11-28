// Prueba de carga simple: 500 peticiones concurrentes contra Supabase REST.
// Uso: node scripts/load-test.mjs [total] [concurrencia]
import { readFileSync } from 'node:fs'
import { Agent, setGlobalDispatcher } from 'undici'

const env = {}
for (const line of readFileSync('.env', 'utf8').split('\n')) {
  const i = line.indexOf('=')
  if (i > 0 && !line.startsWith('#')) env[line.slice(0, i)] = line.slice(i + 1)
}
const base = (process.env.LOAD_URL || env.VITE_PUBLIC_SUPABASE_URL || env.VITE_SUPABASE_URL).replace(/\/$/, '')
const url = `${base}/rest/v1/institucion?select=id&limit=1`
const total = Number(process.argv[2] || 500)
const concurrency = Number(process.argv[3] || 500)
const sockets = Number(process.env.SOCKETS || 50)
setGlobalDispatcher(new Agent({ pipelining: 0, keepAliveTimeout: 10000, maxSockets: sockets }))

let next = 0
let ok = 0
let errors = 0
const latencies = []

async function worker() {
  while (next < total) {
    const i = next++
    const start = performance.now()
    try {
      const res = await fetch(url, {
        headers: { apikey: env.VITE_SUPABASE_ANON_KEY },
        signal: AbortSignal.timeout(15000),
      })
      if (res.ok) ok++; else errors++
    } catch (e) { errors++; if (errors === 1) console.error('primer_error=', e?.message || String(e), e?.cause?.message || '') }
    latencies.push(performance.now() - start)
  }
}

const t0 = performance.now()
await Promise.all(Array.from({ length: Math.min(concurrency, total) }, worker))
const elapsed = performance.now() - t0
latencies.sort((a, b) => a - b)
const p95 = latencies[Math.floor(latencies.length * 0.95)] || 0
const result = {
  total, concurrency, ok, errors,
  elapsed_ms: Math.round(elapsed),
  p95_ms: Math.round(p95),
  requests_per_second: Math.round(total / (elapsed / 1000)),
}
console.log(JSON.stringify(result, null, 2))
if (errors > total * 0.01) process.exitCode = 1
if (p95 > 10000) process.exitCode = 1
