create or replace function public.enforce_asset_status_transition()
returns trigger
language plpgsql
set search_path = ''
as $$
declare
  has_active_assignment boolean;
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
    and not public.is_valid_asset_transition(old.status, new.status)
  then
    raise exception 'Invalid asset status transition from % to %', old.status, new.status;
  end if;

  return new;
end;
$$;
