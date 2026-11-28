# Cierre del Sprint 4 — Web pública

| ID | Tarea | Estado | Evidencia |
|---|---|---|---|
| SP-018 | Página de inicio institucional | Cerrado | Hero con razón social, misión y ubicación |
| SP-019 | Catálogo de 10 productos y servicios | Cerrado | 10 ítems en `PublicHome.jsx` y 8 filas en `productos` |
| SP-020 | Ofertas inmobiliarias y bolsa agregadas | Cerrado | Sección `/#inmuebles` desde `v_ofertas_publicas` |
| SP-021 | Formulario de contacto y notificación | Cerrado | Formulario inserta en `contactos`, trigger a bitácora y Edge Function `notify-contact` (200) |
| SP-022 | Cotizaciones e índices de referencia | Cerrado | Sección `/#mercado` desde `v_cotizaciones_publicas` |
| T-020 | Pantallas de inicio y catálogo | Cerrado | `PublicHome.jsx` con tarjetas y badges |
| T-021 | Consulta de vistas agregadas | Cerrado | `v_ofertas_publicas` y `v_cotizaciones_publicas` con RLS para anon |
| T-022 | Validación y envío del formulario | Cerrado | Validación en cliente, insert y Edge Function desplegada en el VPS |
| T-023 | Pruebas de rutas públicas | Cerrado | `e2e/public.spec.js` + prueba RLS anónima (200 en vistas) |

## Seguridad

- Ninguna vista pública expone identidad de propietarios, clientes ni terceros.
- `anon` solo tiene `select` en vistas agregadas e `insert` en `contactos`.
- El formulario registra la solicitud en bitácora mediante trigger.

## Verificación

- `npm run build` → OK.
- `npm test` → 3 pruebas unitarias.
- Playwright → 13 pruebas E2E en verde.
- REST anónimo: `/rest/v1/v_ofertas_publicas` y `/rest/v1/v_cotizaciones_publicas` → 200.
- Edge Function `notify-contact` → 200.

> Nota: el envío real de correo requiere configurar `RESEND_API_KEY` y `CONTACTO_DESTINO`; sin ellos la función responde `skipped=true` y el registro queda trazado en la base de datos.
