// Disparar un redeploy de la aplicación SysTecData en Dokploy.
// Uso: node scripts/dokploy-deploy.mjs [applicationId]
// Lee DOKPLOY_API_KEY y DOKPLOY_URL desde .env (nunca versionado).
import { readFileSync } from 'node:fs'

const env = {}
for (const line of readFileSync('.env', 'utf8').split('\n')) {
  const i = line.indexOf('=')
  if (i > 0 && !line.startsWith('#')) env[line.slice(0, i)] = line.slice(i + 1)
}
const base = (env.DOKPLOY_URL || 'http://62.72.8.25:3000').replace(/\/$/, '')
const appId = process.argv[2] || 'MOtDKZzZfMIjOhujECM5b'
const res = await fetch(`${base}/api/application.redeploy`, {
  method: 'POST',
  headers: {
    'content-type': 'application/json',
    'x-api-key': env.DOKPLOY_API_KEY || '',
  },
  body: JSON.stringify({
    applicationId: appId,
    title: 'Redeploy solicitado por script',
    description: 'Disparo manual desde scripts/dokploy-deploy.mjs',
  }),
})
const text = await res.text()
console.log(`redeploy status=${res.status} ${text.slice(0, 200)}`)
if (!res.ok) process.exitCode = 1
