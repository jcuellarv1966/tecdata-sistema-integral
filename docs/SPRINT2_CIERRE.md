# Cierre del Sprint 2 — Autenticación y login único

| ID | Tarea | Estado | Evidencia |
|---|---|---|---|
| SP-009 | Login con correo, clave y MFA AAL2 | Cerrado | `Login.jsx`, `MfaPanel.jsx`, `auth.js`; TOTP enroll/challenge/verify |
| SP-010 | SSO con Google Workspace | Parcial | Flujo PKCE implementado en el frontend; falta Client ID/Secret de Google Cloud |
| SP-011 | Enrutamiento por perfil | Cerrado | `roleFromSession()` lee `app_metadata.rol`; admin/empleado → `/intranet`, otros → `/extranet` |
| SP-012 | Recuperación y bloqueo de intentos | Cerrado | `resetPasswordForEmail`; Supabase Auth aplica rate limiting |
| T-011 | Formulario `/auth/login` | Cerrado | Validación, errores y paso MFA |
| T-012 | Configurar proveedor Google y scopes | Parcial | Documentado en `GOOGLE_SSO.md`; credenciales externas pendientes |
| T-013 | JWT y `app_metadata` con rol | Cerrado | El rol se obtiene del JWT, no de la tabla `usuarios` |
| T-014 | Redirect guard por ruta | Cerrado | `RequireAuth.jsx` protege intranet/extranet |
| T-015 | Pruebas E2E de login y MFA | Parcial | 4 pruebas E2E: pública, login, guard y recuperación; MFA/SSO requieren credenciales reales |
| Riesgo PKCE | Callback del lado servidor | Mitigado | `AuthCallback.jsx` intercambia el código via `exchangeCodeForSession` |

## Seguridad adicional

Se aplicó `0003_mfa_rls.sql`: políticas restrictivas que exigen `aal2` solo a usuarios con factores MFA verificados. Las 11 pruebas pgTAP siguen en verde.

## Verificación

- `npm run build` → OK.
- `npm test` → 3 pruebas.
- Playwright → 4 pruebas E2E.
- `supabase test db` (equivalente psql) → 11 pruebas OK, 0 errores.
