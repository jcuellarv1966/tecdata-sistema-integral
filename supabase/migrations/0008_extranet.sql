-- SysTecData · Sprint 6: autoservicio del titular en extranet

-- Vista de cuentas/presupuestos del titular
create or replace view public.v_cuentas_cliente
with (security_invoker = true) as
select c.id, c.concepto, c.estado, c.monto, cl.nombre as cliente
from public.cuentas c
join public.clientes cl on cl.id = c.cliente_id;

grant select on public.v_cuentas_cliente to authenticated;

-- Clientes de prueba para validar el aislamiento por titular
insert into auth.users (id, email) values
  ('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'clientea@demo.local'),
  ('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', 'clienteb@demo.local')
on conflict do nothing;

insert into public.clientes (id, documento, nombre, perfil_riesgo, activo) values
  ('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', '11111111', 'Cliente A demo', 'moderado', true),
  ('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', '22222222', 'Cliente B demo', 'conservador', true)
on conflict (id) do nothing;

insert into public.cuentas (cliente_id, concepto, estado, monto)
select * from (values
  ('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa'::uuid, 'Presupuesto A', 'aprobada', 1200),
  ('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb'::uuid, 'Presupuesto B', 'aprobada', 800)
) as v(cliente_id, concepto, estado, monto)
where not exists (select 1 from public.cuentas);

insert into public.facturas (cliente_id, monto, estado)
select * from (values
  ('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa'::uuid, 450, 'pagada'),
  ('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb'::uuid, 275, 'emitida')
) as v(cliente_id, monto, estado)
where not exists (select 1 from public.facturas where cliente_id in (
  'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb'));

insert into public.carteras (cliente_id, composicion, riesgo, rentabilidad)
select * from (values
  ('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa'::uuid, '{"acciones":60,"bonos":40}'::jsonb, 4.2, 12.5),
  ('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb'::uuid, '{"acciones":20,"bonos":80}'::jsonb, 2.1, 6.8)
) as v(cliente_id, composicion, riesgo, rentabilidad)
where not exists (select 1 from public.carteras);

insert into public.juntas (fecha, meta)
select date '2027-01-15', 5000
where not exists (select 1 from public.juntas);

insert into public.aportes (junta_id, aportante_id, monto, saldo)
select j.id, 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa'::uuid, 1000, 1000
from public.juntas j
where not exists (select 1 from public.aportes);

insert into public.instrumentos (tipo, emision, cupon, vencimiento)
select 'Pagaré', date '2027-01-01', 5.5, date '2028-01-01'
where not exists (select 1 from public.instrumentos);

insert into public.suscripciones (instrumento_id, cliente_id, monto, saldo)
select i.id, 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa'::uuid, 500, 500
from public.instrumentos i
where not exists (select 1 from public.suscripciones);
