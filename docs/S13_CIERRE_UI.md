# Cierre del Sprint 13 — Superficies públicas y de acceso

| ID | Tarea | Estado | Evidencia |
|---|---|---|---|
| UI-13a | Estados de carga en portada | Cerrado | `Promise.all` + `CardSkeleton`/`TableSkeleton` para inmuebles y cotizaciones |
| UI-13b | Jerarquía y CTAs de portada | Cerrado | CTA secundario «Enviar un mensaje» con scroll al formulario |
| UI-13c | Ilustración en estado vacío de cotizaciones | Cerrado | `TableEmpty` con `image="/images/estado-vacio.webp"` |
| UI-14a | Mostrar/ocultar contraseña | Cerrado | Botón con `Eye`/`EyeOff`, `aria-label` y foco visible |
| UI-14b | QR y secreto TOTP en móvil | Cerrado | QR responsive, instrucciones y botón «Copiar secreto» |
| UI-14c | Errores y recuperación | Cerrado | Sin regresiones; mensajes con `role="alert"` e icono |
| UI-14d | Recorrido por teclado | Cerrado | E2E verifica el orden correo → contraseña |
| UI-18a-1 | Flag `cargando` en Extranet | Cerrado | Skeletons en 5 vistas y tarjetas de indicadores |
| UI-18a-2 | Diferenciar cargando de sin datos | Cerrado | Los empty states aparecen solo tras la carga |
| UI-18b-1 | `loading` en botones de Pagos | Cerrado | Pagar, remesa y marketplace usan `procesando` |
| UI-18b-2 | Confirmación antes de pagar/remesar | Cerrado | Panel de confirmación con «Cancelar» y acción confirmada |

## Hallazgo funcional corregido durante el sprint

El panel del titular mostraba «No fue posible cargar información del titular» de forma permanente:

- `v_facturas_cliente.pdf_url` no existe en la vista → consulta HTTP 400.
- `v_saldo_aportante` no tiene columna `id` → la ordenación genérica fallaba.

Ambas consultas se ajustaron. Tras la corrección, la vista muestra los datos reales (1 factura, S/ 450.00) sin banner de error.

## Verificación

- `npm run build` → OK.
- `npm test` → 5 pruebas unitarias.
- Playwright → **35 pruebas E2E en verde**, incluidas mostrar/ocultar contraseña, orden de tabulación y la confirmación de pago.
- Capturas PC y móvil: `_Documentos_Ciclo_Software/Evidencia_UI/Sprint13/`.

## Siguiente sprint

Sprint 14 — Superficies internas (intranet, usuarios, finanzas y KPIs).
