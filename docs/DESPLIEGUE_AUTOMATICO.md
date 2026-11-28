# Despliegue automatizado en Dokploy · SysTecData

## Arquitectura del despliegue

| Elemento | Valor |
|---|---|
| Proyecto Dokploy | `tecdta-sistema-integral` |
| Aplicación | `SysTecData Frontend` (`MOtDKZzZfMIjOhujECM5b`) |
| Nombre de contenedor | `systecdata-frontend-app-28kmya` |
| Repositorio | `jcuellarv1966/tecdata-sistema-integral`, rama `main` |
| Proveedor GitHub | GitHub App de Dokploy instalada en la cuenta (autoDeploy activo) |
| Build | `Dockerfile` (Node 24 → nginx:alpine), `buildType=dockerfile` |
| Dominio canonical | `https://systecdata-62-72-8-25.sslip.io` (único dominio activo, TLS Let's Encrypt) |

## Flujo automático

1. `git push origin main`.
2. El webhook de la GitHub App de Dokploy recibe el evento `push`.
3. Dokploy clona `main`, ejecuta `docker build` con los `buildArgs` guardados (`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, `VITE_PUBLIC_SUPABASE_URL`).
4. La imagen se publica en el `dokploy-network` y Traefik renueva el enrutamiento TLS.
5. El sitio queda disponible sin intervención manual.

La clave anónima de Supabase es pública por diseño; la clave `service_role` **nunca** entra en el build ni en el frontend.

## Dockerfile

El `Dockerfile` de la raíz compila con Vite y copia `dist/` a `nginx:alpine`, reutilizando `deploy/nginx.conf` (CSP, HSTS, X-Frame-Options, COOP/CORP y `server_tokens off`). `.dockerignore` excluye `.env`, `node_modules`, `dist`, pruebas y documentación para que el contexto de build no contenga secretos locales.

## Clave API de Dokploy

Se creó una clave API dedicada (`dep_auto_systecdata`) con permisos de organización. El valor en claro vive **solo** en `.env` local bajo `DOKPLOY_API_KEY`; el repositorio versiona únicamente el placeholder de `.env.example`.

Para disparar un redeploy manual:

```bash
node scripts/dokploy-deploy.mjs
```

Para revertir, se usa la pestaña de despliegues de la aplicación en Dokploy y se reedita el commit anterior, o se llama a `application.redeploy` con el `applicationId` deseado.

## Verificación

- `docker build` validado en el VPS con los mismos `buildArgs`.
- Dominio canonical responde `200` con TLS válido tras la migración.
- El dominio temporal `systecdata-dokploy-62-72-8-25.sslip.io` se eliminó: responde `404` y ya no aparece en la pestaña *Domains* de Dokploy.
- AutoDeploy: `true`; `triggerType: push`; `sourceType: github`.
