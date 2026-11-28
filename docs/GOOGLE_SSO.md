# Configuración de SSO con Google Workspace

El frontend ya invoca `signInWithOAuth` con flujo **PKCE** y callback en `/auth/callback`. Falta únicamente la configuración externa del proveedor en Supabase Auth.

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

> Estado actual: el contenedor `auth` del VPS no tiene configurado el proveedor Google (`SIN_GOOGLE`). La app muestra el botón, pero el flujo no se completará hasta tener las credenciales anteriores.
