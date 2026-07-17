alter table public.assets
  alter column location_id drop not null,
  add column retirement_reason text,
  add column retirement_notes text,
  add column retired_at timestamptz,
  add column retired_by uuid references public.profiles(id) on delete set null;

alter table public.assets
  add constraint assets_retirement_reason_allowed check (
    retirement_reason is null or retirement_reason in (
      'obsolescence',
      'irreparable_damage',
      'theft',
      'sale',
      'donation',
      'other'
    )
  );

update public.assets
set retirement_reason = 'other',
    retirement_notes = coalesce(retirement_notes, 'Baja registrada antes del Sprint 7.9'),
    retired_at = coalesce(archived_at, updated_at),
    archived_at = coalesce(archived_at, updated_at)
where status = 'retired';

alter table public.assets
  add constraint assets_retirement_data_consistent check (
    (status = 'retired' and retirement_reason is not null and retired_at is not null)
    or
    (status <> 'retired' and retirement_reason is null and retirement_notes is null and retired_at is null and retired_by is null)
  );

create or replace function public.enforce_asset_status_transition()
returns trigger
language plpgsql
set search_path = ''
as $$
declare
  has_active_assignment boolean;
  has_active_maintenance boolean;
begin
  if old.status = 'assigned' and new.status = 'available' then
    select exists (
      select 1
      from public.asset_assignments
      where asset_id = new.id and status = 'active'
    ) into has_active_assignment;

    if not has_active_assignment then
      return new;
    end if;
  end if;

  if old.status is distinct from new.status
    and new.status = 'retired'
  then
    if new.retirement_reason is null or new.retired_at is null then
      raise exception 'Retiring an asset requires a reason and retirement date';
    end if;

    select exists (
      select 1
      from public.asset_assignments
      where asset_id = new.id and status = 'active'
    ) into has_active_assignment;

    if has_active_assignment then
      raise exception 'An asset with an active assignment cannot be retired';
    end if;

    select exists (
      select 1
      from public.asset_maintenances
      where asset_id = new.id and status in ('open', 'in_progress')
    ) into has_active_maintenance;

    if has_active_maintenance then
      raise exception 'An asset with active maintenance cannot be retired';
    end if;
  end if;

  if old.status is distinct from new.status
    and not public.is_valid_asset_transition(old.status, new.status)
  then
    raise exception 'Invalid asset status transition from % to %', old.status, new.status;
  end if;

  return new;
end;
$$;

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
      case
        when old.status is distinct from new.status and new.status = 'retired' then 'asset.retired'
        when old.status is distinct from new.status then 'asset.status_changed'
        else 'asset.updated'
      end,
      case
        when old.status is distinct from new.status and new.status = 'retired' then 'Activo TI dado de baja'
        when old.status is distinct from new.status then 'Estado del activo actualizado'
        else 'Información general del activo actualizada'
      end,
      old.status,
      new.status,
      coalesce(new.updated_by, auth.uid()),
      jsonb_build_object(
        'inventory_number', new.inventory_number,
        'name', new.name,
        'previous_status', old.status,
        'new_status', new.status,
        'retirement_reason', new.retirement_reason,
        'retirement_notes', new.retirement_notes,
        'retired_at', new.retired_at
      )
    );
  end if;
  return new;
end;
$$;
