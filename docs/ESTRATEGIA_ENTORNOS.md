# Estrategia de entornos (Sprint 0)

| Entorno | Propósito | Fuente de variables | Base de datos |
|---|---|---|---|
| `local` | Desarrollo individual | `.env` (no versionado) | Supabase VPS (datos de desarrollo) |
| `staging` | Validación antes de producción | Variables del panel Dokploy + `.env.staging.example` | Proyecto Supabase independiente |
| `production` | Usuarios reales | Variables secretas de Dokploy/GitHub Actions | Proyecto Supabase del VPS |

## Reglas

1. Nunca versionar `.env`; solo `.env.example` y `.env.staging.example`.
2. La clave `SERVICE_ROLE_KEY` solo se usa en migraciones y scripts de servidor.
3. Toda rama `feature/*` se prueba en CI antes de fusionar en `develop`.
4. `develop` se despliega a `staging`; `main` se despliega a `production`.
5. Las migraciones SQL se aplican primero en staging y luego en producción.

## CI

El workflow `.github/workflows/ci.yml` ejecuta:

- instalación con `npm ci`,
- pruebas unitarias (`npm test`),
- compilación (`npm run build`),
- pruebas E2E con Playwright/Chromium,
- publicación del reporte como artifact.

Los secretos `VITE_SUPABASE_URL` y `VITE_SUPABASE_ANON_KEY` se configuran en GitHub → Settings → Secrets and variables → Actions.
