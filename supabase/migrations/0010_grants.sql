-- Corrección de auditoría: faltaban privilegios de tabla aunque existieran políticas RLS.
grant select, insert, update on public.usuarios to authenticated;
grant select, update on public.compras to authenticated;
grant select, insert, update on public.documentos to authenticated;
