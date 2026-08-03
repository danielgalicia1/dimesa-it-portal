insert into public.areas (id, name, active) values
  ('10000000-0000-0000-0000-000000000012', 'Almacén', true),
  ('10000000-0000-0000-0000-000000000013', 'Encargado', true),
  ('10000000-0000-0000-0000-000000000014', 'Gestoría', true),
  ('10000000-0000-0000-0000-000000000015', 'Director', true),
  ('10000000-0000-0000-0000-000000000016', 'Producción', true),
  ('10000000-0000-0000-0000-000000000017', 'Solventes', true),
  ('10000000-0000-0000-0000-000000000018', 'Compras', true),
  ('10000000-0000-0000-0000-000000000019', 'Inventarios', true),
  ('10000000-0000-0000-0000-000000000020', 'Pinturas', true)
on conflict (name) do update
set active = true, updated_at = now();
