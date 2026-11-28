-- Corrección de auditoría: RLS en auth.mfa_factors sin política impedía
-- que la regla restrictiva de MFA contara los factores verificados.

grant select on auth.mfa_factors to authenticated;

drop policy if exists mfa_factors_select_own on auth.mfa_factors;
create policy mfa_factors_select_own on auth.mfa_factors
  for select to authenticated using (user_id = (select auth.uid()));
