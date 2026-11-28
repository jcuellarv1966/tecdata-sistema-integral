-- SysTecData · esquema central
-- Aplicar con el rol service_role en el Supabase autoalojado del VPS.

create extension if not exists "pgcrypto";

-- ---------------------------------------------------------------------------
-- Tablas
-- ---------------------------------------------------------------------------
create table if not exists public.institucion (
  id uuid primary key default gen_random_uuid(),
  razon_social text not null default 'TEC DATA S.A.C.',
  sede text,
  parametros jsonb default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table if not exists public.usuarios (
  id uuid primary key references auth.users(id) on delete cascade,
  nombre text,
  rol text not null default 'cliente',
  activo boolean not null default true,
  mfa boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.clientes (
  id uuid primary key references auth.users(id) on delete cascade,
  documento text unique,
  nombre text not null,
  perfil_riesgo text default 'moderado',
  activo boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.productos (
  id uuid primary key default gen_random_uuid(),
  nombre text not null,
  sector text not null,
  descripcion text,
  activo boolean not null default true
);

create table if not exists public.cuentas (
  id uuid primary key default gen_random_uuid(),
  cliente_id uuid not null references public.clientes(id) on delete cascade,
  concepto text not null,
  estado text not null default 'abierta',
  monto numeric(14,2) not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.facturas (
  id uuid primary key default gen_random_uuid(),
  cliente_id uuid not null references public.clientes(id) on delete cascade,
  cuenta_id uuid references public.cuentas(id) on delete set null,
  estado text not null default 'emitida',
  monto numeric(14,2) not null default 0,
  pdf_url text,
  emitida_at timestamptz not null default now()
);

create table if not exists public.documentos (
  id uuid primary key default gen_random_uuid(),
  tipo text not null,
  version integer not null default 1,
  vigente boolean not null default true,
  url text,
  responsable_id uuid references public.usuarios(id) on delete set null,
  created_at timestamptz not null default now()
);

create table if not exists public.bitacora (
  id bigint generated always as identity primary key,
  usuario_id uuid references public.usuarios(id) on delete set null,
  accion text not null,
  entorno text not null,
  resultado text not null default 'ok',
  fecha timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- RLS: habilitar y revocar grants por defecto
-- ---------------------------------------------------------------------------
alter table public.institucion enable row level security;
alter table public.usuarios enable row level security;
alter table public.clientes enable row level security;
alter table public.productos enable row level security;
alter table public.cuentas enable row level security;
alter table public.facturas enable row level security;
alter table public.documentos enable row level security;
alter table public.bitacora enable row level security;

revoke all on public.institucion, public.productos from anon, authenticated;
revoke all on public.usuarios, public.clientes, public.cuentas, public.facturas,
            public.documentos, public.bitacora from anon, authenticated;

grant select on public.institucion, public.productos to anon, authenticated;
grant select on public.usuarios to authenticated;
grant select on public.clientes, public.cuentas, public.facturas to authenticated;
grant select, insert, update on public.documentos to authenticated;
grant select on public.bitacora to authenticated;

-- Políticas
drop policy if exists "institucion_publica" on public.institucion;
create policy "institucion_publica" on public.institucion
  for select to anon, authenticated using (true);

drop policy if exists "productos_publicos" on public.productos;
create policy "productos_publicos" on public.productos
  for select to anon, authenticated using (activo = true);

drop policy if exists "perfil_propio_o_admin" on public.usuarios;
create policy "perfil_propio_o_admin" on public.usuarios
  for select to authenticated using (
    id = (select auth.uid()) or
    (select auth.jwt() -> 'app_metadata' ->> 'rol') in ('admin','empleado')
  );

drop policy if exists "cliente_propio" on public.clientes;
create policy "cliente_propio" on public.clientes
  for select to authenticated using (id = (select auth.uid()));

drop policy if exists "cuentas_propias" on public.cuentas;
create policy "cuentas_propias" on public.cuentas
  for select to authenticated using (cliente_id = (select auth.uid()));

drop policy if exists "facturas_propias" on public.facturas;
create policy "facturas_propias" on public.facturas
  for select to authenticated using (cliente_id = (select auth.uid()));

drop policy if exists "documentos_internos" on public.documentos;
create policy "documentos_internos" on public.documentos
  for select to authenticated using (
    (select auth.jwt() -> 'app_metadata' ->> 'rol') in ('admin','empleado')
  );

drop policy if exists "documentos_insert_internos" on public.documentos;
create policy "documentos_insert_internos" on public.documentos
  for insert to authenticated with check (
    (select auth.jwt() -> 'app_metadata' ->> 'rol') in ('admin','empleado')
  );

drop policy if exists "bitacora_control" on public.bitacora;
create policy "bitacora_control" on public.bitacora
  for select to authenticated using (
    (select auth.jwt() -> 'app_metadata' ->> 'rol') in ('admin','control')
  );

-- ---------------------------------------------------------------------------
-- Vistas (security_invoker para no eludir RLS)
-- ---------------------------------------------------------------------------
create or replace view public.v_facturas_cliente
with (security_invoker = true) as
select f.id, f.estado, f.monto, f.emitida_at, c.nombre as cliente
from public.facturas f
join public.clientes c on c.id = f.cliente_id;

create or replace view public.v_documentos_vigentes
with (security_invoker = true) as
select id, tipo, version, vigente, url, created_at
from public.documentos
where vigente = true;

create or replace view public.v_kpis_operativos
with (security_invoker = true) as
select
  (select count(*) from public.facturas) as total_facturas,
  (select count(*) from public.facturas where estado = 'pagada') as facturas_pagadas,
  (select count(*) from public.documentos) as total_documentos;

-- ---------------------------------------------------------------------------
-- Índices
-- ---------------------------------------------------------------------------
create index if not exists idx_clientes_documento on public.clientes(documento);
create index if not exists idx_cuentas_cliente on public.cuentas(cliente_id);
create index if not exists idx_facturas_cliente on public.facturas(cliente_id);
create index if not exists idx_facturas_estado on public.facturas(estado);
create index if not exists idx_documentos_tipo on public.documentos(tipo);
create index if not exists idx_bitacora_fecha on public.bitacora(fecha);

-- ---------------------------------------------------------------------------
-- Datos iniciales públicos
-- ---------------------------------------------------------------------------
insert into public.institucion (razon_social, sede)
select 'TEC DATA S.A.C.', 'Urb. Cáceres Aramayo Mza. D prima Lote 50, Nuevo Chimbote, Ancash, Perú'
where not exists (select 1 from public.institucion);

insert into public.productos (nombre, sector, descripcion) values
  ('Asesoría empresarial', 'Asesoría Empresarial', 'Planes de negocios y estudios de factibilidad'),
  ('Corretaje de inmuebles', 'Mercado Inmobiliario', 'Ofertas y demandas de inmuebles'),
  ('Asesoría en inversiones', 'Asesoría Financiera', 'Análisis fundamental y técnico'),
  ('Gestión de cartera', 'Mercado de Capitales', 'Carteras óptimas personalizadas'),
  ('Pagarés y letras', 'Mercado de Dinero', 'Instrumentos de captación'),
  ('Transferencias', 'Servicios Financieros', 'Remesas a terceros')
on conflict do nothing;
