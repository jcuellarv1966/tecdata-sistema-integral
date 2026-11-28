# Cierre del Sprint 7 — Operaciones financieras internas

| ID | Tarea | Estado | Evidencia |
|---|---|---|---|
| SP-033 | Compras y egresos con aprobación | Cerrado | Pantalla `/intranet/finanzas` con Aprobar/Rechazar y tabla `egresos` |
| SP-034 | Caja y tesorería | Cerrado | Formulario de movimientos, resumen y listado |
| SP-035 | Asientos contables automáticos | Cerrado | Trigger `trg_compra_aprobada` crea egreso, asiento y movimiento |
| SP-036 | Cierre contable en 5 días | Cerrado | Panel de asientos con saldo y meta de cierre |
| SP-037 | Centros de costo | Cerrado | Tabla `centros_costo` con catálogo ADM/OPE y selector en compras |
| T-032 | Pantalla de aprobaciones | Cerrado | Sección `#aprobaciones` en Finanzas |
| T-033 | Segregación de funciones | Cerrado | Trigger `trg_segregacion_compras` impide que quien registra apruebe |
| T-034 | Generación de asientos | Cerrado | Integración compra → asiento con trigger y cuenta por centro de costo |
| T-035 | Conciliación y cierre | Cerrado | Vistas `v_cierre_contable` y `v_caja_resumen` en el panel |

## Seguridad y trazabilidad

- Trigger `trg_validar_asiento` impide asientos huérfanos: exige que `operacion_id` exista en compras, egresos, transferencias o facturas.
- Se corrigió una auditoría previa: existían políticas RLS pero faltaban privilegios de tabla (`GRANT`) para `usuarios` y `compras`. Migración `0010_grants.sql`.
- La aprobación registra `aprobado_por` desde `auth.uid()`.

## Verificación

- `npm run build` → OK.
- `npm test` → 3 pruebas unitarias.
- Playwright → 21 pruebas E2E en verde, incluida `aprobación de compra genera asiento y egreso`.
- Migraciones `0009_finanzas.sql` y `0010_grants.sql` aplicadas al VPS.
- Frontend desplegado en `https://systecdata-62-72-8-25.sslip.io` (200, TLS válido).
