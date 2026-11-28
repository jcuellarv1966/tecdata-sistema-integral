# Estado de implementación · SysTecData

## Qué se construyó

- Aplicación React 19 + Vite 8.4 + Tailwind CSS 4.3.
- Cliente Supabase con clave publicable (`VITE_SUPABASE_ANON_KEY`).
- Pantallas: web pública, login único, panel de extranet y panel de intranet.
- Cabecera global con botón de inicio de sesión y cierre de sesión.
- Consulta de facturas del titular mediante RLS y descarga de PDF cuando existe URL.
- Gestor documental básico en intranet y consulta de usuarios.
- Migración SQL con 8 tablas, 10 políticas RLS, 3 vistas, 6 índices y datos públicos iniciales.
- Pruebas unitarias (Vitest) y E2E (Playwright).

## Base de datos en el VPS

- Se aplicó `supabase/migrations/0001_core.sql` al contenedor `tecdtasistemaintegral-supabase-obpzrp-db-1`.
- Verificación REST con clave publicable:
  - `/rest/v1/institucion` → 200 con `TEC DATA S.A.C.`
  - `/rest/v1/productos` → 200 con el catálogo inicial.
- Las credenciales reales se guardaron únicamente en `.env` (ignorado por Git).

## Verificaciones locales

- `npm run build`: correcto (Vite 8.4.0).
- `npm test`: 3 pruebas unitarias superadas.
- `npx playwright test --project=chromium`: 2 pruebas E2E superadas.

## Próximos pasos

1. Registrar usuarios reales en Supabase Auth y completar `public.usuarios` con su `rol` en `app_metadata`.
2. Vincular `clientes.id` con el `id` de `auth.users` para que cada cliente vea sus facturas por RLS.
3. Configurar el proveedor Google Workspace en Supabase Auth con el Client ID/Secret del proyecto.
4. Publicar `dist/` en Dokploy con las variables de entorno del `.env.example`.
5. Ejecutar `supabase test db` en CI para validar las políticas RLS en cada despliegue.
6. Ampliar los sprints S4-S9 del documento de sprints para completar los 21 subsistemas.
