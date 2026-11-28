# SysTecData · TEC DATA S.A.C.

Aplicación web construida con **React + Vite + Tailwind CSS** y backend **Supabase autoalojado en VPS Hostinger**.

> Las credenciales reales están en `.env` (no versionado). Use `.env.example` como plantilla.
> La clave `SERVICE_ROLE_KEY` **nunca** se expone al frontend: solo se usa en scripts de administración de base de datos.

## Estructura

```
src/
  App.jsx                 Enrutamiento simple y sesión
  components/Header.jsx   Cabecera global con Login único
  pages/                  Web pública, Login, Extranet e Intranet
  lib/supabaseClient.js   Cliente Supabase con clave publicable
  lib/format.js           Utilidades de formato y pruebas unitarias
supabase/migrations/0001_core.sql   Esquema, RLS, vistas e índices
e2e/login.spec.js         Prueba E2E de acceso
```

## Puesta en marcha local

```bash
npm install
npm run dev
```

La aplicación queda en `http://localhost:5173`.

## Base de datos

Las migraciones `supabase/migrations/0001_core.sql` y `0002_modulos.sql` contienen:

- 19 tablas en `public` (18 del diccionario más `productos`).
- 21 políticas RLS por titular del dato y por rol interno.
- 7 vistas con `security_invoker`, incluidas `v_cierre_contable`, `v_cartera_cliente` y `v_saldo_aportante`.
- Funciones de rentabilidad, generación de asientos y bitácora.
- 37 índices para columnas usadas por RLS y consultas frecuentes.
- Datos públicos iniciales de institución y catálogo.

Aplicación sugerida (usando la clave de servicio solo en el servidor):

```bash
# Desde el VPS o una máquina autorizada
psql "$DATABASE_URL" -f supabase/migrations/0001_core.sql
```

También puede ejecutarse desde el SQL Editor del proyecto Supabase en Dokploy.

Para validar las políticas RLS:

```bash
psql -U postgres -d postgres -f supabase/tests/0002_rls_test.sql
```

En el VPS, copie el archivo al contenedor y ejecútelo con `docker exec -i <contenedor-db> psql ...`; el resultado esperado es `ok 1` a `ok 11` sin fallos.

## Perfiles de acceso

| Perfil (`app_metadata.rol`) | Destino | Datos visibles |
|---|---|---|
| `admin`, `empleado` | `/intranet` | Usuarios, documentos y operaciones internas |
| `cliente`, `proveedor`, `socio` | `/extranet` | Solo registros propios por RLS |
| Sin sesión | Web pública | Solo catálogo e información agregada |

> Para que un usuario vea sus facturas, el `id` en `auth.users` debe coincidir con `clientes.id`.

## Pruebas

```bash
npm test          # Vitest: unitarias y componentes
npm run test:e2e  # Playwright: flujo de login (requiere navegadores instalados)
npm run build     # Compilación de producción
```

## Despliegue en Dokploy

1. Crear una aplicación de tipo **Static** o **Node** apuntando al repositorio.
2. Configurar las variables de entorno del `.env.example` en el panel de Dokploy.
3. Comando de build: `npm run build`. Directorio de salida: `dist`.
4. El frontend usa `VITE_SUPABASE_URL` y `VITE_SUPABASE_ANON_KEY`.
5. El proxy inverso del VPS debe terminar TLS y enrutar el API de Supabase.

## Seguridad

- Ninguna clave secreta se incluye en el bundle de Vite.
- Las políticas RLS se validan con `supabase test db`.
- Las contraseñas se manejan con Supabase Auth (AAL2/MFA disponible).
- Los respaldos y secretos se gestionan en el VPS, no en el repositorio.
# tecdata-sistema-integral
