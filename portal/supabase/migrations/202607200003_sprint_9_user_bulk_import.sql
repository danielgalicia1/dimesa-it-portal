create unique index if not exists people_employee_number_ci_unique
  on public.people (lower(employee_number))
  where employee_number is not null;

create unique index if not exists people_email_ci_unique
  on public.people (lower(email))
  where email is not null;

create table public.user_import_batches (
  id uuid primary key default gen_random_uuid(),
  file_name text not null,
  file_sha256 char(64) not null,
  imported_by uuid not null references public.profiles(id) on delete restrict,
  total_rows integer not null,
  created_count integer not null,
  created_at timestamptz not null default now(),
  constraint user_import_batches_file_name_valid check (
    char_length(btrim(file_name)) between 1 and 255
  ),
  constraint user_import_batches_sha256_valid check (
    file_sha256 ~ '^[0-9a-f]{64}$'
  ),
  constraint user_import_batches_rows_valid check (
    total_rows between 1 and 500 and created_count = total_rows
  )
);

create table public.user_import_batch_items (
  id uuid primary key default gen_random_uuid(),
  batch_id uuid not null references public.user_import_batches(id) on delete cascade,
  person_id uuid not null references public.people(id) on delete restrict,
  row_number integer not null check (row_number > 1),
  employee_number text not null,
  full_name text not null,
  email text,
  area_id uuid references public.areas(id) on delete set null,
  area_name text,
  location_id uuid references public.locations(id) on delete set null,
  location_name text,
  created_at timestamptz not null default now(),
  constraint user_import_batch_items_row_unique unique (batch_id, row_number),
  constraint user_import_batch_items_person_unique unique (batch_id, person_id)
);

create index user_import_batches_created_at_idx
  on public.user_import_batches(created_at desc);

create index user_import_batch_items_batch_id_idx
  on public.user_import_batch_items(batch_id, row_number);

alter table public.user_import_batches enable row level security;
alter table public.user_import_batch_items enable row level security;

create policy "Authenticated users can read"
  on public.user_import_batches for select to authenticated using (true);

create policy "Authenticated users can read"
  on public.user_import_batch_items for select to authenticated using (true);

grant select on public.user_import_batches, public.user_import_batch_items to authenticated;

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
  source_row_number integer;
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
    where char_length(btrim(coalesce(value ->> 'employee_number', ''))) not between 1 and 50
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
    from public.people
    where lower(employee_number) in (
      select lower(btrim(value ->> 'employee_number'))
      from jsonb_array_elements(p_rows) as rows(value)
    )
  ) then
    raise exception 'USER_IMPORT_EXISTING_EMPLOYEE_NUMBER';
  end if;

  if exists (
    select 1
    from public.people
    where email is not null
      and lower(email) in (
        select lower(btrim(value ->> 'email'))
        from jsonb_array_elements(p_rows) as rows(value)
        where nullif(btrim(coalesce(value ->> 'email', '')), '') is not null
      )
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

  insert into public.user_import_batches (
    file_name,
    file_sha256,
    imported_by,
    total_rows,
    created_count
  ) values (
    btrim(p_file_name),
    p_file_sha256,
    (select auth.uid()),
    imported_rows,
    imported_rows
  )
  returning id into new_batch_id;

  for import_row in
    select value
    from jsonb_array_elements(p_rows) as rows(value)
    order by (value ->> 'row_number')::integer
  loop
    source_row_number := (import_row ->> 'row_number')::integer;
    employee_number_value := btrim(import_row ->> 'employee_number');
    full_name_value := btrim(import_row ->> 'full_name');
    email_value := nullif(btrim(coalesce(import_row ->> 'email', '')), '');
    area_id_value := nullif(import_row ->> 'area_id', '')::uuid;
    location_id_value := nullif(import_row ->> 'location_id', '')::uuid;

    select name into area_name_value
    from public.areas
    where id = area_id_value;

    select name into location_name_value
    from public.locations
    where id = location_id_value;

    insert into public.people (
      employee_number,
      full_name,
      email,
      area_id,
      location_id,
      active
    ) values (
      employee_number_value,
      full_name_value,
      email_value,
      area_id_value,
      location_id_value,
      true
    )
    returning id into new_person_id;

    insert into public.user_import_batch_items (
      batch_id,
      person_id,
      row_number,
      employee_number,
      full_name,
      email,
      area_id,
      area_name,
      location_id,
      location_name
    ) values (
      new_batch_id,
      new_person_id,
      source_row_number,
      employee_number_value,
      full_name_value,
      email_value,
      area_id_value,
      area_name_value,
      location_id_value,
      location_name_value
    );
  end loop;

  return new_batch_id;
end;
$$;

revoke all on function public.import_people_batch(text, text, jsonb) from public, anon;
grant execute on function public.import_people_batch(text, text, jsonb) to authenticated;
