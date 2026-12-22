-- Gemeldete KI-Antworten (Apple und Google verlangen einen Melde-Weg in der App).
-- Gespeichert wird nur die gemeldete Antwort. Lesen und abhaken können nur Admins.
create table if not exists public.fokus_reports (
  id uuid primary key default gen_random_uuid(),
  uid uuid default auth.uid() references auth.users(id) on delete set null,
  grund text not null check (grund in ('verletzend','gefaehrlich','sexuell','falsch','anderes')),
  text text not null check (length(text) between 1 and 4000),
  erledigt boolean not null default false,
  created_at timestamptz not null default now()
);
alter table public.fokus_reports enable row level security;
revoke all on public.fokus_reports from anon, authenticated;
grant insert (uid, grund, text) on public.fokus_reports to authenticated;
grant select, delete on public.fokus_reports to authenticated;
grant update (erledigt) on public.fokus_reports to authenticated;
drop policy if exists "fokus reports insert" on public.fokus_reports;
create policy "fokus reports insert" on public.fokus_reports for insert to authenticated with check (uid = (select auth.uid()) and public.fokus_is_member());
drop policy if exists "fokus reports admin read" on public.fokus_reports;
create policy "fokus reports admin read" on public.fokus_reports for select to authenticated using (public.fokus_is_admin());
drop policy if exists "fokus reports admin update" on public.fokus_reports;
create policy "fokus reports admin update" on public.fokus_reports for update to authenticated using (public.fokus_is_admin()) with check (public.fokus_is_admin());
drop policy if exists "fokus reports admin delete" on public.fokus_reports;
create policy "fokus reports admin delete" on public.fokus_reports for delete to authenticated using (public.fokus_is_admin());
