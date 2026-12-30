-- Anonymous visitors never touch the database directly: the public form goes
-- through the API (service_role). Default is deny; policies only open access
-- to logged-in users that have a profile.

alter table public.profiles enable row level security;
alter table public.services enable row level security;
alter table public.customers enable row level security;
alter table public.quote_requests enable row level security;
alter table public.quote_items enable row level security;
alter table public.teams enable row level security;
alter table public.appointments enable row level security;

-- Explicit grants: the project does not auto-expose new tables to the Data API.
-- authenticated still passes through the RLS policies below; service_role (API only) bypasses RLS.
grant usage on schema public to authenticated, service_role;
grant select, insert, update, delete on all tables in schema public to authenticated, service_role;

-- Defense in depth: even without RLS, anon has no table privileges.
revoke all on all tables in schema public from anon;
revoke all on all sequences in schema public from anon;
alter default privileges for role postgres in schema public revoke all on tables from anon;
alter default privileges for role postgres in schema public revoke all on sequences from anon;
alter default privileges for role postgres in schema public revoke execute on functions from anon;

-- Role of the logged-in user, or null when there is no profile.
-- security definer so policies can read profiles without recursive RLS checks.
create function public.app_role()
returns public.user_role
language sql
stable
security definer
set search_path = ''
as $$
  select role from public.profiles where user_id = auth.uid()
$$;

revoke execute on function public.app_role() from public, anon;
grant execute on function public.app_role() to authenticated;

-- profiles: everyone reads their own; only admin manages.
create policy "profiles: read own or admin"
  on public.profiles for select to authenticated
  using (user_id = (select auth.uid()) or (select public.app_role()) = 'admin');

create policy "profiles: admin manages"
  on public.profiles for all to authenticated
  using ((select public.app_role()) = 'admin')
  with check ((select public.app_role()) = 'admin');

-- Business tables: admin and staff have full access; demo is read-only.
do $$
declare
  t text;
begin
  foreach t in array array['services', 'customers', 'quote_requests', 'quote_items', 'teams', 'appointments']
  loop
    execute format(
      'create policy "%1$s: staff full access" on public.%1$I for all to authenticated
         using ((select public.app_role()) in (''admin'', ''staff''))
         with check ((select public.app_role()) in (''admin'', ''staff''))',
      t
    );
    execute format(
      'create policy "%1$s: demo read" on public.%1$I for select to authenticated
         using ((select public.app_role()) = ''demo'')',
      t
    );
  end loop;
end
$$;
