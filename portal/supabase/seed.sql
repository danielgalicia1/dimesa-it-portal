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

insert into public.providers (id, name, contact_name) values
  ('30000000-0000-0000-0000-000000000001', 'Dell Technologies', 'Soporte empresarial'),
  ('30000000-0000-0000-0000-000000000002', 'HP México', 'Soporte empresarial'),
  ('30000000-0000-0000-0000-000000000003', 'Samsung México', 'Soporte empresarial')
on conflict (id) do nothing;

insert into public.people (id, employee_number, full_name, email, area_id, location_id) values
  ('40000000-0000-0000-0000-000000000001', 'DIM-001', 'María González', 'maria.gonzalez@example.local', '10000000-0000-0000-0000-000000000001', '20000000-0000-0000-0000-000000000001'),
  ('40000000-0000-0000-0000-000000000002', 'DIM-002', 'Carlos Ramírez', 'carlos.ramirez@example.local', '10000000-0000-0000-0000-000000000003', '20000000-0000-0000-0000-000000000001'),
  ('40000000-0000-0000-0000-000000000003', 'DIM-003', 'Ana Torres', 'ana.torres@example.local', '10000000-0000-0000-0000-000000000002', '20000000-0000-0000-0000-000000000001')
on conflict (id) do nothing;

insert into public.asset_types (id, code, name, technical_schema) values
  ('50000000-0000-0000-0000-000000000001', 'laptop', 'Laptop', '{"processor":{"label":"Procesador","type":"text"},"ram_gb":{"label":"RAM (GB)","type":"number"},"storage":{"label":"Almacenamiento","type":"text"},"operating_system":{"label":"Sistema operativo","type":"text"}}'),
  ('50000000-0000-0000-0000-000000000002', 'monitor', 'Monitor', '{"size_inches":{"label":"Tamaño (pulgadas)","type":"number"},"resolution":{"label":"Resolución","type":"text"}}'),
  ('50000000-0000-0000-0000-000000000003', 'printer', 'Impresora', '{"technology":{"label":"Tecnología","type":"text"},"ip_address":{"label":"Dirección IP","type":"text"},"print_count":{"label":"Contador de impresiones","type":"number"}}'),
  ('50000000-0000-0000-0000-000000000004', 'desktop', 'Computadora', '{"processor":{"label":"Procesador","type":"text"},"ram_gb":{"label":"RAM (GB)","type":"number"},"storage":{"label":"Almacenamiento","type":"text"},"operating_system":{"label":"Sistema operativo","type":"text"}}'),
  ('50000000-0000-0000-0000-000000000005', 'tablet', 'Tablet', '{"storage":{"label":"Almacenamiento","type":"text"},"operating_system":{"label":"Sistema operativo","type":"text"}}'),
  ('50000000-0000-0000-0000-000000000006', 'other', 'Otro', '{}')
on conflict (id) do nothing;

insert into public.assets (
  id, inventory_number, name, asset_type_id, brand, model, serial_number,
  status, location_id, area_id, acquisition_provider_id, technical_profile
) values
  ('60000000-0000-0000-0000-000000000001', 'DIM-LAP-084', 'Dell Latitude 5450', '50000000-0000-0000-0000-000000000001', 'Dell', 'Latitude 5450', 'DL5450-084', 'available', '20000000-0000-0000-0000-000000000001', '10000000-0000-0000-0000-000000000001', '30000000-0000-0000-0000-000000000001', '{"processor":"Intel Core Ultra 5","ram_gb":16,"storage":"512 GB SSD","operating_system":"Windows 11 Pro"}'),
  ('60000000-0000-0000-0000-000000000002', 'DIM-MON-031', 'Dell UltraSharp U2424H', '50000000-0000-0000-0000-000000000002', 'Dell', 'UltraSharp U2424H', 'DU2424-031', 'available', '20000000-0000-0000-0000-000000000002', null, '30000000-0000-0000-0000-000000000001', '{"size_inches":24,"resolution":"1920x1080"}'),
  ('60000000-0000-0000-0000-000000000003', 'DIM-PRN-012', 'HP LaserJet Pro 4003dw', '50000000-0000-0000-0000-000000000003', 'HP', 'LaserJet Pro 4003dw', 'HP4003-012', 'available', '20000000-0000-0000-0000-000000000001', '10000000-0000-0000-0000-000000000003', '30000000-0000-0000-0000-000000000002', '{"technology":"Láser","ip_address":"192.168.1.50","print_count":12450}'),
  ('60000000-0000-0000-0000-000000000004', 'DIM-PC-047', 'HP ProDesk 400 G9', '50000000-0000-0000-0000-000000000004', 'HP', 'ProDesk 400 G9', 'HPPD400-047', 'available', '20000000-0000-0000-0000-000000000001', '10000000-0000-0000-0000-000000000002', '30000000-0000-0000-0000-000000000002', '{"processor":"Intel Core i5","ram_gb":16,"storage":"512 GB SSD","operating_system":"Windows 11 Pro"}'),
  ('60000000-0000-0000-0000-000000000005', 'DIM-TAB-009', 'Samsung Galaxy Tab S9 FE', '50000000-0000-0000-0000-000000000005', 'Samsung', 'Galaxy Tab S9 FE', 'SGTS9-009', 'available', '20000000-0000-0000-0000-000000000002', null, '30000000-0000-0000-0000-000000000003', '{"storage":"128 GB","operating_system":"Android"}')
on conflict (id) do nothing;

insert into public.asset_assignments (
  id, asset_id, person_id, location_id, assigned_at, status, notes
) values
  ('70000000-0000-0000-0000-000000000001', '60000000-0000-0000-0000-000000000001', '40000000-0000-0000-0000-000000000001', '20000000-0000-0000-0000-000000000001', now() - interval '30 days', 'active', 'Asignación inicial de datos semilla'),
  ('70000000-0000-0000-0000-000000000002', '60000000-0000-0000-0000-000000000004', '40000000-0000-0000-0000-000000000003', '20000000-0000-0000-0000-000000000001', now() - interval '45 days', 'active', 'Asignación inicial de datos semilla')
on conflict (id) do nothing;

insert into public.asset_maintenances (
  id, asset_id, type, status, previous_asset_status, requested_at, started_at,
  reason, provider_id
) values (
  '80000000-0000-0000-0000-000000000001',
  '60000000-0000-0000-0000-000000000003',
  'corrective',
  'in_progress',
  'available',
  now() - interval '2 days',
  now() - interval '1 day',
  'Revisión de alimentación de papel',
  '30000000-0000-0000-0000-000000000002'
)
on conflict (id) do nothing;
