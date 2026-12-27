-- Fokus: Zugänge, Pakete, Verwaltung. Nach fokus.sql ausführen.
create table if not exists public.fokus_admins (uid uuid primary key references auth.users(id) on delete cascade);
create or replace function public.fokus_is_admin() returns boolean language sql stable security definer set search_path='' as
$$ select exists(select 1 from public.fokus_admins where uid = auth.uid()) $$;

create table if not exists public.fokus_settings (key text primary key, value jsonb not null);
insert into public.fokus_settings values ('trial_days','14'::jsonb),('trial_plan','"probe"'::jsonb),('contact','""'::jsonb) on conflict do nothing;

create table if not exists public.fokus_plans (
  id text primary key, name text not null, description text not null default '',
  price_cents int not null default 0, billing text not null default 'monat' check (billing in ('monat','jahr','einmalig','kostenlos')),
  ai_per_day int, active boolean not null default true, sort int not null default 0
);
insert into public.fokus_plans (id,name,description,price_cents,billing,ai_per_day,sort) values
 ('probe','Probezeit','Alles ausprobieren, begrenzt viele KI-Anfragen pro Tag.',0,'kostenlos',30,0),
 ('basis','Basis','Alle Funktionen, bis zu 40 KI-Anfragen pro Tag. Monatlich kündbar.',699,'monat',40,1),
 ('basis-jahr','Basis Jahr','Wie Basis, 12 Monate zum Preis von etwa 8,5.',5900,'jahr',40,2),
 ('plus','Plus','Alle Funktionen, bis zu 150 KI-Anfragen pro Tag, Foto zu Aufgaben ohne Limit-Sorgen. Monatlich kündbar.',1199,'monat',150,3)
on conflict do nothing;

create table if not exists public.fokus_access (
  uid uuid primary key references auth.users(id) on delete cascade,
  plan_id text references public.fokus_plans(id) on update cascade,
  status text not null default 'trial' check (status in ('trial','active','paused','ended')),
  valid_until timestamptz, note text not null default '',
  stripe_customer text, stripe_subscription text,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table if not exists public.fokus_usage (uid uuid references auth.users(id) on delete cascade, day date not null, ai_calls int not null default 0, primary key(uid,day));

alter table public.fokus_admins enable row level security;
alter table public.fokus_settings enable row level security;
alter table public.fokus_plans enable row level security;
alter table public.fokus_access enable row level security;
alter table public.fokus_usage enable row level security;

drop policy if exists "fokus admins self" on public.fokus_admins;
create policy "fokus admins self" on public.fokus_admins for select to authenticated using (uid = (select auth.uid()));
drop policy if exists "fokus settings read" on public.fokus_settings;
create policy "fokus settings read" on public.fokus_settings for select to authenticated using (true);
drop policy if exists "fokus settings admin" on public.fokus_settings;
create policy "fokus settings admin" on public.fokus_settings for all to authenticated using (public.fokus_is_admin()) with check (public.fokus_is_admin());
drop policy if exists "fokus plans read" on public.fokus_plans;
create policy "fokus plans read" on public.fokus_plans for select to authenticated using (true);
drop policy if exists "fokus plans admin" on public.fokus_plans;
create policy "fokus plans admin" on public.fokus_plans for all to authenticated using (public.fokus_is_admin()) with check (public.fokus_is_admin());
drop policy if exists "fokus access own" on public.fokus_access;
create policy "fokus access own" on public.fokus_access for select to authenticated using (uid = (select auth.uid()) or public.fokus_is_admin());
drop policy if exists "fokus access admin" on public.fokus_access;
create policy "fokus access admin" on public.fokus_access for all to authenticated using (public.fokus_is_admin()) with check (public.fokus_is_admin());
drop policy if exists "fokus usage own" on public.fokus_usage;
create policy "fokus usage own" on public.fokus_usage for select to authenticated using (uid = (select auth.uid()) or public.fokus_is_admin());

-- Beim ersten Anmelden: Probezeit anlegen (wenn trial_days > 0). Gibt den eigenen Zugang zurück.
create or replace function public.fokus_my_access() returns jsonb language plpgsql security definer set search_path='' as $$
declare d int; p text; a public.fokus_access; pl public.fokus_plans; used int;
begin
  if auth.uid() is null then return null; end if;
  select * into a from public.fokus_access where uid = auth.uid();
  if not found then
    select (value#>>'{}')::int into d from public.fokus_settings where key='trial_days';
    select value#>>'{}' into p from public.fokus_settings where key='trial_plan';
    if coalesce(d,0) > 0 then
      insert into public.fokus_access(uid,plan_id,status,valid_until) values (auth.uid(),p,'trial',now()+make_interval(days=>d)) returning * into a;
    else
      insert into public.fokus_access(uid,plan_id,status,valid_until) values (auth.uid(),null,'ended',now()) returning * into a;
    end if;
  end if;
  select * into pl from public.fokus_plans where id = a.plan_id;
  select ai_calls into used from public.fokus_usage where uid = auth.uid() and day = current_date;
  return jsonb_build_object('admin', public.fokus_is_admin(),
    'ok', public.fokus_is_admin() or (a.status in ('trial','active') and (a.valid_until is null or a.valid_until > now())),
    'status', a.status, 'valid_until', a.valid_until, 'plan', a.plan_id, 'plan_name', pl.name, 'ai_per_day', pl.ai_per_day, 'ai_today', coalesce(used,0));
end $$;

-- Verwaltung: alle Fokus-Nutzer mit Zugang
create or replace function public.fokus_admin_users() returns table(uid uuid, email text, created_at timestamptz, last_sign_in_at timestamptz, plan_id text, status text, valid_until timestamptz, note text, ai_today int)
language plpgsql security definer set search_path='' as $$
begin
  if not public.fokus_is_admin() then raise exception 'nur für Admins'; end if;
  return query select a.uid, u.email::text, u.created_at, u.last_sign_in_at, a.plan_id, a.status, a.valid_until, a.note,
    coalesce((select g.ai_calls from public.fokus_usage g where g.uid=a.uid and g.day=current_date),0)
  from public.fokus_access a join auth.users u on u.id=a.uid order by u.created_at desc;
end $$;

-- Zugang per E-Mail freischalten (auch für Leute, die sich schon registriert haben)
create or replace function public.fokus_admin_grant(p_email text, p_plan text, p_status text, p_valid_until timestamptz, p_note text default '') returns void
language plpgsql security definer set search_path='' as $$
declare u uuid;
begin
  if not public.fokus_is_admin() then raise exception 'nur für Admins'; end if;
  select id into u from auth.users where lower(email)=lower(p_email);
  if u is null then raise exception 'Kein Konto mit dieser E-Mail. Die Person muss sich zuerst in Fluselo registrieren.'; end if;
  insert into public.fokus_access(uid,plan_id,status,valid_until,note,updated_at) values (u,p_plan,p_status,p_valid_until,coalesce(p_note,''),now())
  on conflict (uid) do update set plan_id=excluded.plan_id,status=excluded.status,valid_until=excluded.valid_until,note=excluded.note,updated_at=now();
end $$;

revoke all on function public.fokus_my_access() from public, anon;
revoke all on function public.fokus_admin_users() from public, anon;
revoke all on function public.fokus_admin_grant(text,text,text,timestamptz,text) from public, anon;
grant execute on function public.fokus_my_access() to authenticated;
grant execute on function public.fokus_admin_users() to authenticated;
grant execute on function public.fokus_admin_grant(text,text,text,timestamptz,text) to authenticated;
revoke all on function public.fokus_is_admin() from public, anon;
grant execute on function public.fokus_is_admin() to authenticated;

-- Zahlungslink je Paket (z. B. Stripe Payment Link) und Konto selbst löschen
alter table public.fokus_plans add column if not exists checkout_url text not null default '';
create or replace function public.fokus_delete_me() returns void language plpgsql security definer set search_path='' as $$
begin
  if auth.uid() is null then raise exception 'nicht angemeldet'; end if;
  delete from public.fokus_cheers where from_uid = auth.uid() or to_uid = auth.uid();
  delete from public.fokus_items where owner = auth.uid();
  delete from public.fokus_people where uid = auth.uid();
  delete from public.fokus_usage where uid = auth.uid();
  delete from public.fokus_access where uid = auth.uid();
  delete from public.fokus_admins where uid = auth.uid();
  delete from auth.users where id = auth.uid();
end $$;
revoke all on function public.fokus_delete_me() from public, anon;
grant execute on function public.fokus_delete_me() to authenticated;
-- Einwilligungen (Zeitpunkt und Version der Texte) festhalten
create table if not exists public.fokus_consents (uid uuid references auth.users(id) on delete cascade, kind text not null, version text not null, at timestamptz not null default now(), primary key(uid,kind,version));
alter table public.fokus_consents enable row level security;
drop policy if exists "fokus consents own" on public.fokus_consents;
create policy "fokus consents own" on public.fokus_consents for all to authenticated using (uid = (select auth.uid()) or public.fokus_is_admin()) with check (uid = (select auth.uid()));

-- Verkaufsstart-Schalter und Gewerbedaten (für Impressum, Datenschutz, AGB öffentlich lesbar)
insert into public.fokus_settings values ('sales_live','false'::jsonb),
 ('company','{"name":"","owner":"","street":"","zip":"","city":"","country":"Deutschland","email":"","phone":"","vat_id":"","small_business":true}'::jsonb)
on conflict do nothing;
drop policy if exists "fokus settings public" on public.fokus_settings;
create policy "fokus settings public" on public.fokus_settings for select to anon using (key in ('company','sales_live','contact','trial_days'));
alter table public.fokus_plans add column if not exists period_days int not null default 31;
update public.fokus_plans set period_days=366 where billing='jahr';

-- Probezeit nur, wenn der Verkauf gestartet ist
create or replace function public.fokus_my_access() returns jsonb language plpgsql security definer set search_path='' as $$
declare d int; p text; live boolean; a public.fokus_access; pl public.fokus_plans; used int;
begin
  if auth.uid() is null then return null; end if;
  select (value#>>'{}')::boolean into live from public.fokus_settings where key='sales_live';
  select * into a from public.fokus_access where uid = auth.uid();
  if not found then
    select (value#>>'{}')::int into d from public.fokus_settings where key='trial_days';
    select value#>>'{}' into p from public.fokus_settings where key='trial_plan';
    if coalesce(live,false) and coalesce(d,0) > 0 then
      insert into public.fokus_access(uid,plan_id,status,valid_until) values (auth.uid(),p,'trial',now()+make_interval(days=>d)) returning * into a;
    else
      insert into public.fokus_access(uid,plan_id,status,valid_until) values (auth.uid(),null,'ended',now()) returning * into a;
    end if;
  end if;
  select * into pl from public.fokus_plans where id = a.plan_id;
  select ai_calls into used from public.fokus_usage where uid = auth.uid() and day = current_date;
  return jsonb_build_object('admin', public.fokus_is_admin(), 'live', coalesce(live,false),
    'ok', public.fokus_is_admin() or (a.status in ('trial','active') and (a.valid_until is null or a.valid_until > now())),
    'status', a.status, 'valid_until', a.valid_until, 'plan', a.plan_id, 'plan_name', pl.name, 'ai_per_day', pl.ai_per_day, 'ai_today', coalesce(used,0));
end $$;

-- Einmal ausführen, nachdem du dich in Fokus registriert hast: macht dich zum Admin.
-- insert into public.fokus_admins(uid) select id from auth.users where lower(email)=lower('DEINE@EMAIL.DE');

-- Kündigung (Kündigungsbutton nach § 312k BGB)
alter table public.fokus_access add column if not exists cancel_requested_at timestamptz;
drop function if exists public.fokus_admin_users();
create or replace function public.fokus_admin_users() returns table(uid uuid, email text, created_at timestamptz, last_sign_in_at timestamptz, plan_id text, status text, valid_until timestamptz, note text, ai_today int, cancel_requested_at timestamptz)
language plpgsql security definer set search_path='' as $$
begin
  if not public.fokus_is_admin() then raise exception 'nur für Admins'; end if;
  return query select a.uid, u.email::text, u.created_at, u.last_sign_in_at, a.plan_id, a.status, a.valid_until, a.note,
    coalesce((select g.ai_calls from public.fokus_usage g where g.uid=a.uid and g.day=current_date),0), a.cancel_requested_at
  from public.fokus_access a join auth.users u on u.id=a.uid order by u.created_at desc;
end $$;
revoke all on function public.fokus_admin_users() from public, anon;
grant execute on function public.fokus_admin_users() to authenticated;

-- Neue Konten erst nach Freischaltung durch dich (abschaltbar in der Verwaltung)
alter table public.fokus_access drop constraint if exists fokus_access_status_check;
alter table public.fokus_access add constraint fokus_access_status_check check (status in ('pending','trial','active','paused','ended'));
insert into public.fokus_settings values ('require_approval','true'::jsonb) on conflict do nothing;
create or replace function public.fokus_my_access() returns jsonb language plpgsql security definer set search_path='' as $$
declare d int; p text; live boolean; appr boolean; a public.fokus_access; pl public.fokus_plans; used int;
begin
  if auth.uid() is null then return null; end if;
  select (value#>>'{}')::boolean into live from public.fokus_settings where key='sales_live';
  select (value#>>'{}')::boolean into appr from public.fokus_settings where key='require_approval';
  select * into a from public.fokus_access where uid = auth.uid();
  if not found then
    select (value#>>'{}')::int into d from public.fokus_settings where key='trial_days';
    select value#>>'{}' into p from public.fokus_settings where key='trial_plan';
    if coalesce(appr,true) then
      insert into public.fokus_access(uid,plan_id,status,valid_until) values (auth.uid(),null,'pending',null) returning * into a;
    elsif coalesce(live,false) and coalesce(d,0) > 0 then
      insert into public.fokus_access(uid,plan_id,status,valid_until) values (auth.uid(),p,'trial',now()+make_interval(days=>d)) returning * into a;
    else
      insert into public.fokus_access(uid,plan_id,status,valid_until) values (auth.uid(),null,'ended',now()) returning * into a;
    end if;
  end if;
  select * into pl from public.fokus_plans where id = a.plan_id;
  select ai_calls into used from public.fokus_usage where uid = auth.uid() and day = current_date;
  return jsonb_build_object('admin', public.fokus_is_admin(), 'live', coalesce(live,false),
    'ok', public.fokus_is_admin() or (a.status in ('trial','active') and (a.valid_until is null or a.valid_until > now())),
    'status', a.status, 'valid_until', a.valid_until, 'plan', a.plan_id, 'plan_name', pl.name, 'ai_per_day', pl.ai_per_day, 'ai_today', coalesce(used,0));
end $$;
-- Freischalten mit Probezeit (oder Paket) per Klick
create or replace function public.fokus_admin_approve(p_uid uuid, p_plan text default null, p_days int default null) returns void
language plpgsql security definer set search_path='' as $$
declare d int; p text;
begin
  if not public.fokus_is_admin() then raise exception 'nur für Admins'; end if;
  select (value#>>'{}')::int into d from public.fokus_settings where key='trial_days';
  select value#>>'{}' into p from public.fokus_settings where key='trial_plan';
  update public.fokus_access set plan_id=coalesce(p_plan,p), status='trial',
    valid_until=case when coalesce(p_days,d,0)>0 then now()+make_interval(days=>coalesce(p_days,d)) else null end, updated_at=now()
  where uid=p_uid;
end $$;
revoke all on function public.fokus_admin_approve(uuid,text,int) from public, anon;
grant execute on function public.fokus_admin_approve(uuid,text,int) to authenticated;

-- Preisseite (Dezember 2026)
-- Preisseite: aktive Pakete auch ohne Anmeldung lesbar, Pakete überarbeitet
drop policy if exists "fokus plans public" on public.fokus_plans;
create policy "fokus plans public" on public.fokus_plans for select to anon using (active);
insert into public.fokus_plans (id,name,description,price_cents,billing,period_days,ai_per_day,sort) values
 ('probe','Probezeit','Alles ausprobieren, ohne Zahlungsdaten. Bis zu 30 KI-Anfragen pro Tag.',0,'kostenlos',14,30,0),
 ('basis','Basis','Alle Funktionen: Tagesplan, Fokus-Timer, Buddy, Belohnungen, Partner-Modus. Bis zu 40 KI-Anfragen pro Tag. Monatlich kündbar.',699,'monat',31,40,1),
 ('basis-jahr','Basis Jahr','Wie Basis, aber 12 Monate für 59 €. Das sind 4,92 € im Monat, du sparst rund 30 %.',5900,'jahr',366,40,2),
 ('plus','Plus','Für alle, die viel mit dem Buddy arbeiten: bis zu 150 KI-Anfragen pro Tag, Fotos zu Aufgaben ohne Limit-Sorgen. Monatlich kündbar.',1199,'monat',31,150,3),
 ('plus-jahr','Plus Jahr','Wie Plus, aber 12 Monate für 99 €. Das sind 8,25 € im Monat, du sparst rund 30 %.',9900,'jahr',366,150,4)
on conflict (id) do update set name=excluded.name,description=excluded.description,price_cents=excluded.price_cents,billing=excluded.billing,ai_per_day=excluded.ai_per_day,sort=excluded.sort;

-- Push-Erinnerungen (Dezember 2026). hook_secret entsteht hier zufällig, die VAPID-Schlüssel legt fokus-push beim ersten Aufruf an.
-- Beides steht nur in der Datenbank (fokus_intern).
-- Push-Erinnerungen für Fluselo
create extension if not exists pg_cron;
create extension if not exists pg_net;
create table if not exists public.fokus_intern (k text primary key, v text not null);
alter table public.fokus_intern enable row level security;
revoke all on public.fokus_intern from anon, authenticated;
insert into public.fokus_intern values
 ('vapid_subject','https://fluselo.netlify.app'),('hook_secret',replace(gen_random_uuid()::text||gen_random_uuid()::text,'-',''))
on conflict (k) do nothing;

create table if not exists public.fokus_push_subs (
  id bigint generated always as identity primary key,
  uid uuid not null default auth.uid() references auth.users(id) on delete cascade,
  endpoint text not null unique, p256dh text not null, auth text not null,
  created_at timestamptz not null default now());
alter table public.fokus_push_subs enable row level security;
create policy "fokus push own" on public.fokus_push_subs for all to authenticated using (uid = (select auth.uid())) with check (uid = (select auth.uid()));
grant select, insert, update, delete on public.fokus_push_subs to authenticated;

create table if not exists public.fokus_reminders (
  uid uuid not null default auth.uid() references auth.users(id) on delete cascade,
  key text not null, at timestamptz not null, title text not null default '', body text not null default '',
  sent_at timestamptz, primary key (uid, key));
create index if not exists fokus_reminders_due on public.fokus_reminders (at) where sent_at is null;
alter table public.fokus_reminders enable row level security;
create policy "fokus reminders own" on public.fokus_reminders for all to authenticated using (uid = (select auth.uid())) with check (uid = (select auth.uid()));
grant select, insert, update, delete on public.fokus_reminders to authenticated;

-- Öffentlicher VAPID-Schlüssel für die App
create or replace function public.fokus_vapid_public() returns text language sql stable security definer set search_path = '' as $$ select v from public.fokus_intern where k='vapid_public' $$;
revoke all on function public.fokus_vapid_public() from public, anon;
grant execute on function public.fokus_vapid_public() to authenticated;

-- Jede Minute fällige Erinnerungen verschicken
create or replace function public.fokus_push_tick() returns void language plpgsql security definer set search_path = '' as $$
declare s text;
begin
  if not exists (select 1 from public.fokus_reminders where sent_at is null and at <= now() and at > now() - interval '30 minutes') then return; end if;
  select v into s from public.fokus_intern where k='hook_secret';
  perform net.http_post(url := 'https://lysvcbekyxsykoyhclse.supabase.co/functions/v1/fokus-push', headers := jsonb_build_object('Content-Type','application/json','x-hook-secret',s), body := '{}'::jsonb, timeout_milliseconds := 20000);
end $$;
revoke all on function public.fokus_push_tick() from public, anon, authenticated;
select cron.unschedule('fokus-push') where exists (select 1 from cron.job where jobname='fokus-push');
select cron.schedule('fokus-push', '* * * * *', 'select public.fokus_push_tick()');
grant select, insert, update on public.fokus_intern to service_role; grant select, insert, update, delete on public.fokus_reminders, public.fokus_push_subs to service_role;
grant usage on schema public to anon, authenticated; grant select, insert, update, delete on public.fokus_access, public.fokus_admins, public.fokus_cheers, public.fokus_consents, public.fokus_items, public.fokus_people, public.fokus_plans, public.fokus_settings, public.fokus_usage to authenticated; grant select on public.fokus_settings, public.fokus_plans to anon;

-- Gemeinsames Projekt mit DigiFit (Dezember 2026)
-- service_role braucht die Tabellen für die Server-Funktionen
grant select, insert, update, delete on public.fokus_access, public.fokus_admins, public.fokus_cheers, public.fokus_consents, public.fokus_items, public.fokus_people, public.fokus_plans, public.fokus_settings, public.fokus_usage to service_role;
-- Ohne Anmeldung nur Pakete und öffentliche Einstellungen
revoke all on public.fokus_access, public.fokus_admins, public.fokus_cheers, public.fokus_consents, public.fokus_items, public.fokus_people, public.fokus_usage, public.fokus_push_subs, public.fokus_reminders from anon;
revoke insert, update, delete, truncate, references, trigger on public.fokus_plans, public.fokus_settings from anon;

-- Partner-Fortschritt sehen nur Leute mit gültigem Fluselo-Zugang, nicht jedes DigiFit-Konto
create or replace function public.fokus_is_member() returns boolean language sql stable security definer set search_path='' as
$$ select public.fokus_is_admin() or exists(select 1 from public.fokus_access where uid = auth.uid() and status in ('trial','active') and (valid_until is null or valid_until > now())) $$;
revoke all on function public.fokus_is_member() from public, anon;
grant execute on function public.fokus_is_member() to authenticated;
drop policy if exists "fokus people read" on public.fokus_people;
create policy "fokus people read" on public.fokus_people for select to authenticated using (uid = (select auth.uid()) or (select public.fokus_is_member()));

drop policy if exists "fokus cheers send" on public.fokus_cheers;
create policy "fokus cheers send" on public.fokus_cheers for insert to authenticated with check (from_uid = (select auth.uid()) and (select public.fokus_is_member()) and length(data::text) < 2000);

-- Löschen in Fluselo entfernt nur Fluselo-Daten. Das Login bleibt, weil daran auch DigiFit hängt.
create or replace function public.fokus_delete_me() returns void language plpgsql security definer set search_path='' as $$
begin
  if auth.uid() is null then raise exception 'nicht angemeldet'; end if;
  delete from public.fokus_cheers where from_uid = auth.uid() or to_uid = auth.uid();
  delete from public.fokus_items where owner = auth.uid();
  delete from public.fokus_people where uid = auth.uid();
  delete from public.fokus_push_subs where uid = auth.uid();
  delete from public.fokus_reminders where uid = auth.uid();
  delete from public.fokus_consents where uid = auth.uid();
  delete from public.fokus_usage where uid = auth.uid();
  delete from public.fokus_access where uid = auth.uid();
  delete from public.fokus_admins where uid = auth.uid();
end $$;
revoke all on function public.fokus_delete_me() from public, anon;
grant execute on function public.fokus_delete_me() to authenticated;
