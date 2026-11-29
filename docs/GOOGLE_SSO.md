# Configuración de SSO con Google Workspace

El frontend invoca `signInWithOAuth` con flujo **PKCE** y callback en `/auth/callback`. El proveedor de Google en Supabase Auth quedó **configurado y verificado el 28/11/2026**; los pasos siguientes documentan la configuración aplicada y sirven como guía de recreación en otro entorno.

## Pasos pendientes (requieren credenciales de Google Cloud)

1. Crear un proyecto en Google Cloud Platform.
2. Habilitar Google Identity Platform / OAuth 2.0.
3. Configurar la pantalla de consentimiento con el nombre **TEC DATA**.
4. Crear un **OAuth Client ID** de tipo *Web application*.
5. Orígenes autorizados:
   - `https://tecdtasistemaintegral-supabase-a0f7cc-62-72-8-25.sslip.io`
   - `http://localhost:5173` (solo desarrollo)
6. URIs de redirección autorizados:
   - `https://tecdtasistemaintegral-supabase-a0f7cc-62-72-8-25.sslip.io/auth/v1/callback`
   - `http://localhost:5173/auth/callback` (solo desarrollo)
7. Scopes: `openid`, `email`, `profile`.
8. Copiar Client ID y Client Secret al proveedor Google del panel Supabase (o a las variables `GOTRUE_EXTERNAL_GOOGLE_CLIENT_ID` / `GOTRUE_EXTERNAL_GOOGLE_CLIENT_SECRET` del compose).
9. Verificar que `app_metadata.rol` se asigne a los usuarios autorizados para que el enrutamiento funcione.

## Configuración en el VPS (GoTrue)

Además del proveedor Google, GoTrue debe permitir la URL de retorno del frontend. El archivo `/etc/dokploy/compose/tecdtasistemaintegral-supabase-obpzrp/code/.env` debe contener:

```
SITE_URL=https://tecdtasistemaintegral-supabase-a0f7cc-62-72-8-25.sslip.io
ADDITIONAL_REDIRECT_URLS=https://tecdtasistemaintegral-supabase-a0f7cc-62-72-8-25.sslip.io/*,https://systecdata-62-72-8-25.sslip.io/*,http://localhost:3000/*,http://localhost:5173/*
```

Tras cambiarlo: `docker compose up -d --force-recreate --no-deps auth` (reiniciar no basta: el contenedor no relee el `.env`).

> **Síntoma corregido:** si la lista no incluye el dominio del frontend, GoTrue descarta `redirect_to` y devuelve el token al `SITE_URL`, apareciendo `https://…sslip.io/project/default#access_token=…` en vez del panel de intranet/extranet.

## Verificación

```
GET /auth/v1/authorize?provider=google&redirect_to=https%3A%2F%2Fsystecdata-62-72-8-25.sslip.io%2Fauth%2Fcallback
```

Debe responder `302` a `accounts.google.com` con `redirect_to=https://systecdata-62-72-8-25.sslip.io/auth/callback` y `redirect_uri=https://…/auth/v1/callback`.

El frontend acepta ambos formatos de retorno: `?code=...` (PKCE, preferido) y `#access_token=...&refresh_token=...` (implicit-flow heredado), limpiando el hash antes de navegar al panel.

> Estado actual: **configurado y verificado** el 28/11/2026. `GOTRUE_EXTERNAL_GOOGLE_ENABLED=true`, `GOTRUE_URI_ALLOW_LIST` con el dominio del frontend y authorize en `302` con el `redirect_to` correcto.
