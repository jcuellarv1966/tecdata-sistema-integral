-- SysTecData · Sprint 5: usuarios, documentos, personal y bitácora

-- ---------------------------------------------------------------------------
-- Permisos de escritura sobre usuarios (solo rol interno)
-- ---------------------------------------------------------------------------
drop policy if exists "usuarios_update_interno" on public.usuarios;
create policy "usuarios_update_interno" on public.usuarios
  for update to authenticated using (
    (select auth.jwt() -> 'app_metadata' ->> 'rol') in ('admin','empleado')
  ) with check (
    (select auth.jwt() -> 'app_metadata' ->> 'rol') in ('admin','empleado')
  );

drop policy if exists "usuarios_insert_admin" on public.usuarios;
create policy "usuarios_insert_admin" on public.usuarios
  for insert to authenticated with check (
    (select auth.jwt() -> 'app_metadata' ->> 'rol') = 'admin'
  );

-- ---------------------------------------------------------------------------
-- Tabla de personal (datos laborales sensibles)
-- ---------------------------------------------------------------------------
create table if not exists public.personal (
  id uuid primary key default gen_random_uuid(),
  documento text unique,
  nombre text not null,
  contrato text,
  remuneracion numeric(12,2) not null default 0,
  activo boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.personal enable row level security;
revoke all on public.personal from anon, authenticated;
grant select, insert, update on public.personal to authenticated;

drop policy if exists "personal_interno" on public.personal;
create policy "personal_interno" on public.personal
  for select to authenticated using (
    (select auth.jwt() -> 'app_metadata' ->> 'rol') in ('admin','empleado')
  );

drop policy if exists "personal_insert_interno" on public.personal;
create policy "personal_insert_interno" on public.personal
  for insert to authenticated with check (
    (select auth.jwt() -> 'app_metadata' ->> 'rol') in ('admin','empleado')
  );

drop policy if exists "personal_update_interno" on public.personal;
create policy "personal_update_interno" on public.personal
  for update to authenticated using (
    (select auth.jwt() -> 'app_metadata' ->> 'rol') in ('admin','empleado')
  ) with check (
    (select auth.jwt() -> 'app_metadata' ->> 'rol') in ('admin','empleado')
  );

-- ---------------------------------------------------------------------------
-- Bitácora de acciones sensibles
-- ---------------------------------------------------------------------------
drop trigger if exists trg_bitacora_usuarios on public.usuarios;
create trigger trg_bitacora_usuarios after update on public.usuarios
for each row execute function public.fn_registrar_bitacora();

drop trigger if exists trg_bitacora_personal on public.personal;
create trigger trg_bitacora_personal after insert or update on public.personal
for each row execute function public.fn_registrar_bitacora();

-- ---------------------------------------------------------------------------
-- Storage privado para documentos internos
-- ---------------------------------------------------------------------------
insert into storage.buckets (id, name, public)
values ('documentos', 'documentos', false)
on conflict (id) do nothing;

drop policy if exists "documentos_storage_select" on storage.objects;
create policy "documentos_storage_select" on storage.objects
  for select to authenticated using (
    bucket_id = 'documentos' and
    (select auth.jwt() -> 'app_metadata' ->> 'rol') in ('admin','empleado')
  );

drop policy if exists "documentos_storage_insert" on storage.objects;
create policy "documentos_storage_insert" on storage.objects
  for insert to authenticated with check (
    bucket_id = 'documentos' and
    (select auth.jwt() -> 'app_metadata' ->> 'rol') in ('admin','empleado')
  );

drop policy if exists "documentos_storage_update" on storage.objects;
create policy "documentos_storage_update" on storage.objects
  for update to authenticated using (
    bucket_id = 'documentos' and
    (select auth.jwt() -> 'app_metadata' ->> 'rol') in ('admin','empleado')
  ) with check (
    bucket_id = 'documentos' and
    (select auth.jwt() -> 'app_metadata' ->> 'rol') in ('admin','empleado')
  );

-- Dato de ejemplo para validar boletas y trazabilidad
insert into public.personal (documento, nombre, contrato, remuneracion, activo)
select '99999999', 'Personal de ejemplo', 'Contrato indefinido', 2500, true
where not exists (select 1 from public.personal);
