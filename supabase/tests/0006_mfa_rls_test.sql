-- Verificación de la política restrictiva de MFA (Sprint 2)
begin;
create extension if not exists pgtap;
select plan(3);

insert into auth.users (id, email) values
  ('55555555-5555-5555-5555-555555555555', 'mfauser@test.local')
on conflict do nothing;

insert into public.clientes (id, nombre) values
  ('55555555-5555-5555-5555-555555555555', 'Usuario MFA')
on conflict do nothing;

insert into public.facturas (cliente_id, monto) values
  ('55555555-5555-5555-5555-555555555555', 100);

insert into auth.mfa_factors (id, user_id, factor_type, status, created_at, updated_at)
values (gen_random_uuid(), '55555555-5555-5555-5555-555555555555', 'totp', 'verified', now(), now());

set local role authenticated;
set local request.jwt.claim.sub = '55555555-5555-5555-5555-555555555555';
set local request.jwt.claims = '{"sub":"55555555-5555-5555-5555-555555555555","role":"authenticated","aal":"aal1","app_metadata":{"rol":"cliente"}}';

select is_empty($$select * from public.facturas$$,
  'usuario con MFA enrolado no ve datos con aal1');

set local request.jwt.claims = '{"sub":"55555555-5555-5555-5555-555555555555","role":"authenticated","aal":"aal2","app_metadata":{"rol":"cliente"}}';

select results_eq(
  $$select count(*)::int from public.facturas$$,
  $$select 1::int$$,
  'usuario con aal2 ve su factura');

reset role;
select is(
  (select count(*)::int from auth.mfa_factors
   where user_id = '55555555-5555-5555-5555-555555555555' and status = 'verified'),
  1,
  'factor TOTP verificado creado para la prueba');

select finish();
rollback;
