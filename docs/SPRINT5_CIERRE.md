# Cierre del Sprint 5 — Intranet: usuarios y documentos

| ID | Tarea | Estado | Evidencia |
|---|---|---|---|
| SP-023 | CRUD de usuarios | Cerrado | `Usuarios.jsx`: listado, búsqueda, edición, activación/inactivación y alta por UUID |
| SP-024 | Gestor documental de manuales | Cerrado | Carga a Storage `documentos`, versión 1, vigencia y listado |
| SP-025 | Contratos, remuneraciones y boletas PDF | Cerrado | Tabla `personal` con RLS interna y generación de PDF con jsPDF |
| SP-026 | Bitácora de acciones sensibles | Cerrado | Triggers en `usuarios` y `personal`; panel de consulta en intranet |
| SP-027 | Permisos por rol interno | Cerrado | RLS por `app_metadata.rol` y guard de `/intranet/*` |
| T-024 | Pantalla Usuarios y roles | Cerrado | Ruta `/intranet/usuarios` con formularios |
| T-025 | Storage bucketing y políticas | Cerrado | Bucket privado `documentos` y 3 políticas en `storage.objects` |
| T-026 | Generación de PDF con datos trazables | Cerrado | Boleta por personal con documento, contrato y remuneración |
| T-027 | Registro de bitácora y revisión | Cerrado | Eventos automáticos y panel de consulta de bitácora |

## Seguridad

- El bucket `documentos` es privado; solo roles `admin`/`empleado` pueden leer y escribir.
- La tabla `personal` tiene RLS interna y no es accesible desde la web pública.
- Toda modificación de usuarios y personal queda en bitácora.

## Verificación

- `npm run build` → OK.
- `npm test` → 3 pruebas unitarias.
- Playwright → 14 pruebas E2E en verde.
- Migración `0005_intranet.sql` aplicada al Supabase del VPS.
