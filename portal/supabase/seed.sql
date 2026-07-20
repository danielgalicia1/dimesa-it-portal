insert into public.areas (id, name) values
  ('10000000-0000-0000-0000-000000000001', 'Sistemas'),
  ('10000000-0000-0000-0000-000000000002', 'Pintura'),
  ('10000000-0000-0000-0000-000000000003', 'Solvente'),
  ('10000000-0000-0000-0000-000000000004', 'Ventas'),
  ('10000000-0000-0000-0000-000000000005', 'Contraloría'),
  ('10000000-0000-0000-0000-000000000006', 'Legal'),
  ('10000000-0000-0000-0000-000000000007', 'Tráfico'),
  ('10000000-0000-0000-0000-000000000008', 'Cobranza'),
  ('10000000-0000-0000-0000-000000000009', 'Contabilidad'),
  ('10000000-0000-0000-0000-000000000010', 'Dirección'),
  ('10000000-0000-0000-0000-000000000011', 'Facturación')
on conflict (id) do nothing;

insert into public.locations (id, name, description) values
  ('20000000-0000-0000-0000-000000000001', 'Administración', 'Ubicación operativa de Administración'),
  ('20000000-0000-0000-0000-000000000002', 'Pintura', 'Ubicación operativa de Pintura'),
  ('20000000-0000-0000-0000-000000000003', 'Solvente', 'Ubicación operativa de Solvente'),
  ('20000000-0000-0000-0000-000000000004', 'Remisión', 'Ubicación operativa de Remisión'),
  ('20000000-0000-0000-0000-000000000005', 'Sistemas', 'Ubicación operativa de Sistemas')
on conflict (id) do nothing;

insert into public.asset_types (id, code, name, technical_schema) values
  ('50000000-0000-0000-0000-000000000001', 'laptop', 'Laptop', '{"processor":{"label":"Procesador","type":"text"},"ram_gb":{"label":"RAM (GB)","type":"number"},"storage":{"label":"Almacenamiento","type":"text"},"operating_system":{"label":"Sistema operativo","type":"text"}}'),
  ('50000000-0000-0000-0000-000000000002', 'monitor', 'Monitor', '{"size_inches":{"label":"Tamaño (pulgadas)","type":"number"},"resolution":{"label":"Resolución","type":"text"}}'),
  ('50000000-0000-0000-0000-000000000003', 'printer', 'Impresora', '{"technology":{"label":"Tecnología","type":"text"},"ip_address":{"label":"Dirección IP","type":"text"},"print_count":{"label":"Contador de impresiones","type":"number"}}'),
  ('50000000-0000-0000-0000-000000000004', 'desktop', 'Computadora', '{"processor":{"label":"Procesador","type":"text"},"ram_gb":{"label":"RAM (GB)","type":"number"},"storage":{"label":"Almacenamiento","type":"text"},"operating_system":{"label":"Sistema operativo","type":"text"}}'),
  ('50000000-0000-0000-0000-000000000005', 'tablet', 'Tablet', '{"storage":{"label":"Almacenamiento","type":"text"},"operating_system":{"label":"Sistema operativo","type":"text"}}'),
  ('50000000-0000-0000-0000-000000000006', 'other', 'Otro', '{}')
on conflict (id) do nothing;
