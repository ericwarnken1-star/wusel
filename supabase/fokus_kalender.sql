-- Automatischer Kalender: privater Abo-Link pro Person. Der Link ist der Schlüssel, deshalb entsteht er nur hier und zufällig.
create table if not exists public.fokus_cal (
  uid uuid primary key references auth.users(id) on delete cascade,
  token text not null unique,
  neutral boolean not null default false,
  tz text not null default 'Europe/Berlin',
  created_at timestamptz not null default now());
alter table public.fokus_cal enable row level security;
drop policy if exists "fokus cal own" on public.fokus_cal;
create policy "fokus cal own" on public.fokus_cal for select to authenticated using (uid = (select auth.uid()));
revoke all on public.fokus_cal from anon, authenticated;
grant select on public.fokus_cal to authenticated;
grant select on public.fokus_cal to service_role;

-- Einschalten oder Einstellungen ändern. p_new erzeugt einen neuen Link, der alte gilt dann nicht mehr.
create or replace function public.fokus_cal_set(p_neutral boolean, p_tz text, p_new boolean default false)
returns public.fokus_cal language plpgsql security definer set search_path='' as $$
declare r public.fokus_cal; z text;
begin
  if auth.uid() is null or not public.fokus_is_member() then raise exception 'kein Zugang'; end if;
  select name into z from pg_catalog.pg_timezone_names where name = p_tz;
  insert into public.fokus_cal as c (uid, token, neutral, tz)
  values (auth.uid(), replace(gen_random_uuid()::text||gen_random_uuid()::text,'-',''), coalesce(p_neutral,false), coalesce(z,'Europe/Berlin'))
  on conflict (uid) do update set neutral = excluded.neutral, tz = excluded.tz,
    token = case when p_new then excluded.token else c.token end
  returning * into r;
  return r;
end $$;
create or replace function public.fokus_cal_off() returns void language sql security definer set search_path='' as
$$ delete from public.fokus_cal where uid = auth.uid() $$;
revoke all on function public.fokus_cal_set(boolean,text,boolean) from public, anon;
revoke all on function public.fokus_cal_off() from public, anon;
grant execute on function public.fokus_cal_set(boolean,text,boolean) to authenticated;
grant execute on function public.fokus_cal_off() to authenticated;

-- „Fluselo-Daten löschen“ schaltet auch den Kalender-Link ab
create or replace function public.fokus_cal_cleanup() returns trigger language plpgsql security definer set search_path='' as
$$ begin delete from public.fokus_cal where uid = old.uid; return old; end $$;
revoke all on function public.fokus_cal_cleanup() from public, anon, authenticated;
drop trigger if exists fokus_cal_cleanup on public.fokus_access;
create trigger fokus_cal_cleanup after delete on public.fokus_access for each row execute function public.fokus_cal_cleanup();
drop trigger if exists fokus_cal_cleanup on public.fokus_admins;
create trigger fokus_cal_cleanup after delete on public.fokus_admins for each row execute function public.fokus_cal_cleanup();
