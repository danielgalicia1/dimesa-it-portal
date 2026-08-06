alter table public.licenses
  add column if not exists kind text not null default 'license',
  add column if not exists billing_cycle text not null default 'annual',
  add column if not exists amount numeric(14,2),
  add column if not exists currency char(3) not null default 'MXN',
  add column if not exists next_payment_on date,
  add column if not exists auto_renew boolean not null default false,
  add column if not exists notice_days integer not null default 30,
  add column if not exists account_reference text,
  add column if not exists notes text,
  add constraint licenses_kind_valid check (kind in ('license','subscription','service')),
  add constraint licenses_billing_cycle_valid check (billing_cycle in ('monthly','quarterly','semiannual','annual','one_time')),
  add constraint licenses_amount_valid check (amount is null or amount >= 0),
  add constraint licenses_notice_days_valid check (notice_days between 0 and 365);

create table public.license_renewals (
  id uuid primary key default gen_random_uuid(),
  license_id uuid not null references public.licenses(id) on delete restrict,
  paid_on date not null,
  period_starts_on date,
  period_ends_on date,
  amount numeric(14,2) check (amount is null or amount >= 0),
  currency char(3) not null default 'MXN',
  payment_reference text,
  notes text,
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now(),
  constraint license_renewal_dates_valid check (period_ends_on is null or period_starts_on is null or period_ends_on >= period_starts_on)
);

create index license_renewals_license_idx on public.license_renewals(license_id, paid_on desc);
create index licenses_due_idx on public.licenses(active, next_payment_on, expires_on);

drop trigger if exists licenses_set_updated_at on public.licenses;
create trigger licenses_set_updated_at before update on public.licenses
for each row execute function public.set_updated_at();

alter table public.license_renewals enable row level security;
create policy "Authenticated users can read" on public.license_renewals
for select to authenticated using (true);
create policy "IT roles can write" on public.license_renewals
for all to authenticated
using (private.has_portal_role(array['superadmin','administrator','it_manager','it_technician']::public.portal_role[]))
with check (private.has_portal_role(array['superadmin','administrator','it_manager','it_technician']::public.portal_role[]));
grant select, insert, update on public.license_renewals to authenticated;

create or replace function public.record_license_renewal(
  p_license_id uuid, p_paid_on date, p_period_starts_on date, p_period_ends_on date,
  p_amount numeric, p_currency text, p_payment_reference text, p_notes text
) returns uuid language plpgsql security definer set search_path = '' as $$
declare new_id uuid;
begin
  if (select auth.uid()) is null or not private.has_portal_role(
    array['superadmin','administrator','it_manager','it_technician']::public.portal_role[]
  ) then raise exception 'LICENSE_RENEWAL_NOT_AUTHORIZED'; end if;

  insert into public.license_renewals(
    license_id, paid_on, period_starts_on, period_ends_on, amount, currency,
    payment_reference, notes, created_by
  ) values (
    p_license_id, p_paid_on, p_period_starts_on, p_period_ends_on, p_amount,
    upper(p_currency), nullif(btrim(p_payment_reference), ''), nullif(btrim(p_notes), ''), (select auth.uid())
  ) returning id into new_id;

  if p_period_ends_on is not null then
    update public.licenses set expires_on = p_period_ends_on,
      next_payment_on = p_period_ends_on, active = true where id = p_license_id;
  end if;
  return new_id;
end;
$$;
revoke all on function public.record_license_renewal(uuid,date,date,date,numeric,text,text,text) from public, anon;
grant execute on function public.record_license_renewal(uuid,date,date,date,numeric,text,text,text) to authenticated;
