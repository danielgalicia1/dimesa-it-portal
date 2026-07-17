alter table public.assets
  add column operation_notes text;

alter table public.assets
  add constraint assets_operation_data_required check (
    status <> 'in_operation' or (location_id is not null and area_id is not null)
  );

alter table public.asset_maintenances
  drop constraint if exists maintenance_result_status;

alter table public.asset_maintenances
  add constraint maintenance_result_status check (
    result_status is null or result_status in ('available', 'assigned', 'in_operation')
  );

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
    when 'registered' then next_status in ('preparing', 'in_operation', 'retired')
    when 'preparing' then next_status in ('available', 'in_operation', 'maintenance', 'retired')
    when 'available' then next_status in ('assigned', 'in_operation', 'maintenance', 'retired')
    when 'assigned' then next_status in ('reassignment', 'replacement', 'maintenance', 'retired')
    when 'in_operation' then next_status in ('available', 'maintenance', 'retired')
    when 'maintenance' then next_status in ('available', 'assigned', 'in_operation', 'retired')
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

  if old.status is distinct from new.status and new.status = 'in_operation' then
    if new.location_id is null or new.area_id is null then
      raise exception 'Operating an asset requires a location and area';
    end if;

    select exists (
      select 1
      from public.asset_assignments
      where asset_id = new.id and status = 'active'
    ) into has_active_assignment;

    if has_active_assignment then
      raise exception 'An asset with an active assignment cannot enter operation';
    end if;

    select exists (
      select 1
      from public.asset_maintenances
      where asset_id = new.id and status in ('open', 'in_progress')
    ) into has_active_maintenance;

    if has_active_maintenance then
      raise exception 'An asset with active maintenance cannot enter operation';
    end if;
  end if;

  if old.status is distinct from new.status and new.status = 'retired' then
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
        when old.status is distinct from new.status and new.status = 'in_operation' then 'asset.operation_started'
        when old.status = 'in_operation' and new.status = 'available' then 'asset.operation_ended'
        when old.status is not distinct from new.status and new.status = 'in_operation'
          and (old.location_id is distinct from new.location_id or old.area_id is distinct from new.area_id)
          then 'asset.operation_relocated'
        when old.status is distinct from new.status and new.status = 'retired' then 'asset.retired'
        when old.status is distinct from new.status then 'asset.status_changed'
        else 'asset.updated'
      end,
      case
        when old.status is distinct from new.status and new.status = 'in_operation' then 'Activo puesto en operación'
        when old.status = 'in_operation' and new.status = 'available' then 'Activo retirado de operación'
        when old.status is not distinct from new.status and new.status = 'in_operation'
          and (old.location_id is distinct from new.location_id or old.area_id is distinct from new.area_id)
          then 'Ubicación operativa del activo actualizada'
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
        'previous_location_id', old.location_id,
        'new_location_id', new.location_id,
        'previous_area_id', old.area_id,
        'new_area_id', new.area_id,
        'operation_notes', new.operation_notes,
        'retirement_reason', new.retirement_reason,
        'retirement_notes', new.retirement_notes,
        'retired_at', new.retired_at
      )
    );
  end if;
  return new;
end;
$$;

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
    if current_status not in ('available', 'assigned', 'preparing', 'in_operation') then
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
    set status = new.result_status,
        area_id = case
          when new.previous_asset_status = 'in_operation' and new.result_status <> 'in_operation' then null
          else area_id
        end,
        operation_notes = case
          when new.previous_asset_status = 'in_operation' and new.result_status <> 'in_operation' then new.work_performed
          else operation_notes
        end,
        updated_by = auth.uid()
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
