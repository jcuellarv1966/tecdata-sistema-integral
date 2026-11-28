# Cierre del Sprint 1 — Modelo de datos y seguridad

| ID | Tarea | Estado | Evidencia |
|---|---|---|---|
| SP-005 | Migraciones de 18 tablas y claves | Cerrado | 19 tablas en `public` (18 del diccionario + `productos`) |
| SP-006 | Políticas RLS y revocación de grants | Cerrado | 21 políticas activas; grants revocados a `anon` y `authenticated` |
| SP-007 | Vistas y funciones de negocio | Cerrado | 7 vistas con `security_invoker`; 3 funciones (`rentabilidad`, `asiento`, `bitácora`) |
| SP-008 | Pruebas pgTAP de autorización | Cerrado | 11 pruebas `ok`, 0 fallos |
| T-006 | Migraciones SQL versionadas | Cerrado | `0001_core.sql` y `0002_modulos.sql` |
| T-007 | Índices para columnas de RLS | Cerrado | 37 índices en `public` |
| T-008 | Políticas por tabla expuesta | Cerrado | Políticas por titular (`auth.uid()`) y por rol (`app_metadata`) |
| T-009 | Vistas con `security_invoker` | Cerrado | `v_cierre_contable`, `v_cartera_cliente`, `v_saldo_aportante`, `v_instrumentos_suscritos` |
| T-010 | Pruebas pgTAP por rol | Cerrado | `supabase/tests/0002_rls_test.sql` |

## Comando de verificación

```bash
docker exec -i tecdtasistemaintegral-supabase-obpzrp-db-1 \
  psql -U postgres -d postgres -f /tmp/0002_rls_test.sql
```

## Nota

El riesgo «RLS incompleta» queda mitigado con la suite de pruebas de autorización. La revisión formal de Control Interno se mantiene como actividad de gobierno, no como tarea abierta del sprint.
