-- Fokus: eigene Tabellen im Projekt, alle mit Präfix fokus_. Bestehende Tabellen werden nicht angefasst.
create table if not exists public.fokus_items (
  owner uuid not null default auth.uid() references auth.users(id) on delete cascade,
  id text not null,
  data jsonb not null,
  updated_at timestamptz not null default now(),
  primary key (owner, id)
);
create table if not exists public.fokus_people (
  uid uuid primary key default auth.uid() references auth.users(id) on delete cascade,
  data jsonb not null,
  updated_at timestamptz not null default now()
);
create table if not exists public.fokus_cheers (
  id uuid primary key default gen_random_uuid(),
  to_uid uuid not null references auth.users(id) on delete cascade,
  from_uid uuid not null default auth.uid() references auth.users(id) on delete cascade,
  data jsonb not null,
  created_at timestamptz not null default now()
);
create index if not exists fokus_cheers_to on public.fokus_cheers(to_uid, created_at desc);

alter table public.fokus_items enable row level security;
alter table public.fokus_people enable row level security;
alter table public.fokus_cheers enable row level security;

drop policy if exists "fokus items own" on public.fokus_items;
create policy "fokus items own" on public.fokus_items for all to authenticated
  using (owner = (select auth.uid())) with check (owner = (select auth.uid()));

drop policy if exists "fokus people read" on public.fokus_people;
create policy "fokus people read" on public.fokus_people for select to authenticated using (true);
drop policy if exists "fokus people write own" on public.fokus_people;
create policy "fokus people write own" on public.fokus_people for all to authenticated
  using (uid = (select auth.uid())) with check (uid = (select auth.uid()));

drop policy if exists "fokus cheers send" on public.fokus_cheers;
create policy "fokus cheers send" on public.fokus_cheers for insert to authenticated
  with check (from_uid = (select auth.uid()) and length(data::text) < 2000);
drop policy if exists "fokus cheers read" on public.fokus_cheers;
create policy "fokus cheers read" on public.fokus_cheers for select to authenticated
  using (to_uid = (select auth.uid()) or from_uid = (select auth.uid()));

-- Live-Updates
do $$ begin
  begin alter publication supabase_realtime add table public.fokus_items; exception when others then null; end;
  begin alter publication supabase_realtime add table public.fokus_people; exception when others then null; end;
  begin alter publication supabase_realtime add table public.fokus_cheers; exception when others then null; end;
end $$;
