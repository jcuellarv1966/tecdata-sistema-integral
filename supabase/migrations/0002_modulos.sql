-- SysTecData · Sprint 1: módulos de negocio, RLS, vistas y funciones
-- Aplicar después de 0001_core.sql con el rol service_role.

-- ---------------------------------------------------------------------------
-- Tablas faltantes del diccionario de datos
-- ---------------------------------------------------------------------------
create table if not exists public.proveedores (
  id uuid primary key default gen_random_uuid(),
  documento text unique,
  razon_social text not null,
  categoria text,
  created_at timestamptz not null default now()
);

create table if not exists public.socios (
  id uuid primary key default gen_random_uuid(),
  razon_social text not null,
  convenio text,
  royalty numeric(6,2) default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.proyectos (
  id uuid primary key default gen_random_uuid(),
  cliente_id uuid not null references public.clientes(id) on delete cascade,
  tipo text not null,
  estado text not null default 'borrador',
  entregable_url text,
  created_at timestamptz not null default now()
);

create table if not exists public.instrumentos (
  id uuid primary key default gen_random_uuid(),
  tipo text not null,
  emision date not null,
  cupon numeric(6,2),
  vencimiento date,
  created_at timestamptz not null default now()
);

create table if not exists public.suscripciones (
  id uuid primary key default gen_random_uuid(),
  instrumento_id uuid references public.instrumentos(id) on delete cascade,
  cliente_id uuid references public.clientes(id) on delete cascade,
  monto numeric(14,2) not null default 0,
  saldo numeric(14,2) not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.carteras (
  id uuid primary key default gen_random_uuid(),
  cliente_id uuid references public.clientes(id) on delete cascade,
  composicion jsonb default '{}'::jsonb,
  riesgo numeric(6,2),
  rentabilidad numeric(10,4),
  created_at timestamptz not null default now()
);

create table if not exists public.juntas (
  id uuid primary key default gen_random_uuid(),
  fecha date not null,
  meta numeric(14,2) not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.aportes (
  id uuid primary key default gen_random_uuid(),
  junta_id uuid references public.juntas(id) on delete cascade,
  aportante_id uuid references public.clientes(id) on delete cascade,
  monto numeric(14,2) not null default 0,
  saldo numeric(14,2) not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.transferencias (
  id uuid primary key default gen_random_uuid(),
  cliente_id uuid references public.clientes(id) on delete cascade,
  destinatario text not null,
  monto numeric(14,2) not null default 0,
  estado text not null default 'pendiente',
  created_at timestamptz not null default now()
);

create table if not exists public.compras (
  id uuid primary key default gen_random_uuid(),
  proveedor_id uuid references public.proveedores(id) on delete set null,
  centro_costo text not null,
  monto numeric(14,2) not null default 0,
  estado text not null default 'registrada',
  created_at timestamptz not null default now()
);

create table if not exists public.asientos (
  id uuid primary key default gen_random_uuid(),
  operacion_id uuid not null,
  cuenta_contable text not null,
  cargo numeric(14,2) not null default 0,
  abono numeric(14,2) not null default 0,
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- RLS
-- ---------------------------------------------------------------------------
alter table public.proveedores enable row level security;
alter table public.socios enable row level security;
alter table public.proyectos enable row level security;
alter table public.instrumentos enable row level security;
alter table public.suscripciones enable row level security;
alter table public.carteras enable row level security;
alter table public.juntas enable row level security;
alter table public.aportes enable row level security;
alter table public.transferencias enable row level security;
alter table public.compras enable row level security;
alter table public.asientos enable row level security;

revoke all on public.proveedores, public.socios, public.proyectos, public.instrumentos,
  public.suscripciones, public.carteras, public.juntas, public.aportes,
  public.transferencias, public.compras, public.asientos from anon, authenticated;

grant select on public.proveedores, public.socios, public.instrumentos,
  public.juntas to authenticated;
grant select on public.proyectos, public.suscripciones, public.carteras,
  public.aportes, public.transferencias to authenticated;
grant select, insert on public.compras to authenticated;
grant select on public.asientos to authenticated;

-- Helpers de rol
-- rol interno: admin o empleado
drop policy if exists "proveedores_internos" on public.proveedores;
create policy "proveedores_internos" on public.proveedores
  for select to authenticated using (
    (select auth.jwt() -> 'app_metadata' ->> 'rol') in ('admin','empleado')
  );

drop policy if exists "socios_internos_o_socio" on public.socios;
create policy "socios_internos_o_socio" on public.socios
  for select to authenticated using (
    (select auth.jwt() -> 'app_metadata' ->> 'rol') in ('admin','empleado','socio')
  );

drop policy if exists "proyectos_propios" on public.proyectos;
create policy "proyectos_propios" on public.proyectos
  for select to authenticated using (cliente_id = (select auth.uid()));

drop policy if exists "instrumentos_autenticados" on public.instrumentos;
create policy "instrumentos_autenticados" on public.instrumentos
  for select to authenticated using (true);

drop policy if exists "suscripciones_propias" on public.suscripciones;
create policy "suscripciones_propias" on public.suscripciones
  for select to authenticated using (cliente_id = (select auth.uid()));

drop policy if exists "carteras_propias" on public.carteras;
create policy "carteras_propias" on public.carteras
  for select to authenticated using (cliente_id = (select auth.uid()));

drop policy if exists "juntas_autenticadas" on public.juntas;
create policy "juntas_autenticadas" on public.juntas
  for select to authenticated using (true);

drop policy if exists "aportes_propios" on public.aportes;
create policy "aportes_propios" on public.aportes
  for select to authenticated using (aportante_id = (select auth.uid()));

drop policy if exists "transferencias_propias" on public.transferencias;
create policy "transferencias_propias" on public.transferencias
  for select to authenticated using (cliente_id = (select auth.uid()));

drop policy if exists "compras_internas" on public.compras;
create policy "compras_internas" on public.compras
  for select to authenticated using (
    (select auth.jwt() -> 'app_metadata' ->> 'rol') in ('admin','empleado')
  );

drop policy if exists "compras_insert_internas" on public.compras;
create policy "compras_insert_internas" on public.compras
  for insert to authenticated with check (
    (select auth.jwt() -> 'app_metadata' ->> 'rol') in ('admin','empleado')
  );

drop policy if exists "asientos_internos" on public.asientos;
create policy "asientos_internos" on public.asientos
  for select to authenticated using (
    (select auth.jwt() -> 'app_metadata' ->> 'rol') in ('admin','empleado','control')
  );

-- ---------------------------------------------------------------------------
-- Vistas adicionales
-- ---------------------------------------------------------------------------
create or replace view public.v_cierre_contable
with (security_invoker = true) as
select a.id, a.operacion_id, a.cuenta_contable, a.cargo, a.abono, a.created_at
from public.asientos a
order by a.created_at desc;

create or replace view public.v_cartera_cliente
with (security_invoker = true) as
select c.id, c.cliente_id, c.composicion, c.riesgo, c.rentabilidad, cl.nombre
from public.carteras c
join public.clientes cl on cl.id = c.cliente_id;

create or replace view public.v_saldo_aportante
with (security_invoker = true) as
select a.aportante_id, a.junta_id,
       sum(a.monto) as total_aportado,
       sum(a.saldo) as saldo_actual
from public.aportes a
group by a.aportante_id, a.junta_id;

create or replace view public.v_instrumentos_suscritos
with (security_invoker = true) as
select s.id, s.cliente_id, s.monto, s.saldo, i.tipo, i.emision, i.vencimiento
from public.suscripciones s
join public.instrumentos i on i.id = s.instrumento_id;

-- ---------------------------------------------------------------------------
-- Funciones de negocio
-- ---------------------------------------------------------------------------
create or replace function public.fn_calcular_rentabilidad(inicial numeric, final numeric)
returns numeric language sql immutable as $$
  select case when inicial = 0 then 0 else (final - inicial) / inicial end;
$$;

create or replace function public.fn_generar_asiento(
  p_operacion uuid, p_cuenta text, p_cargo numeric default 0, p_abono numeric default 0)
returns uuid language plpgsql security definer set search_path = '' as $$
declare v_id uuid;
begin
  insert into public.asientos (operacion_id, cuenta_contable, cargo, abono)
  values (p_operacion, p_cuenta, p_cargo, p_abono)
  returning id into v_id;
  return v_id;
end;
$$;

create or replace function public.fn_registrar_bitacora()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  insert into public.bitacora (usuario_id, accion, entorno, resultado)
  values (
    nullif(current_setting('request.jwt.claim.sub', true), '')::uuid,
    TG_TABLE_NAME || '_' || TG_OP,
    coalesce(coalesce(nullif(current_setting('request.jwt.claims', true), '')::jsonb, '{}'::jsonb) ->> 'entorno', 'sistema'),
    'ok'
  );
  return new;
end;
$$;

drop trigger if exists trg_bitacora_facturas on public.facturas;
create trigger trg_bitacora_facturas after insert or update on public.facturas
for each row execute function public.fn_registrar_bitacora();

drop trigger if exists trg_bitacora_compras on public.compras;
create trigger trg_bitacora_compras after insert or update on public.compras
for each row execute function public.fn_registrar_bitacora();

drop trigger if exists trg_bitacora_transferencias on public.transferencias;
create trigger trg_bitacora_transferencias after insert or update on public.transferencias
for each row execute function public.fn_registrar_bitacora();

-- ---------------------------------------------------------------------------
-- Índices para columnas usadas por RLS y consultas frecuentes
-- ---------------------------------------------------------------------------
create index if not exists idx_proyectos_cliente on public.proyectos(cliente_id);
create index if not exists idx_suscripciones_cliente on public.suscripciones(cliente_id);
create index if not exists idx_suscripciones_instrumento on public.suscripciones(instrumento_id);
create index if not exists idx_carteras_cliente on public.carteras(cliente_id);
create index if not exists idx_aportes_aportante on public.aportes(aportante_id);
create index if not exists idx_aportes_junta on public.aportes(junta_id);
create index if not exists idx_transferencias_cliente on public.transferencias(cliente_id);
create index if not exists idx_compras_proveedor on public.compras(proveedor_id);
create index if not exists idx_asientos_operacion on public.asientos(operacion_id);
create index if not exists idx_instrumentos_tipo on public.instrumentos(tipo);
