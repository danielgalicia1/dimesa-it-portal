create extension if not exists pgcrypto with schema extensions;

create type public.portal_role as enum (
  'administrator',
  'it_manager',
  'it_technician',
  'viewer'
);

create type public.asset_status as enum (
  'reception',
  'registered',
  'preparing',
  'available',
  'assigned',
  'maintenance',
  'reassignment',
  'replacement',
  'retired'
);

create type public.assignment_status as enum ('active', 'returned', 'reassigned');
create type public.maintenance_type as enum ('preventive', 'corrective');
create type public.maintenance_status as enum ('open', 'in_progress', 'closed', 'cancelled');

create schema if not exists private;
revoke all on schema private from public, anon;
grant usage on schema private to authenticated;

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null,
  role public.portal_role not null default 'viewer',
  active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.areas (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.locations (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  description text,
  active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.people (
  id uuid primary key default gen_random_uuid(),
  employee_number text unique,
  full_name text not null,
  email text unique,
  area_id uuid references public.areas(id) on delete set null,
  location_id uuid references public.locations(id) on delete set null,
  active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.providers (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  contact_name text,
  email text,
  phone text,
  active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.asset_types (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  name text not null unique,
  technical_schema jsonb not null default '{}'::jsonb,
  active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.assets (
  id uuid primary key default gen_random_uuid(),
  inventory_number text not null unique,
  name text not null,
  asset_type_id uuid not null references public.asset_types(id),
  brand text not null,
  model text not null,
  serial_number text,
  status public.asset_status not null default 'reception',
  location_id uuid not null references public.locations(id),
  area_id uuid references public.areas(id) on delete set null,
  acquisition_provider_id uuid references public.providers(id) on delete set null,
  acquired_on date,
  acquisition_cost numeric(14, 2) check (acquisition_cost is null or acquisition_cost >= 0),
  currency char(3) not null default 'MXN',
  technical_profile jsonb not null default '{}'::jsonb,
  created_by uuid references public.profiles(id) on delete set null,
  updated_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  archived_at timestamptz,
  constraint assets_serial_number_unique unique nulls not distinct (serial_number),
  constraint assets_acquired_on_not_future check (acquired_on is null or acquired_on <= current_date)
);

create table public.asset_assignments (
  id uuid primary key default gen_random_uuid(),
  asset_id uuid not null references public.assets(id),
  person_id uuid not null references public.people(id),
  location_id uuid references public.locations(id) on delete set null,
  assigned_at timestamptz not null default now(),
  assigned_by uuid references public.profiles(id) on delete set null,
  status public.assignment_status not null default 'active',
  returned_at timestamptz,
  close_reason text,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint assignment_return_after_start check (returned_at is null or returned_at >= assigned_at)
);

create unique index asset_assignments_one_active
  on public.asset_assignments(asset_id)
  where status = 'active';

create table public.asset_maintenances (
  id uuid primary key default gen_random_uuid(),
  asset_id uuid not null references public.assets(id),
  type public.maintenance_type not null,
  status public.maintenance_status not null default 'open',
  previous_asset_status public.asset_status not null,
  requested_at timestamptz not null default now(),
  started_at timestamptz,
  expected_return_on date,
  closed_at timestamptz,
  reason text not null,
  diagnosis text,
  work_performed text,
  provider_id uuid references public.providers(id) on delete set null,
  responsible_id uuid references public.profiles(id) on delete set null,
  cost numeric(14, 2) check (cost is null or cost >= 0),
  currency char(3) not null default 'MXN',
  result_status public.asset_status,
  next_maintenance_on date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint maintenance_close_after_start check (closed_at is null or started_at is null or closed_at >= started_at),
  constraint maintenance_result_status check (
    result_status is null or result_status in ('available', 'assigned', 'retired')
  )
);

create unique index asset_maintenances_one_open
  on public.asset_maintenances(asset_id)
  where status in ('open', 'in_progress');

create table public.asset_history (
  id uuid primary key default gen_random_uuid(),
  asset_id uuid not null references public.assets(id),
  event_type text not null,
  description text not null,
  previous_status public.asset_status,
  new_status public.asset_status,
  actor_id uuid references public.profiles(id) on delete set null,
  related_entity_type text,
  related_entity_id uuid,
  relevant_values jsonb not null default '{}'::jsonb,
  origin text not null default 'portal',
  correlation_id uuid not null default gen_random_uuid(),
  created_at timestamptz not null default now()
);

create table public.asset_software (
  id uuid primary key default gen_random_uuid(),
  asset_id uuid not null references public.assets(id),
  name text not null,
  version text,
  software_type text not null,
  installed_on date,
  status text not null default 'installed',
  requires_license boolean not null default false,
  technical_notes text,
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.licenses (
  id uuid primary key default gen_random_uuid(),
  product text not null,
  modality text not null,
  total_quantity integer not null default 1 check (total_quantity > 0),
  starts_on date,
  expires_on date,
  provider_id uuid references public.providers(id) on delete set null,
  secure_reference text,
  active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint license_dates_valid check (expires_on is null or starts_on is null or expires_on >= starts_on)
);

create table public.asset_license_assignments (
  id uuid primary key default gen_random_uuid(),
  asset_id uuid not null references public.assets(id),
  license_id uuid not null references public.licenses(id),
  quantity integer not null default 1 check (quantity > 0),
  starts_on date,
  unlinked_on date,
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);

create table public.asset_warranties (
  id uuid primary key default gen_random_uuid(),
  asset_id uuid not null references public.assets(id),
  warranty_type text not null,
  provider_id uuid references public.providers(id) on delete set null,
  starts_on date not null,
  expires_on date not null,
  coverage text not null,
  exclusions text,
  contract_reference text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint warranty_dates_valid check (expires_on >= starts_on)
);

create table public.asset_documents (
  id uuid primary key default gen_random_uuid(),
  asset_id uuid not null references public.assets(id),
  name text not null,
  document_type text not null,
  description text,
  storage_path text not null unique,
  mime_type text not null,
  size_bytes bigint not null check (size_bytes >= 0),
  version integer not null default 1 check (version > 0),
  document_on date,
  valid_until date,
  classification text not null default 'internal',
  uploaded_by uuid references public.profiles(id) on delete set null,
  status text not null default 'active',
  created_at timestamptz not null default now()
);

create table public.asset_evidence (
  id uuid primary key default gen_random_uuid(),
  asset_id uuid not null references public.assets(id),
  title text not null,
  evidence_type text not null,
  storage_path text not null unique,
  description text,
  captured_at timestamptz not null,
  process_type text not null,
  process_id uuid,
  uploaded_by uuid references public.profiles(id) on delete set null,
  integrity_hash text not null,
  created_at timestamptz not null default now()
);

create table public.asset_log_entries (
  id uuid primary key default gen_random_uuid(),
  asset_id uuid not null references public.assets(id),
  entry_type text not null,
  subject text not null,
  detail text not null,
  author_id uuid references public.profiles(id) on delete set null,
  follow_up_status text not null default 'open',
  due_at timestamptz,
  responsible_id uuid references public.profiles(id) on delete set null,
  closed_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.asset_relations (
  id uuid primary key default gen_random_uuid(),
  asset_id uuid not null references public.assets(id),
  relation_type text not null,
  related_entity_type text not null,
  related_entity_id uuid not null,
  direction text not null default 'outgoing',
  description text,
  starts_on date,
  ends_on date,
  active boolean not null default true,
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now(),
  constraint relation_dates_valid check (ends_on is null or starts_on is null or ends_on >= starts_on),
  constraint relation_not_self check (
    related_entity_type <> 'asset' or related_entity_id <> asset_id
  )
);

create unique index asset_relations_one_active
  on public.asset_relations(asset_id, relation_type, related_entity_type, related_entity_id)
  where active;

create table public.asset_observations (
  id uuid primary key default gen_random_uuid(),
  asset_id uuid not null references public.assets(id),
  category text not null,
  observation text not null,
  author_id uuid references public.profiles(id) on delete set null,
  visibility text not null default 'internal',
  active boolean not null default true,
  change_reason text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index assets_status_idx on public.assets(status);
create index assets_type_idx on public.assets(asset_type_id);
create index assets_location_idx on public.assets(location_id);
create index asset_history_asset_created_idx on public.asset_history(asset_id, created_at desc);
create index asset_maintenances_asset_idx on public.asset_maintenances(asset_id, requested_at desc);
create index asset_assignments_asset_idx on public.asset_assignments(asset_id, assigned_at desc);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

do $$
declare
  table_name text;
begin
  foreach table_name in array array[
    'profiles', 'areas', 'locations', 'people', 'providers', 'asset_types',
    'assets', 'asset_assignments', 'asset_maintenances', 'asset_software',
    'licenses', 'asset_warranties', 'asset_log_entries', 'asset_observations'
  ]
  loop
    execute format(
      'create trigger %I before update on public.%I for each row execute function public.set_updated_at()',
      table_name || '_set_updated_at',
      table_name
    );
  end loop;
end;
$$;

create or replace function private.has_portal_role(allowed_roles public.portal_role[])
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.profiles
    where id = (select auth.uid())
      and active
      and role = any(allowed_roles)
  );
$$;

revoke all on function private.has_portal_role(public.portal_role[]) from public, anon;
grant execute on function private.has_portal_role(public.portal_role[]) to authenticated;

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

  if exists (select 1 from public.profiles where role = 'administrator') then
    initial_role := 'viewer';
  else
    initial_role := 'administrator';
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

create trigger auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

create or replace function public.is_valid_asset_transition(
  previous_status public.asset_status,
  next_status public.asset_status
)
returns boolean
language sql
immutable
set search_path = ''
as $$
  select previous_status = next_status or case previous_status
    when 'reception' then next_status in ('registered', 'retired')
    when 'registered' then next_status in ('preparing', 'retired')
    when 'preparing' then next_status in ('available', 'maintenance', 'retired')
    when 'available' then next_status in ('assigned', 'maintenance', 'retired')
    when 'assigned' then next_status in ('reassignment', 'replacement', 'maintenance', 'retired')
    when 'maintenance' then next_status in ('available', 'assigned', 'retired')
    when 'reassignment' then next_status in ('preparing', 'available', 'assigned', 'retired')
    when 'replacement' then next_status in ('available', 'retired')
    when 'retired' then false
    else false
  end;
$$;

create or replace function public.enforce_asset_status_transition()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if old.status is distinct from new.status
    and not public.is_valid_asset_transition(old.status, new.status)
  then
    raise exception 'Invalid asset status transition from % to %', old.status, new.status;
  end if;
  return new;
end;
$$;

create trigger assets_enforce_status_transition
  before update of status on public.assets
  for each row execute function public.enforce_asset_status_transition();

create or replace function public.record_asset_history()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if tg_op = 'INSERT' then
    insert into public.asset_history (
      asset_id, event_type, description, new_status, actor_id, relevant_values
    ) values (
      new.id,
      'asset.created',
      'Activo TI registrado',
      new.status,
      coalesce(new.created_by, auth.uid()),
      jsonb_build_object('inventory_number', new.inventory_number, 'name', new.name)
    );
  elsif old is distinct from new then
    insert into public.asset_history (
      asset_id, event_type, description, previous_status, new_status, actor_id, relevant_values
    ) values (
      new.id,
      case when old.status is distinct from new.status then 'asset.status_changed' else 'asset.updated' end,
      case when old.status is distinct from new.status then 'Estado del activo actualizado' else 'Información general del activo actualizada' end,
      old.status,
      new.status,
      coalesce(new.updated_by, auth.uid()),
      jsonb_build_object(
        'inventory_number', new.inventory_number,
        'name', new.name,
        'previous_status', old.status,
        'new_status', new.status
      )
    );
  end if;
  return new;
end;
$$;

create trigger assets_record_history
  after insert or update on public.assets
  for each row execute function public.record_asset_history();

create or replace function public.prevent_asset_history_mutation()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  raise exception 'Asset history is immutable';
end;
$$;

create trigger asset_history_immutable
  before update or delete on public.asset_history
  for each row execute function public.prevent_asset_history_mutation();

create or replace function public.validate_asset_assignment()
returns trigger
language plpgsql
set search_path = public
as $$
declare
  current_status public.asset_status;
begin
  select status into current_status from public.assets where id = new.asset_id for update;

  if tg_op = 'INSERT' and new.status = 'active' and current_status <> 'available' then
    raise exception 'Only available assets can be assigned';
  end if;

  if tg_op = 'UPDATE'
    and old.status = 'active'
    and new.status in ('returned', 'reassigned')
    and current_status not in ('assigned', 'reassignment')
  then
    raise exception 'The active assignment cannot be closed from the current asset status';
  end if;

  return new;
end;
$$;

create trigger asset_assignments_validate
  before insert or update on public.asset_assignments
  for each row execute function public.validate_asset_assignment();

create or replace function public.apply_asset_assignment()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if tg_op = 'INSERT' and new.status = 'active' then
    update public.assets
    set status = 'assigned', updated_by = coalesce(new.assigned_by, auth.uid())
    where id = new.asset_id;

    insert into public.asset_history (
      asset_id, event_type, description, actor_id, related_entity_type, related_entity_id
    ) values (
      new.asset_id, 'assignment.created', 'Activo asignado a un usuario',
      coalesce(new.assigned_by, auth.uid()), 'asset_assignment', new.id
    );
  elsif tg_op = 'UPDATE' and old.status = 'active' and new.status in ('returned', 'reassigned') then
    update public.assets
    set status = case when new.status = 'reassigned' then 'reassignment'::public.asset_status else 'available'::public.asset_status end,
        updated_by = auth.uid()
    where id = new.asset_id;

    insert into public.asset_history (
      asset_id, event_type, description, actor_id, related_entity_type, related_entity_id,
      relevant_values
    ) values (
      new.asset_id, 'assignment.closed', 'Asignación del activo cerrada',
      auth.uid(), 'asset_assignment', new.id,
      jsonb_build_object('status', new.status, 'reason', new.close_reason)
    );
  end if;
  return new;
end;
$$;

create trigger asset_assignments_apply
  after insert or update on public.asset_assignments
  for each row execute function public.apply_asset_assignment();

create or replace function public.prepare_asset_maintenance()
returns trigger
language plpgsql
set search_path = public
as $$
declare
  current_status public.asset_status;
  has_active_assignment boolean;
begin
  select status into current_status from public.assets where id = new.asset_id for update;

  if tg_op = 'INSERT' then
    if current_status not in ('available', 'assigned', 'preparing') then
      raise exception 'Asset cannot enter maintenance from the current status';
    end if;
    new.previous_asset_status := current_status;
  elsif old.status <> 'closed' and new.status = 'closed' then
    if new.closed_at is null or new.diagnosis is null or new.work_performed is null or new.result_status is null then
      raise exception 'Closing maintenance requires closed_at, diagnosis, work_performed and result_status';
    end if;

    select exists (
      select 1 from public.asset_assignments
      where asset_id = new.asset_id and status = 'active'
    ) into has_active_assignment;

    if has_active_assignment and new.result_status <> 'assigned' then
      raise exception 'An asset with an active assignment must return to assigned status';
    end if;

    if not has_active_assignment and new.result_status = 'assigned' then
      raise exception 'An asset without an active assignment cannot return to assigned status';
    end if;
  end if;

  return new;
end;
$$;

create trigger asset_maintenances_prepare
  before insert or update on public.asset_maintenances
  for each row execute function public.prepare_asset_maintenance();

create or replace function public.apply_asset_maintenance()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if tg_op = 'INSERT' then
    update public.assets
    set status = 'maintenance', updated_by = coalesce(new.responsible_id, auth.uid())
    where id = new.asset_id;

    insert into public.asset_history (
      asset_id, event_type, description, actor_id, related_entity_type, related_entity_id
    ) values (
      new.asset_id, 'maintenance.opened', 'Mantenimiento del activo iniciado',
      coalesce(new.responsible_id, auth.uid()), 'asset_maintenance', new.id
    );
  elsif old.status <> 'closed' and new.status = 'closed' then
    update public.assets
    set status = new.result_status, updated_by = auth.uid()
    where id = new.asset_id;

    insert into public.asset_history (
      asset_id, event_type, description, actor_id, related_entity_type, related_entity_id,
      relevant_values
    ) values (
      new.asset_id, 'maintenance.closed', 'Mantenimiento del activo cerrado',
      auth.uid(), 'asset_maintenance', new.id,
      jsonb_build_object('result_status', new.result_status, 'cost', new.cost)
    );
  end if;
  return new;
end;
$$;

create trigger asset_maintenances_apply
  after insert or update on public.asset_maintenances
  for each row execute function public.apply_asset_maintenance();

alter table public.profiles enable row level security;
create policy "Authenticated users can read profiles"
  on public.profiles for select to authenticated using (true);
create policy "Administrators can update profiles"
  on public.profiles for update to authenticated
  using (private.has_portal_role(array['administrator']::public.portal_role[]))
  with check (private.has_portal_role(array['administrator']::public.portal_role[]));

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
    execute format('alter table public.%I enable row level security', table_name);
    execute format(
      'create policy "Authenticated users can read" on public.%I for select to authenticated using (true)',
      table_name
    );
    execute format(
      'create policy "IT roles can write" on public.%I for all to authenticated using (private.has_portal_role(array[''administrator'', ''it_manager'', ''it_technician'']::public.portal_role[])) with check (private.has_portal_role(array[''administrator'', ''it_manager'', ''it_technician'']::public.portal_role[]))',
      table_name
    );
  end loop;
end;
$$;

alter table public.asset_history enable row level security;
create policy "Authenticated users can read asset history"
  on public.asset_history for select to authenticated using (true);

grant usage on schema public to authenticated;
grant select on all tables in schema public to authenticated;
grant insert, update, delete on
  public.areas,
  public.locations,
  public.people,
  public.providers,
  public.asset_types,
  public.assets,
  public.asset_assignments,
  public.asset_maintenances,
  public.asset_software,
  public.licenses,
  public.asset_license_assignments,
  public.asset_warranties,
  public.asset_documents,
  public.asset_evidence,
  public.asset_log_entries,
  public.asset_relations,
  public.asset_observations
to authenticated;

insert into storage.buckets (id, name, public, file_size_limit)
values ('asset-files', 'asset-files', false, 52428800)
on conflict (id) do nothing;

create policy "Authenticated users can read asset files"
  on storage.objects for select to authenticated
  using (bucket_id = 'asset-files');

create policy "IT roles can upload asset files"
  on storage.objects for insert to authenticated
  with check (
    bucket_id = 'asset-files'
    and private.has_portal_role(array['administrator', 'it_manager', 'it_technician']::public.portal_role[])
  );

create policy "IT roles can update asset files"
  on storage.objects for update to authenticated
  using (
    bucket_id = 'asset-files'
    and private.has_portal_role(array['administrator', 'it_manager', 'it_technician']::public.portal_role[])
  )
  with check (
    bucket_id = 'asset-files'
    and private.has_portal_role(array['administrator', 'it_manager', 'it_technician']::public.portal_role[])
  );
