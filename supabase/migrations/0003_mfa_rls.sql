-- SysTecData · Sprint 2: exigencia de MFA para usuarios que ya inscribieron un factor
-- Políticas restrictivas: se combinan con las políticas permisivas existentes.

grant select on auth.mfa_factors to authenticated;

do $$
declare t text;
begin
  foreach t in array array['facturas','cuentas','aportes','transferencias','suscripciones','carteras'] loop
    execute format('drop policy if exists %I on public.%I', 'mfa_opt_in_' || t, t);
    execute format($sql$
      create policy %I on public.%I
      as restrictive
      to authenticated
      using (
        array[coalesce((select auth.jwt()->>'aal'), 'aal1')] <@ (
          select case
            when count(id) > 0 then array['aal2']
            else array['aal1','aal2']
          end
          from auth.mfa_factors
          where user_id = (select auth.uid()) and status = 'verified'
        )
      )
    $sql$, 'mfa_opt_in_' || t, t);
  end loop;
end $$;
