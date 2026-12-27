-- Prüft fokus_erinnern.sql in einer leeren, eigenen Datenbank, nie am echten Projekt:
--   createdb probe && psql -v ON_ERROR_STOP=1 -d probe -f supabase/test/erinnern.sql
\set QUIET 1
create role anon; create role authenticated; create role service_role bypassrls;
create schema auth; create schema net; create schema cron;
create table auth.users (id uuid primary key);
create function auth.uid() returns uuid language sql stable as $$ select nullif(current_setting('probe.uid', true), '')::uuid $$;
create table cron.job (jobid int, jobname text); create table cron.job_run_details (jobid int, start_time timestamptz);
create table net.rufe (url text, headers jsonb);
create function net.http_post(url text, headers jsonb, body jsonb, timeout_milliseconds int) returns bigint language sql as $$ insert into net.rufe values (url, headers) returning 1::bigint $$;
grant usage on schema public, auth to anon, authenticated, service_role;
create table public.fokus_intern (k text primary key, v text not null); insert into public.fokus_intern values ('hook_secret', 'x'), ('vapid_subject', 'https://fluselo.netlify.app');
-- Tabellen und Regeln wie in fokus_zugang.sql
create table public.fokus_push_subs (id bigint generated always as identity primary key, uid uuid not null default auth.uid() references auth.users(id) on delete cascade, endpoint text not null unique, p256dh text not null, auth text not null, created_at timestamptz not null default now());
create table public.fokus_reminders (uid uuid not null default auth.uid() references auth.users(id) on delete cascade, key text not null, at timestamptz not null, title text not null default '', body text not null default '', sent_at timestamptz, primary key (uid, key));
alter table public.fokus_push_subs enable row level security; alter table public.fokus_reminders enable row level security;
create policy a on public.fokus_push_subs for all to authenticated using (uid = (select auth.uid())) with check (uid = (select auth.uid()));
create policy b on public.fokus_reminders for all to authenticated using (uid = (select auth.uid())) with check (uid = (select auth.uid()));
grant select, insert, update, delete on public.fokus_push_subs, public.fokus_reminders to authenticated, service_role;
\ir ../fokus_erinnern.sql
\ir ../fokus_erinnern.sql

insert into auth.users values ('00000000-0000-0000-0000-00000000000a'), ('00000000-0000-0000-0000-00000000000b');
create function pruef(was text, ist text, soll text) returns void language plpgsql as $$ begin if ist is distinct from soll then raise exception '% : ist %, soll %', was, ist, soll; end if; raise notice '✓ %', was; end $$;
create function offen(u text default 'a') returns text language sql security definer as $$ select coalesce(string_agg(key, ',' order by key), '') from public.fokus_reminders where uid = ('00000000-0000-0000-0000-00000000000' || u)::uuid and sent_at is null $$;
create function e(k text, min numeric, t text default 'T', statt text default null) returns jsonb language sql stable as $$ select jsonb_build_object('key', k, 'at', now() + min * interval '1 minute', 'title', t, 'body', 'b', 'statt', statt) $$;
\o /dev/null
set probe.uid = '00000000-0000-0000-0000-00000000000a';

set role authenticated;
select pruef('ohne Gerät wird nichts gespeichert', fokus_erinnern(jsonb_build_array(e('t_a_2027-01-01', 5)))::text || offen(), '{"geraete": 0}');
select fokus_geraet_an('https://fcm.googleapis.com/1', 'p', 'a');
select pruef('mit Gerät schon', fokus_erinnern(jsonb_build_array(e('t_a_2027-01-01', 5), e('t_b_2027-01-01', -1), e('fokus_eins', 3)), 'eins')::text || offen(), '{"geraete": 1}fokus_eins,t_a_2027-01-01');
select fokus_erinnern(jsonb_build_array(e('fokus_zwei', 3), e('t_c_2027-01-01', 5)), 'zwei');
select pruef('Timer anderer Geräte bleibt, alte Aufgabe geht', offen(), 'fokus_eins,fokus_zwei,t_c_2027-01-01');
reset role; insert into fokus_reminders (uid, key, at) values (auth.uid(), 'partner_gruss', now()), (auth.uid(), 'test', now() + interval '1 minute'); set role authenticated;
select fokus_erinnern('[]', 'zwei'); select pruef('Test und Gruß bleiben', offen(), 'fokus_eins,partner_gruss,test');

-- Fälliges: verschickt wird genau einmal, auch wenn die Uhr des Handys nachgeht und es noch einmal eingetragen werden soll
reset role; delete from fokus_reminders; insert into fokus_reminders (uid, key, at, title, body) values (auth.uid(), 't_a_2027-01-01', now() - interval '1 second', 'T', 'b');
set role authenticated; select fokus_erinnern(jsonb_build_array(e('t_a_2027-01-01', -0.0166666666)));
select pruef('gerade Fälliges geht beim Abgleich nicht verloren', offen(), 't_a_2027-01-01');
set role service_role; select pruef('holen', (select string_agg(key, ',') from fokus_push_holen()), 't_a_2027-01-01'); select pruef('nicht zweimal', (select count(*)::text from fokus_push_holen()), '0');
set role authenticated; select fokus_erinnern(jsonb_build_array(e('t_a_2027-01-01', -0.0166666666), e('t_a_2027-01-01_j', 5, 'Jetzt', 't_a_2027-01-01'), e('t_n_2027-01-01_j', 5, 'Jetzt', 't_n_2027-01-01')));
select pruef('„Jetzt“ nur, wenn die erste Erinnerung nicht schon da war', offen(), 't_n_2027-01-01_j');
select fokus_erinnern(jsonb_build_array(e('t_a_2027-01-01', 30))); select pruef('neue Uhrzeit: wieder offen', offen(), 't_a_2027-01-01');

-- Zu spät: „In 5 Minuten“ verfällt nach einer halben Stunde, Frist und Gruß erst nach sechs
reset role; delete from fokus_reminders; insert into fokus_reminders (uid, key, at) select auth.uid(), k, now() - interval '2 hours' from unnest(array['t_a_2027-01-01', 't_a_2027-01-01_f', 'liste_2027-01-01_600', 'partner_gruss', 'wieder_1', 'test']) k;
select pruef('verpasst', (select string_agg(key, ',' order by key) from fokus_push_holen()), 'liste_2027-01-01_600,partner_gruss,t_a_2027-01-01_f,wieder_1');
-- Ein volles Konto bremst andere nicht aus
delete from fokus_reminders; insert into fokus_reminders (uid, key, at) select auth.uid(), 'k_' || i, now() - interval '9 minutes' from generate_series(1, 700) i; insert into fokus_reminders (uid, key, at) values ('00000000-0000-0000-0000-00000000000b', 't_b_2027-01-01', now());
select pruef('höchstens 20 je Konto', (select string_agg(n::text, ',' order by n) from (select count(*) n from fokus_push_holen() group by uid) x), '1,20');
do $$ begin insert into fokus_reminders (uid, key, at) select auth.uid(), 'v_' || i, now() from generate_series(1, 1500) i; raise exception 'Grenze fehlt'; exception when raise_exception then if sqlerrm <> 'zu viele Erinnerungen' then raise; end if; end $$;

-- Takt: ruft den Versand nur, wenn in dieser Minute etwas ansteht
delete from fokus_reminders; select fokus_push_tick(); select pruef('nichts zu tun', (select count(*)::text from net.rufe), '0');
insert into fokus_reminders (uid, key, at) values (auth.uid(), 'fokus_eins', now() + interval '70 seconds'); select fokus_push_tick(); select pruef('erst nächste Minute', (select count(*)::text from net.rufe), '0');
update fokus_reminders set at = now() + interval '30 seconds'; select fokus_push_tick(); select pruef('Timer in dieser Minute', (select count(*)::text from net.rufe), '1');

-- Konten auf demselben Gerät
set probe.uid = '00000000-0000-0000-0000-00000000000b'; set role authenticated;
select fokus_geraet_an('https://fcm.googleapis.com/1', 'falsch', 'a'); select pruef('fremde Anmeldung nur mit passendem Schlüssel', (select count(*)::text from fokus_push_subs), '0');
select fokus_geraet_an('https://fcm.googleapis.com/1', 'p', 'a'); reset role; select pruef('Gerät gehört dem neuen Konto', (select string_agg(right(uid::text, 1), '') from fokus_push_subs), 'b');
set probe.uid = '00000000-0000-0000-0000-00000000000a'; set role authenticated; select fokus_erinnern(null); select pruef('letztes Gerät weg: keine Titel bleiben liegen', offen(), '');
set role anon; do $$ begin perform fokus_erinnern('[]'); raise exception 'anon darf das'; exception when insufficient_privilege then null; end $$;
\o
\echo Alles in Ordnung
