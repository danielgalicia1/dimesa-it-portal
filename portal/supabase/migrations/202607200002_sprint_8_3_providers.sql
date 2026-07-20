alter table public.providers
  add column if not exists legal_name text,
  add column if not exists tax_id text,
  add column if not exists website text,
  add column if not exists notes text;

create unique index if not exists providers_name_ci_unique
  on public.providers (lower(name));

create unique index if not exists providers_tax_id_ci_unique
  on public.providers (lower(tax_id))
  where tax_id is not null;

create table public.provider_contacts (
  id uuid primary key default gen_random_uuid(),
  provider_id uuid not null references public.providers(id) on delete cascade,
  name text not null,
  role text,
  email text,
  phone text,
  is_primary boolean not null default false,
  active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create unique index provider_contacts_one_primary
  on public.provider_contacts(provider_id)
  where is_primary;

create index provider_contacts_provider_id_idx
  on public.provider_contacts(provider_id);

create table public.provider_offerings (
  id uuid primary key default gen_random_uuid(),
  provider_id uuid not null references public.providers(id) on delete cascade,
  name text not null,
  offering_type text not null,
  brand_platform text,
  category text not null,
  description text,
  active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint provider_offerings_type_valid check (
    offering_type in ('product', 'license_subscription', 'service')
  ),
  constraint provider_offerings_category_valid check (
    category in (
      'computer_equipment', 'accessories', 'consumables', 'software',
      'cybersecurity', 'cloud', 'support', 'other'
    )
  )
);

create unique index provider_offerings_name_ci_unique
  on public.provider_offerings(provider_id, lower(name));

create index provider_offerings_provider_id_idx
  on public.provider_offerings(provider_id);

insert into public.provider_contacts (
  provider_id, name, email, phone, is_primary
)
select id, contact_name, email, phone, true
from public.providers
where contact_name is not null
  and id not in (
    '30000000-0000-0000-0000-000000000001',
    '30000000-0000-0000-0000-000000000002',
    '30000000-0000-0000-0000-000000000003'
  )
on conflict do nothing;

drop trigger if exists provider_contacts_set_updated_at on public.provider_contacts;
create trigger provider_contacts_set_updated_at
  before update on public.provider_contacts
  for each row execute function public.set_updated_at();

drop trigger if exists provider_offerings_set_updated_at on public.provider_offerings;
create trigger provider_offerings_set_updated_at
  before update on public.provider_offerings
  for each row execute function public.set_updated_at();

alter table public.provider_contacts enable row level security;
alter table public.provider_offerings enable row level security;

create policy "Authenticated users can read"
  on public.provider_contacts for select to authenticated using (true);
create policy "IT roles can write"
  on public.provider_contacts for all to authenticated
  using (private.has_portal_role(array['superadmin', 'administrator', 'it_manager', 'it_technician']::public.portal_role[]))
  with check (private.has_portal_role(array['superadmin', 'administrator', 'it_manager', 'it_technician']::public.portal_role[]));

create policy "Authenticated users can read"
  on public.provider_offerings for select to authenticated using (true);
create policy "IT roles can write"
  on public.provider_offerings for all to authenticated
  using (private.has_portal_role(array['superadmin', 'administrator', 'it_manager', 'it_technician']::public.portal_role[]))
  with check (private.has_portal_role(array['superadmin', 'administrator', 'it_manager', 'it_technician']::public.portal_role[]));

grant select, insert, update, delete on
  public.provider_contacts,
  public.provider_offerings
to authenticated;

delete from public.providers
where id in (
  '30000000-0000-0000-0000-000000000001',
  '30000000-0000-0000-0000-000000000002',
  '30000000-0000-0000-0000-000000000003'
);
