# Estrategia de entornos

> Actualizado el 29/11/2026 para reflejar el flujo real verificado. El diseño original (Sprint 0) preveía `develop` → staging; esa rama y ese despliegue **no llegaron a implementarse**. La configuración vigente es de una sola rama.

| Entorno | Propósito | Fuente de variables | Base de datos | Estado |
|---|---|---|---|---|
| `local` | Desarrollo y pruebas | `.env` (no versionado) | Supabase VPS (datos de desarrollo) | Activo |
| `production` | Usuarios reales | Variables secretas de Dokploy/GitHub Actions | Proyecto Supabase del VPS | Activo |
| `staging` | Validación antes de producción | Variables del panel Dokploy + `.env.staging.example` | Proyecto Supabase independiente | **No implementado** (plantilla de variables conservada) |

## Reglas vigentes

1. Nunca versionar `.env`; solo `.env.example` y `.env.staging.example`.
2. La clave `SERVICE_ROLE_KEY` solo se usa en migraciones y scripts de servidor.
3. Toda rama de trabajo se prueba en CI antes de fusionarse en `main`.
4. `main` se despliega automáticamente a producción mediante el autoDeploy de Dokploy (`DESPLIEGUE_AUTOMATICO.md`).
5. Las migraciones SQL se validan en `local` contra el proyecto de desarrollo y se aplican al VPS en producción. No existe un pase previo por staging.
6. El workflow de CI admite el trigger `develop` para una futura adopción, pero actualmente **no existe esa rama** en el repositorio. La adopción de staging queda como mejora del siguiente ciclo.

## CI

El workflow `.github/workflows/ci.yml` ejecuta:

- instalación con `npm ci`,
- verificación de formato (`npx prettier --check`, bloqueante),
- pruebas unitarias (`npm test`),
- compilación (`npm run build`), incluida la comprobación de recursos gráficos en `dist/`,
- pruebas pgTAP de RLS: **obligatorias cuando el secreto `DATABASE_URL` está configurado**; se omiten explícitamente (con aviso) cuando no lo está,
- pruebas E2E con Playwright/Chromium,
- publicación del reporte como artifact.

Los secretos `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY` y `DATABASE_URL` se configuran en GitHub → Settings → Secrets and variables → Actions.
