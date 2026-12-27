-- Eigene Kalender in Fluselo anzeigen. Der Link ist der Schlüssel zum fremden Kalender: Nur der Server liest ihn, auch die App bekommt ihn nicht zurück.
-- Termine selbst werden hier nie gespeichert, die Edge Function fokus-termine reicht sie nur durch. Mehrfach ausführbar.
create table if not exists public.fokus_cal_in (
  id uuid primary key default gen_random_uuid(),
  uid uuid not null references auth.users(id) on delete cascade,
  url text not null check (length(url) <= 2000),
  name text not null default '' check (length(name) <= 60),
  created_at timestamptz not null default now(),
  unique (uid, url));
alter table public.fokus_cal_in enable row level security;
revoke all on public.fokus_cal_in from anon, authenticated;
grant select, insert, delete on public.fokus_cal_in to service_role;

-- Höchstens fünf Kalender pro Person, auch bei mehreren Anfragen gleichzeitig
create or replace function public.fokus_cal_in_anzahl() returns trigger language plpgsql security definer set search_path='' as $$
begin
  perform pg_advisory_xact_lock(hashtextextended('fokus_cal_in' || new.uid::text, 0));
  if (select count(*) from public.fokus_cal_in where uid = new.uid) >= 5 then raise exception 'too_many'; end if;
  return new;
end $$;
revoke all on function public.fokus_cal_in_anzahl() from public, anon, authenticated;
drop trigger if exists fokus_cal_in_anzahl on public.fokus_cal_in;
create trigger fokus_cal_in_anzahl before insert on public.fokus_cal_in for each row execute function public.fokus_cal_in_anzahl();

-- „Fluselo-Daten löschen“ löscht auch die Links
create or replace function public.fokus_cal_in_cleanup() returns trigger language plpgsql security definer set search_path='' as
$$ begin delete from public.fokus_cal_in where uid = old.uid; return old; end $$;
revoke all on function public.fokus_cal_in_cleanup() from public, anon, authenticated;
drop trigger if exists fokus_cal_in_cleanup on public.fokus_access;
create trigger fokus_cal_in_cleanup after delete on public.fokus_access for each row execute function public.fokus_cal_in_cleanup();
drop trigger if exists fokus_cal_in_cleanup on public.fokus_admins;
create trigger fokus_cal_in_cleanup after delete on public.fokus_admins for each row execute function public.fokus_cal_in_cleanup();
