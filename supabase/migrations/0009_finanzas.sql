-- SysTecData · Sprint 7: operaciones financieras internas

-- ---------------------------------------------------------------------------
-- Estructuras nuevas
-- ---------------------------------------------------------------------------
create table if not exists public.centros_costo (
  id uuid primary key default gen_random_uuid(),
  codigo text unique not null,
  nombre text not null,
  activo boolean not null default true
);

alter table public.compras add column if not exists registrado_por uuid references auth.users(id);
alter table public.compras add column if not exists aprobado_por uuid references auth.users(id);
alter table public.compras add column if not exists centro_costo_id uuid references public.centros_costo(id);
alter table public.compras add column if not exists motivo_rechazo text;

create table if not exists public.egresos (
  id uuid primary key default gen_random_uuid(),
  compra_id uuid references public.compras(id) on delete cascade,
  monto numeric(14,2) not null default 0,
  estado text not null default 'registrado',
  created_at timestamptz not null default now()
);

create table if not exists public.caja_movimientos (
  id uuid primary key default gen_random_uuid(),
  tipo text not null,
  monto numeric(14,2) not null default 0,
  concepto text not null,
  centro_costo_id uuid references public.centros_costo(id),
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- RLS interna
-- ---------------------------------------------------------------------------
alter table public.centros_costo enable row level security;
alter table public.egresos enable row level security;
alter table public.caja_movimientos enable row level security;

revoke all on public.centros_costo, public.egresos, public.caja_movimientos from anon, authenticated;
grant select on public.centros_costo, public.egresos, public.caja_movimientos to authenticated;
grant insert on public.caja_movimientos to authenticated;

drop policy if exists "centros_internos" on public.centros_costo;
create policy "centros_internos" on public.centros_costo
  for select to authenticated using (
    (select auth.jwt() -> 'app_metadata' ->> 'rol') in ('admin','empleado')
  );

drop policy if exists "egresos_internos" on public.egresos;
create policy "egresos_internos" on public.egresos
  for select to authenticated using (
    (select auth.jwt() -> 'app_metadata' ->> 'rol') in ('admin','empleado')
  );

drop policy if exists "caja_interna_select" on public.caja_movimientos;
create policy "caja_interna_select" on public.caja_movimientos
  for select to authenticated using (
    (select auth.jwt() -> 'app_metadata' ->> 'rol') in ('admin','empleado')
  );

drop policy if exists "caja_interna_insert" on public.caja_movimientos;
create policy "caja_interna_insert" on public.caja_movimientos
  for insert to authenticated with check (
    (select auth.jwt() -> 'app_metadata' ->> 'rol') in ('admin','empleado')
  );

drop policy if exists "compras_update_interno" on public.compras;
create policy "compras_update_interno" on public.compras
  for update to authenticated using (
    (select auth.jwt() -> 'app_metadata' ->> 'rol') in ('admin','empleado')
  ) with check (
    (select auth.jwt() -> 'app_metadata' ->> 'rol') in ('admin','empleado')
  );

-- ---------------------------------------------------------------------------
-- Reglas de negocio
-- ---------------------------------------------------------------------------
create or replace function public.fn_validar_segregacion()
returns trigger language plpgsql as $$
begin
  if new.estado in ('aprobada','rechazada') and new.registrado_por = (select auth.uid()) then
    raise exception 'El usuario que registró la compra no puede aprobarla';
  end if;
  new.aprobado_por := (select auth.uid());
  return new;
end;
$$;

drop trigger if exists trg_segregacion_compras on public.compras;
create trigger trg_segregacion_compras before update on public.compras
for each row execute function public.fn_validar_segregacion();

create or replace function public.fn_compra_aprobada()
returns trigger language plpgsql security definer set search_path = '' as $$
declare v_centro uuid;
begin
  if new.estado = 'aprobada' and old.estado <> 'aprobada' then
    v_centro := new.centro_costo_id;

    insert into public.egresos (compra_id, monto, estado)
    values (new.id, new.monto, 'registrado');

    insert into public.asientos (operacion_id, cuenta_contable, cargo, abono)
    values (new.id, coalesce((select codigo from public.centros_costo where id = v_centro), 'GASTOS'), new.monto, 0);

    insert into public.caja_movimientos (tipo, monto, concepto, centro_costo_id)
    values ('egreso', new.monto, 'Compra aprobada ' || new.id::text, v_centro);
  end if;
  return new;
end;
$$;

drop trigger if exists trg_compra_aprobada on public.compras;
create trigger trg_compra_aprobada after update on public.compras
for each row execute function public.fn_compra_aprobada();

create or replace function public.fn_validar_asiento()
returns trigger language plpgsql as $$
begin
  if not exists (
    select 1 from public.compras where id = new.operacion_id
    union all select 1 from public.egresos where id = new.operacion_id
    union all select 1 from public.transferencias where id = new.operacion_id
    union all select 1 from public.facturas where id = new.operacion_id
  ) then
    raise exception 'Asiento huérfano: la operación % no existe', new.operacion_id;
  end if;
  return new;
end;
$$;

drop trigger if exists trg_validar_asiento on public.asientos;
create trigger trg_validar_asiento before insert on public.asientos
for each row execute function public.fn_validar_asiento();

-- ---------------------------------------------------------------------------
-- Vistas de gestión
-- ---------------------------------------------------------------------------
create or replace view public.v_aprobaciones_pendientes
with (security_invoker = true) as
select c.id, c.centro_costo, c.monto, c.estado, c.registrado_por
from public.compras c
where c.estado in ('registrada','pendiente');

create or replace view public.v_cierre_contable
with (security_invoker = true) as
select a.id, a.operacion_id, a.cuenta_contable, a.cargo, a.abono, a.created_at
from public.asientos a
order by a.created_at desc;

create or replace view public.v_caja_resumen
with (security_invoker = true) as
select tipo, count(*) as operaciones, sum(monto) as total
from public.caja_movimientos
group by tipo;

grant select on public.v_aprobaciones_pendientes, public.v_cierre_contable, public.v_caja_resumen to authenticated;

-- ---------------------------------------------------------------------------
-- Datos base
-- ---------------------------------------------------------------------------
insert into public.centros_costo (codigo, nombre) values
  ('ADM', 'Administración'), ('OPE', 'Operaciones')
on conflict do nothing;

insert into public.compras (centro_costo, monto, estado, registrado_por, centro_costo_id)
select 'Operaciones', 300, 'registrada',
       'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa'::uuid,
       (select id from public.centros_costo where codigo='OPE')
where not exists (select 1 from public.compras where estado='registrada');
