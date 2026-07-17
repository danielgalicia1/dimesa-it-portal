delete from auth.users
where lower(email) = 'admin.sprint79@example.local';

update public.profiles
set role = 'superadmin', active = true, updated_at = now()
where lower(display_name) = 'nestor';

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  initial_role public.portal_role;
begin
  perform pg_advisory_xact_lock(7824371);

  if exists (select 1 from public.profiles where role = 'superadmin') then
    initial_role := 'viewer';
  else
    initial_role := 'superadmin';
  end if;

  insert into public.profiles (id, display_name, role)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'display_name', split_part(new.email, '@', 1)),
    initial_role
  );

  return new;
end;
$$;

drop policy if exists "Administrators can update profiles" on public.profiles;
create policy "Administrators can update profiles"
  on public.profiles for update to authenticated
  using (private.has_portal_role(array['superadmin', 'administrator']::public.portal_role[]))
  with check (private.has_portal_role(array['superadmin', 'administrator']::public.portal_role[]));

do $$
declare
  table_name text;
begin
  foreach table_name in array array[
    'areas', 'locations', 'people', 'providers', 'asset_types', 'assets',
    'asset_assignments', 'asset_maintenances', 'asset_software', 'licenses',
    'asset_license_assignments', 'asset_warranties', 'asset_documents',
    'asset_evidence', 'asset_log_entries', 'asset_relations', 'asset_observations'
  ]
  loop
    execute format('drop policy if exists "IT roles can write" on public.%I', table_name);
    execute format(
      'create policy "IT roles can write" on public.%I for all to authenticated using (private.has_portal_role(array[''superadmin'', ''administrator'', ''it_manager'', ''it_technician'']::public.portal_role[])) with check (private.has_portal_role(array[''superadmin'', ''administrator'', ''it_manager'', ''it_technician'']::public.portal_role[]))',
      table_name
    );
  end loop;
end;
$$;

drop policy if exists "IT roles can upload asset files" on storage.objects;
create policy "IT roles can upload asset files"
  on storage.objects for insert to authenticated
  with check (
    bucket_id = 'asset-files'
    and private.has_portal_role(array['superadmin', 'administrator', 'it_manager', 'it_technician']::public.portal_role[])
  );

drop policy if exists "IT roles can update asset files" on storage.objects;
create policy "IT roles can update asset files"
  on storage.objects for update to authenticated
  using (
    bucket_id = 'asset-files'
    and private.has_portal_role(array['superadmin', 'administrator', 'it_manager', 'it_technician']::public.portal_role[])
  )
  with check (
    bucket_id = 'asset-files'
    and private.has_portal_role(array['superadmin', 'administrator', 'it_manager', 'it_technician']::public.portal_role[])
  );

insert into public.areas (id, name, active) values
  ('10000000-0000-0000-0000-000000000001', 'Sistemas', true),
  ('10000000-0000-0000-0000-000000000002', 'Pintura', true),
  ('10000000-0000-0000-0000-000000000003', 'Solvente', true),
  ('10000000-0000-0000-0000-000000000004', 'Ventas', true),
  ('10000000-0000-0000-0000-000000000005', 'Contraloría', true),
  ('10000000-0000-0000-0000-000000000006', 'Legal', true),
  ('10000000-0000-0000-0000-000000000007', 'Tráfico', true),
  ('10000000-0000-0000-0000-000000000008', 'Cobranza', true),
  ('10000000-0000-0000-0000-000000000009', 'Contabilidad', true),
  ('10000000-0000-0000-0000-000000000010', 'Dirección', true),
  ('10000000-0000-0000-0000-000000000011', 'Facturación', true)
on conflict (id) do update
set name = excluded.name, active = true, updated_at = now();

update public.areas
set active = false, updated_at = now()
where name not in (
  'Sistemas', 'Pintura', 'Solvente', 'Ventas', 'Contraloría', 'Legal',
  'Tráfico', 'Cobranza', 'Contabilidad', 'Dirección', 'Facturación'
);

insert into public.locations (id, name, description, active) values
  ('20000000-0000-0000-0000-000000000001', 'Administración', 'Ubicación operativa de Administración', true),
  ('20000000-0000-0000-0000-000000000002', 'Pintura', 'Ubicación operativa de Pintura', true),
  ('20000000-0000-0000-0000-000000000003', 'Solvente', 'Ubicación operativa de Solvente', true),
  ('20000000-0000-0000-0000-000000000004', 'Remisión', 'Ubicación operativa de Remisión', true),
  ('20000000-0000-0000-0000-000000000005', 'Sistemas', 'Ubicación operativa de Sistemas', true)
on conflict (id) do update
set name = excluded.name,
    description = excluded.description,
    active = true,
    updated_at = now();

update public.locations
set active = false, updated_at = now()
where name not in ('Administración', 'Pintura', 'Solvente', 'Remisión', 'Sistemas');
