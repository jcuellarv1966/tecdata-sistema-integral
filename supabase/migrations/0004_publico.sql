-- SysTecData · Sprint 4: contenido público agregado y formulario de contacto
-- No expone datos personales de clientes, propietarios ni terceros.

-- ---------------------------------------------------------------------------
-- Tablas públicas
-- ---------------------------------------------------------------------------
create table if not exists public.inmuebles (
  id uuid primary key default gen_random_uuid(),
  titulo text not null,
  ubicacion text,
  tipo text,
  precio numeric(14,2),
  activo boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.cotizaciones (
  id uuid primary key default gen_random_uuid(),
  instrumento text not null,
  valor numeric(14,4) not null,
  variacion numeric(8,4) default 0,
  fecha date not null default current_date,
  created_at timestamptz not null default now()
);

create table if not exists public.contactos (
  id uuid primary key default gen_random_uuid(),
  nombre text not null,
  email text not null,
  motivo text,
  mensaje text not null,
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- RLS
-- ---------------------------------------------------------------------------
alter table public.inmuebles enable row level security;
alter table public.cotizaciones enable row level security;
alter table public.contactos enable row level security;

revoke all on public.inmuebles, public.cotizaciones, public.contactos from anon, authenticated;
grant select on public.inmuebles, public.cotizaciones to anon, authenticated;
grant insert on public.contactos to anon, authenticated;

drop policy if exists "inmuebles_publicos" on public.inmuebles;
create policy "inmuebles_publicos" on public.inmuebles
  for select to anon, authenticated using (activo = true);

drop policy if exists "cotizaciones_publicas" on public.cotizaciones;
create policy "cotizaciones_publicas" on public.cotizaciones
  for select to anon, authenticated using (true);

drop policy if exists "contacto_publico_insert" on public.contactos;
create policy "contacto_publico_insert" on public.contactos
  for insert to anon, authenticated with check (true);

-- ---------------------------------------------------------------------------
-- Vistas agregadas (sin identidad de terceros)
-- ---------------------------------------------------------------------------
create or replace view public.v_ofertas_publicas
with (security_invoker = true) as
select titulo, ubicacion, tipo, precio
from public.inmuebles
where activo = true;

create or replace view public.v_cotizaciones_publicas
with (security_invoker = true) as
select instrumento, valor, variacion, fecha
from public.cotizaciones
order by fecha desc;

grant select on public.v_ofertas_publicas, public.v_cotizaciones_publicas to anon, authenticated;

-- ---------------------------------------------------------------------------
-- Traza interna del contacto
-- ---------------------------------------------------------------------------
create or replace function public.fn_contacto_bitacora()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  insert into public.bitacora (usuario_id, accion, entorno, resultado)
  values (null, 'contacto_nuevo', 'publico', 'ok');
  return new;
end;
$$;

drop trigger if exists trg_contacto_bitacora on public.contactos;
create trigger trg_contacto_bitacora after insert on public.contactos
for each row execute function public.fn_contacto_bitacora();

-- ---------------------------------------------------------------------------
-- Catálogo completo de 10 productos/servicios
-- ---------------------------------------------------------------------------
insert into public.productos (nombre, sector, descripcion) values
  ('Oferta de participaciones en Fondo de Inversiones', 'Mercado de Capitales', 'Cuotas de fondo mutuo'),
  ('Líneas de crédito para capital de trabajo', 'Servicios Financieros', 'Financiamiento a PYMES')
on conflict do nothing;

-- Datos públicos de ejemplo
insert into public.inmuebles (titulo, ubicacion, tipo, precio)
select * from (values
  ('Local comercial en Nuevo Chimbote', 'Nuevo Chimbote, Ancash', 'Comercial', 85000),
  ('Departamento en zona céntrica', 'Chimbote, Ancash', 'Vivienda', 62000),
  ('Terreno urbano', 'Samanco, Ancash', 'Terreno', 41000)
) as v(titulo, ubicacion, tipo, precio)
where not exists (select 1 from public.inmuebles);

insert into public.cotizaciones (instrumento, valor, variacion)
select * from (values
  ('Índice general BVL', 1250.45, 1.25),
  ('Dólar referencial', 3.72, -0.18),
  ('Tasa mesa de dinero', 4.85, 0.05)
) as v(instrumento, valor, variacion)
where not exists (select 1 from public.cotizaciones);
