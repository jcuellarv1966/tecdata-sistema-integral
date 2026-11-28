# Cierre del Sprint 8 — Pagos, marketplaces y reportes

| ID | Tarea | Estado | Evidencia |
|---|---|---|---|
| SP-038 | Portal de pago con webhook verificado | Cerrado | `/extranet/pagos`, Edge Function `payment-webhook`, firma HMAC opcional e idempotencia |
| SP-039 | Transferencias con calificación | Cerrado | Formulario validado contra `clientes.perfil_riesgo` y `activo` |
| SP-040 | Transacciones de marketplaces | Cerrado | Registro de ofertas/propuestas en `market_transacciones` |
| SP-041 | Reportes y panel de KPIs | Cerrado | `/intranet/kpis` con tarjetas y barras desde `v_kpis_operativos` |
| SP-042 | Notificaciones por correo | Parcial | `notify-contact` y webhook de pago con traza en bitácora; correo real requiere credenciales |
| T-036 | Integración de pasarela y firma | Cerrado | HMAC SHA-256 sobre el body cuando `WEBHOOK_SECRET` está configurado |
| T-037 | Pantalla de pago y comprobante | Cerrado | Pago, actualización de factura y comprobante PDF |
| T-038 | Vistas de KPIs y gráficos | Cerrado | Vista SQL ampliada y panel con barras de progreso |
| T-039 | Pruebas de webhook y notificación | Cerrado | E2E de idempotencia y pago desde extranet |

## Idempotencia

La tabla `webhook_eventos` usa `event_id` como clave primaria. El mismo evento solo se procesa una vez; la segunda llamada responde `skipped: true`.

## Seguridad

- Las vistas de pagos, transferencias y marketplaces usan `security_invoker` y RLS por titular.
- El webhook usa `service_role` solo dentro de la Edge Function; el navegador nunca recibe esa clave.
- `WEBHOOK_SECRET` es opcional en el entorno actual; en producción debe configurarse y firmarse server-side.

## Verificación

- `npm run build` → OK.
- `npm test` → 3 pruebas unitarias.
- Playwright → 25 pruebas E2E en verde.
- Migración `0011_pagos.sql` aplicada al Supabase del VPS.
- Edge Function `payment-webhook` desplegada y probada (200 + idempotencia).
- Frontend desplegado en `https://systecdata-62-72-8-25.sslip.io` (200, TLS válido).
