# Ejecución de residuales de auditoría (Sprints 0-5)

| Residual | Estado | Resultado |
|---|---|---|
| 1. Envío real de correo de contactos | **Pendiente externo** | Edge Function lista y desplegada; requiere `RESEND_API_KEY` y `CONTACTO_DESTINO` |
| 2. MFA con factor real | Cerrado | Se detectó y corrigió un fallo: `auth.mfa_factors` tenía RLS sin política. Nueva política `mfa_factors_select_own` y prueba pgTAP `0006_mfa_rls_test.sql` (3/3 OK) |
| 3. pgTAP en CI | Cerrado | Workflow ejecuta ambas suites si existe el secreto `DATABASE_URL` |
| 4. axe en páginas autenticadas | Cerrado | `e2e/authenticated-a11y.spec.js` con sesión JWT de prueba; se corrigieron `aria-label` faltantes en selects de `Usuarios.jsx` |
| 5. Carga Storage y PDF con sesión real | Cerrado | Pruebas E2E de subida al bucket privado y descarga de boleta PDF |
| 6. Despliegue del frontend | Cerrado | Nginx en el VPS con Traefik + TLS válido en `https://systecdata-62-72-8-25.sslip.io` |
| 7. Alta de usuarios en Auth | Mejora documentada | El formulario requiere UUID existente en `auth.users`; crear primero el usuario en Supabase Auth |

## Hallazgo importante

La política restrictiva de MFA introducía una dependencia de `auth.mfa_factors`, pero esa tabla tenía RLS activo sin políticas. Como consecuencia, la comprobación de factores siempre devolvía 0 y la exigencia de `aal2` nunca se aplicaba. Quedó corregida con la migración `0007_mfa_factors_policy.sql`.

## Verificación final

- `npm run build` → OK
- `npm test` → 3 pruebas
- Playwright → 18 pruebas E2E en verde
- pgTAP → suites `0002` (11 pruebas) y `0006` (3 pruebas) sin fallos
- Frontend desplegado → HTTPS 200, verificación TLS correcta
