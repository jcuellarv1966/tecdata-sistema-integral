-- Pruebas pgTAP de autorización para el Sprint 1
-- Ejecutar: psql -U postgres -d postgres -f supabase/tests/0002_rls_test.sql

begin;
create extension if not exists pgtap;
select plan(11);

-- Datos de prueba (se revierten al final)
insert into auth.users (id, email) values
  ('11111111-1111-1111-1111-111111111111', 'clientea@test.local'),
  ('22222222-2222-2222-2222-222222222222', 'clienteb@test.local')
on conflict do nothing;

insert into public.clientes (id, nombre) values
  ('11111111-1111-1111-1111-111111111111', 'Cliente A'),
  ('22222222-2222-2222-2222-222222222222', 'Cliente B')
on conflict do nothing;

insert into public.cuentas (cliente_id, concepto) values
  ('11111111-1111-1111-1111-111111111111', 'Cuenta A'),
  ('22222222-2222-2222-2222-222222222222', 'Cuenta B');

insert into public.facturas (cliente_id, monto) values
  ('11111111-1111-1111-1111-111111111111', 100),
  ('22222222-2222-2222-2222-222222222222', 200);

insert into public.carteras (cliente_id, composicion) values
  ('11111111-1111-1111-1111-111111111111', '{}'::jsonb),
  ('22222222-2222-2222-2222-222222222222', '{}'::jsonb);

-- 1-2: anon no puede consultar tablas privadas
set local role anon;
select throws_ok($$select * from public.clientes$$, '42501', null,
  'anon no puede consultar clientes');
select throws_ok($$select * from public.facturas$$, '42501', null,
  'anon no puede consultar facturas');

-- 3-6: cliente autenticado solo ve lo suyo
set local role authenticated;
set local request.jwt.claim.sub = '11111111-1111-1111-1111-111111111111';
set local request.jwt.claims = '{"sub":"11111111-1111-1111-1111-111111111111","app_metadata":{"rol":"cliente"}}';

select results_eq(
  $$select count(*)::int from public.facturas$$,
  $$select 1::int$$,
  'el cliente ve exactamente una factura');

select is_empty(
  $$select * from public.facturas where cliente_id = '22222222-2222-2222-2222-222222222222'$$,
  'el cliente no ve facturas ajenas');

select is_empty($$select * from public.asientos$$,
  'el cliente no ve asientos contables');

select is_empty($$select * from public.compras$$,
  'el cliente no ve compras internas');

select results_eq(
  $$select count(*)::int from public.carteras$$,
  $$select 1::int$$,
  'el cliente ve solo su cartera');

-- 7-8: administrador ve operaciones internas
set local request.jwt.claim.sub = '33333333-3333-3333-3333-333333333333';
set local request.jwt.claims = '{"sub":"33333333-3333-3333-3333-333333333333","app_metadata":{"rol":"admin"}}';

select lives_ok($$select * from public.compras$$,
  'el administrador consulta compras');

select lives_ok($$select * from public.asientos$$,
  'el administrador consulta asientos');

-- 9: función de negocio
reset role;
select is(public.fn_calcular_rentabilidad(100, 115)::numeric, 0.15::numeric,
  'la rentabilidad calculada es correcta');

-- 10: vista con security_invoker respeta RLS
set local role authenticated;
set local request.jwt.claim.sub = '11111111-1111-1111-1111-111111111111';
set local request.jwt.claims = '{"sub":"11111111-1111-1111-1111-111111111111","app_metadata":{"rol":"cliente"}}';
select results_eq(
  $$select count(*)::int from public.v_cartera_cliente$$,
  $$select 1::int$$,
  'la vista v_cartera_cliente respeta RLS');

select finish();
rollback;
