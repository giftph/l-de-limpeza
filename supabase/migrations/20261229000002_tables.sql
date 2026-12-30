-- Panel users. A logged-in user without a profile has no access (see RLS migration).
create table public.profiles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references auth.users (id) on delete cascade,
  name text not null check (length(trim(name)) between 1 and 120),
  role public.user_role not null,
  created_at timestamptz not null default now()
);

create table public.services (
  id uuid primary key default gen_random_uuid(),
  name text not null unique check (length(trim(name)) between 1 and 120),
  description text check (length(description) <= 1000),
  active boolean not null default true,
  created_at timestamptz not null default now()
);

-- phone stores digits only (DDI optional), so formatting never creates duplicates.
create table public.customers (
  id uuid primary key default gen_random_uuid(),
  name text not null check (length(trim(name)) between 1 and 120),
  phone text not null unique check (phone ~ '^\d{10,13}$'),
  neighborhood text check (length(neighborhood) <= 120),
  created_at timestamptz not null default now()
);

create table public.quote_requests (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid not null references public.customers (id) on delete restrict,
  service_id uuid not null references public.services (id) on delete restrict,
  property_type text not null check (length(trim(property_type)) between 1 and 60),
  area_m2 numeric(10, 2) check (area_m2 > 0),
  desired_date date,
  notes text check (length(notes) <= 2000),
  consent_at timestamptz not null,
  status public.quote_status not null default 'novo',
  created_at timestamptz not null default now()
);

create index quote_requests_customer_id_idx on public.quote_requests (customer_id);
create index quote_requests_service_id_idx on public.quote_requests (service_id);
create index quote_requests_status_idx on public.quote_requests (status);

-- Money in integer cents. quantity allows decimals (e.g. price per m²).
create table public.quote_items (
  id uuid primary key default gen_random_uuid(),
  request_id uuid not null references public.quote_requests (id) on delete cascade,
  description text not null check (length(trim(description)) between 1 and 200),
  quantity numeric(10, 2) not null default 1 check (quantity > 0),
  unit_price_cents integer not null check (unit_price_cents >= 0),
  created_at timestamptz not null default now()
);

create index quote_items_request_id_idx on public.quote_items (request_id);

create table public.teams (
  id uuid primary key default gen_random_uuid(),
  name text not null unique check (length(trim(name)) between 1 and 60),
  active boolean not null default true,
  created_at timestamptz not null default now()
);

-- The exclusion constraint blocks overlapping slots for the same team,
-- ignoring cancelled ones. '[)' means 08:00-10:00 and 10:00-12:00 do not overlap.
create table public.appointments (
  id uuid primary key default gen_random_uuid(),
  request_id uuid not null references public.quote_requests (id) on delete restrict,
  team_id uuid not null references public.teams (id) on delete restrict,
  starts_at timestamptz not null,
  ends_at timestamptz not null,
  status public.appointment_status not null default 'agendado',
  created_at timestamptz not null default now(),
  constraint appointments_valid_range check (ends_at > starts_at),
  constraint appointments_no_team_overlap exclude using gist (
    team_id extensions.gist_uuid_ops with =,
    tstzrange(starts_at, ends_at, '[)') with &&
  ) where (status <> 'cancelado')
);

create index appointments_request_id_idx on public.appointments (request_id);
create index appointments_starts_at_idx on public.appointments (starts_at);
