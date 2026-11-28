-- SysTecData · Sprint 8: pagos, transferencias, marketplaces y KPIs

-- ---------------------------------------------------------------------------
-- Tablas
-- ---------------------------------------------------------------------------
create table if not exists public.pagos (
  id uuid primary key default gen_random_uuid(),
  factura_id uuid references public.facturas(id) on delete cascade,
  cliente_id uuid references public.clientes(id) on delete cascade,
  monto numeric(14,2) not null default 0,
  medio text not null default 'tarjeta',
  estado text not null default 'pendiente',
  referencia text,
  created_at timestamptz not null default now()
);

create table if not exists public.webhook_eventos (
  id text primary key,
  tipo text not null,
  payload jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table if not exists public.market_transacciones (
  id uuid primary key default gen_random_uuid(),
  cliente_id uuid references public.clientes(id) on delete cascade,
  tipo text not null,
  descripcion text,
  contraparte text,
  monto numeric(14,2) not null default 0,
  estado text not null default 'pendiente',
  created_at timestamptz not null default now()
);

alter table public.transferencias add column if not exists calificado boolean not null default false;
alter table public.transferencias add column if not exists referencia text;

-- ---------------------------------------------------------------------------
-- RLS
-- ---------------------------------------------------------------------------
alter table public.pagos enable row level security;
alter table public.webhook_eventos enable row level security;
alter table public.market_transacciones enable row level security;

revoke all on public.pagos, public.webhook_eventos, public.market_transacciones from anon, authenticated;
grant select, insert on public.pagos to authenticated;
grant select on public.webhook_eventos to authenticated;
grant select, insert on public.market_transacciones to authenticated;
grant select, update on public.transferencias to authenticated;

drop policy if exists "pagos_propios" on public.pagos;
create policy "pagos_propios" on public.pagos
  for select to authenticated using (cliente_id = (select auth.uid()));

drop policy if exists "pagos_insert_propios" on public.pagos;
create policy "pagos_insert_propios" on public.pagos
  for insert to authenticated with check (cliente_id = (select auth.uid()));

drop policy if exists "webhook_eventos_internos" on public.webhook_eventos;
create policy "webhook_eventos_internos" on public.webhook_eventos
  for select to authenticated using (
    (select auth.jwt() -> 'app_metadata' ->> 'rol') in ('admin','empleado')
  );

drop policy if exists "market_transacciones_propias" on public.market_transacciones;
create policy "market_transacciones_propias" on public.market_transacciones
  for select to authenticated using (cliente_id = (select auth.uid()));

drop policy if exists "market_transacciones_insert" on public.market_transacciones;
create policy "market_transacciones_insert" on public.market_transacciones
  for insert to authenticated with check (cliente_id = (select auth.uid()));

drop policy if exists "transferencias_update_propias" on public.transferencias;
create policy "transferencias_update_propias" on public.transferencias
  for update to authenticated using (cliente_id = (select auth.uid()))
  with check (cliente_id = (select auth.uid()));

-- ---------------------------------------------------------------------------
-- Vistas
-- ---------------------------------------------------------------------------
create or replace view public.v_mis_pagos
with (security_invoker = true) as
select p.id, p.factura_id, p.monto, p.medio, p.estado, p.created_at, f.estado as estado_factura
from public.pagos p
join public.facturas f on f.id = p.factura_id;

create or replace view public.v_mis_transferencias
with (security_invoker = true) as
select id, destinatario, monto, estado, calificado, referencia, created_at
from public.transferencias;

create or replace view public.v_mis_transacciones
with (security_invoker = true) as
select id, tipo, descripcion, contraparte, monto, estado, created_at
from public.market_transacciones;

drop view if exists public.v_kpis_operativos;
create view public.v_kpis_operativos
with (security_invoker = true) as
select
  (select count(*) from public.facturas) as total_facturas,
  (select count(*) from public.facturas where estado = 'pagada') as facturas_pagadas,
  (select count(*) from public.pagos) as total_pagos,
  (select count(*) from public.transferencias) as total_transferencias,
  (select count(*) from public.market_transacciones) as total_transacciones,
  (select count(*) from public.documentos) as total_documentos;

grant select on public.v_mis_pagos, public.v_mis_transferencias,
  public.v_mis_transacciones to authenticated;
grant select on public.v_kpis_operativos to authenticated;

-- ---------------------------------------------------------------------------
-- Datos de ejemplo
-- ---------------------------------------------------------------------------
insert into public.market_transacciones (cliente_id, tipo, descripcion, contraparte, monto, estado)
select 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa'::uuid, 'compraventa',
       'Oferta de producto agropecuario', 'Productor demo', 350, 'registrada'
where not exists (select 1 from public.market_transacciones);
