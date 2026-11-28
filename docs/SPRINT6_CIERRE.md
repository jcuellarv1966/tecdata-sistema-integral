# Cierre del Sprint 6 — Extranet: autoservicio del titular

| ID | Tarea | Estado | Evidencia |
|---|---|---|---|
| SP-028 | Mis documentos: presupuestos y cuentas | Cerrado | Sección `#cuentas` desde `v_cuentas_cliente` |
| SP-029 | Facturas y descarga PDF | Cerrado | `v_facturas_cliente`, filtro y descarga / generación PDF con jsPDF |
| SP-030 | Portafolio y resultados | Cerrado | Sección `#portafolio` con riesgo, rentabilidad y barra gráfica |
| SP-031 | Juntas, aportes y saldos | Cerrado | Sección `#juntas` desde `v_saldo_aportante` |
| SP-032 | Suscripciones e instrumentos | Cerrado | Sección `#suscripciones` desde `v_instrumentos_suscritos` |
| T-028 | Pantallas Mis documentos y Facturas | Cerrado | Extranet con seis secciones y menú actualizado |
| T-029 | Vistas por cliente y RLS | Cerrado | El frontend consume vistas con `security_invoker`; RLS por `auth.uid()` |
| T-030 | Panel de portafolio | Cerrado | Indicadores y representación visual de rentabilidad |
| T-031 | Pruebas por titular | Cerrado | E2E con dos clientes reales: cada uno ve solo su factura |

## Seguridad

- Ninguna consulta usa service_role desde el navegador.
- Las vistas respetan RLS: cada titular ve únicamente sus cuentas, facturas, carteras, aportes y suscripciones.
- La prueba E2E `aislamiento de facturas entre dos titulares` verifica el aislamiento con tokens JWT firmados.

## Verificación

- `npm run build` → OK.
- `npm test` → 3 pruebas unitarias.
- Playwright → 19 pruebas E2E en verde.
- Migración `0008_extranet.sql` aplicada al Supabase del VPS.
- Frontend desplegado y actualizado en `https://systecdata-62-72-8-25.sslip.io` (200, TLS válido).
