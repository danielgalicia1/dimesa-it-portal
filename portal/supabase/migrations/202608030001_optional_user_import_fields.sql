insert into public.locations (id, name, description, active) values
  ('20000000-0000-0000-0000-000000000006', 'Apizaco', 'Ubicación operativa de Apizaco', true),
  ('20000000-0000-0000-0000-000000000007', 'Córdoba', 'Ubicación operativa de Córdoba', true),
  ('20000000-0000-0000-0000-000000000008', 'Cuernavaca', 'Ubicación operativa de Cuernavaca', true),
  ('20000000-0000-0000-0000-000000000009', 'Oaxaca', 'Ubicación operativa de Oaxaca', true),
  ('20000000-0000-0000-0000-000000000010', 'Puebla', 'Ubicación operativa de Puebla', true),
  ('20000000-0000-0000-0000-000000000011', 'Veracruz', 'Ubicación operativa de Veracruz', true),
  ('20000000-0000-0000-0000-000000000012', 'Xalapa', 'Ubicación operativa de Xalapa', true),
  ('20000000-0000-0000-0000-000000000013', 'Tráfico', 'Ubicación operativa de Tráfico', true)
on conflict (name) do update
set description = excluded.description, active = true, updated_at = now();

alter table public.user_import_batch_items
  alter column employee_number drop not null;

alter table public.user_import_batches
  add column if not exists updated_count integer not null default 0,
  add column if not exists unchanged_count integer not null default 0;

alter table public.user_import_batches
  drop constraint if exists user_import_batches_rows_valid;

alter table public.user_import_batches
  add constraint user_import_batches_rows_valid check (
    total_rows between 1 and 500
    and created_count >= 0
    and updated_count >= 0
    and unchanged_count >= 0
    and created_count + updated_count + unchanged_count = total_rows
  );

create or replace function public.import_people_batch(
  p_file_name text,
  p_file_sha256 text,
  p_rows jsonb
)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  new_batch_id uuid;
  new_person_id uuid;
  import_row jsonb;
  imported_rows integer;
  created_rows integer;
  updated_rows integer;
  unchanged_rows integer;
  source_row_number integer;
  row_action_value text;
  target_person_id uuid;
  employee_number_value text;
  full_name_value text;
  email_value text;
  area_id_value uuid;
  area_name_value text;
  location_id_value uuid;
  location_name_value text;
begin
  if (select auth.uid()) is null
    or not private.has_portal_role(
      array['superadmin', 'administrator', 'it_manager', 'it_technician']::public.portal_role[]
    )
  then
    raise exception 'USER_IMPORT_NOT_AUTHORIZED';
  end if;

  if char_length(btrim(coalesce(p_file_name, ''))) not between 1 and 255 then
    raise exception 'USER_IMPORT_INVALID_FILE_NAME';
  end if;

  if coalesce(p_file_sha256, '') !~ '^[0-9a-f]{64}$' then
    raise exception 'USER_IMPORT_INVALID_HASH';
  end if;

  if jsonb_typeof(p_rows) <> 'array' then
    raise exception 'USER_IMPORT_INVALID_ROWS';
  end if;

  imported_rows := jsonb_array_length(p_rows);
  if imported_rows not between 1 and 500 then
    raise exception 'USER_IMPORT_ROW_LIMIT';
  end if;

  if exists (
    select 1
    from jsonb_array_elements(p_rows) as rows(value)
    where coalesce(value ->> 'row_action', '') not in ('new', 'update', 'unchanged')
      or (
        value ->> 'row_action' in ('update', 'unchanged')
        and nullif(value ->> 'person_id', '') is null
      )
  ) then
    raise exception 'USER_IMPORT_INVALID_ACTION';
  end if;

  created_rows := (
    select count(*) from jsonb_array_elements(p_rows) as rows(value)
    where value ->> 'row_action' = 'new'
  );
  updated_rows := (
    select count(*) from jsonb_array_elements(p_rows) as rows(value)
    where value ->> 'row_action' = 'update'
  );
  unchanged_rows := imported_rows - created_rows - updated_rows;

  if exists (
    select 1
    from jsonb_array_elements(p_rows) as rows(value)
    where (
        nullif(btrim(coalesce(value ->> 'employee_number', '')), '') is not null
        and char_length(btrim(value ->> 'employee_number')) > 50
      )
      or char_length(btrim(coalesce(value ->> 'full_name', ''))) not between 3 and 160
      or coalesce((value ->> 'row_number')::integer, 0) <= 1
      or (
        nullif(btrim(coalesce(value ->> 'email', '')), '') is not null
        and btrim(value ->> 'email') !~* '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'
      )
  ) then
    raise exception 'USER_IMPORT_INVALID_ROW';
  end if;

  if exists (
    select 1
    from jsonb_array_elements(p_rows) as rows(value)
    where nullif(btrim(coalesce(value ->> 'employee_number', '')), '') is not null
    group by lower(btrim(value ->> 'employee_number'))
    having count(*) > 1
  ) then
    raise exception 'USER_IMPORT_DUPLICATE_EMPLOYEE_NUMBER';
  end if;

  if exists (
    select 1
    from jsonb_array_elements(p_rows) as rows(value)
    where nullif(btrim(coalesce(value ->> 'email', '')), '') is not null
    group by lower(btrim(value ->> 'email'))
    having count(*) > 1
  ) then
    raise exception 'USER_IMPORT_DUPLICATE_EMAIL';
  end if;

  if exists (
    select 1
    from jsonb_array_elements(p_rows) as rows(value)
    group by (value ->> 'row_number')::integer
    having count(*) > 1
  ) then
    raise exception 'USER_IMPORT_DUPLICATE_ROW_NUMBER';
  end if;

  if exists (
    select 1
    from jsonb_array_elements(p_rows) as rows(value)
    join public.people
      on public.people.employee_number is not null
      and lower(public.people.employee_number) = lower(btrim(value ->> 'employee_number'))
    where nullif(btrim(coalesce(value ->> 'employee_number', '')), '') is not null
      and public.people.id is distinct from nullif(value ->> 'person_id', '')::uuid
  ) then
    raise exception 'USER_IMPORT_EXISTING_EMPLOYEE_NUMBER';
  end if;

  if exists (
    select 1
    from jsonb_array_elements(p_rows) as rows(value)
    join public.people
      on public.people.email is not null
      and lower(public.people.email) = lower(btrim(value ->> 'email'))
    where nullif(btrim(coalesce(value ->> 'email', '')), '') is not null
      and public.people.id is distinct from nullif(value ->> 'person_id', '')::uuid
  ) then
    raise exception 'USER_IMPORT_EXISTING_EMAIL';
  end if;

  if exists (
    select 1
    from jsonb_array_elements(p_rows) as rows(value)
    left join public.areas
      on areas.id = nullif(value ->> 'area_id', '')::uuid
      and areas.active
    where nullif(value ->> 'area_id', '') is not null
      and areas.id is null
  ) then
    raise exception 'USER_IMPORT_INVALID_AREA';
  end if;

  if exists (
    select 1
    from jsonb_array_elements(p_rows) as rows(value)
    left join public.locations
      on locations.id = nullif(value ->> 'location_id', '')::uuid
      and locations.active
    where nullif(value ->> 'location_id', '') is not null
      and locations.id is null
  ) then
    raise exception 'USER_IMPORT_INVALID_LOCATION';
  end if;

  if exists (
    select 1
    from jsonb_array_elements(p_rows) as rows(value)
    left join public.people on public.people.id = nullif(value ->> 'person_id', '')::uuid
    where value ->> 'row_action' in ('update', 'unchanged')
      and public.people.id is null
  ) then
    raise exception 'USER_IMPORT_TARGET_NOT_FOUND';
  end if;

  insert into public.user_import_batches (
    file_name, file_sha256, imported_by, total_rows, created_count, updated_count, unchanged_count
  ) values (
    btrim(p_file_name), p_file_sha256, (select auth.uid()), imported_rows,
    created_rows, updated_rows, unchanged_rows
  ) returning id into new_batch_id;

  for import_row in
    select value
    from jsonb_array_elements(p_rows) as rows(value)
    order by (value ->> 'row_number')::integer
  loop
    source_row_number := (import_row ->> 'row_number')::integer;
    row_action_value := import_row ->> 'row_action';
    target_person_id := nullif(import_row ->> 'person_id', '')::uuid;
    employee_number_value := nullif(btrim(coalesce(import_row ->> 'employee_number', '')), '');
    full_name_value := btrim(import_row ->> 'full_name');
    email_value := nullif(btrim(coalesce(import_row ->> 'email', '')), '');
    area_id_value := nullif(import_row ->> 'area_id', '')::uuid;
    location_id_value := nullif(import_row ->> 'location_id', '')::uuid;

    select name into area_name_value from public.areas where id = area_id_value;
    select name into location_name_value from public.locations where id = location_id_value;

    if row_action_value = 'new' then
      insert into public.people (
        employee_number, full_name, email, area_id, location_id, active
      ) values (
        employee_number_value, full_name_value, email_value, area_id_value, location_id_value, true
      ) returning id into new_person_id;
    else
      update public.people
      set
        employee_number = employee_number_value,
        full_name = full_name_value,
        email = email_value,
        area_id = area_id_value,
        location_id = location_id_value,
        active = true,
        updated_at = now()
      where id = target_person_id
      returning id into new_person_id;
    end if;

    insert into public.user_import_batch_items (
      batch_id, person_id, row_number, employee_number, full_name, email,
      area_id, area_name, location_id, location_name
    ) values (
      new_batch_id, new_person_id, source_row_number, employee_number_value, full_name_value,
      email_value, area_id_value, area_name_value, location_id_value, location_name_value
    );
  end loop;

  return new_batch_id;
end;
$$;

revoke all on function public.import_people_batch(text, text, jsonb) from public, anon;
grant execute on function public.import_people_batch(text, text, jsonb) to authenticated;
