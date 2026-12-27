-- Erinnerungen zuverlässig (Dezember 2026). Nach fokus_zugang.sql ausführen, mehrfach ausführen schadet nicht.
-- App → fokus_erinnern (Abgleich in einem Schritt) → fokus_reminders → fokus_push_tick (jede Minute) → Funktion fokus-push → fokus_push_holen

alter table public.fokus_reminders add column if not exists versuche smallint not null default 0;

-- Grenzen, damit ein Konto die Tabellen nicht füllen und andere nicht ausbremsen kann
alter table public.fokus_reminders drop constraint if exists fokus_reminders_laenge;
alter table public.fokus_reminders add constraint fokus_reminders_laenge check (length(key) <= 100 and length(title) <= 300 and length(body) <= 600);
alter table public.fokus_push_subs drop constraint if exists fokus_push_subs_laenge;
alter table public.fokus_push_subs add constraint fokus_push_subs_laenge check (length(endpoint) <= 1500 and length(p256dh) <= 200 and length(auth) <= 100);
create or replace function public.fokus_rem_grenze() returns trigger language plpgsql security definer set search_path = '' as $$
begin
  if exists (select 1 from (select distinct uid from neu) n where (select count(*) from public.fokus_reminders r where r.uid = n.uid) > 2000) then
    raise exception 'zu viele Erinnerungen';
  end if;
  return null;
end $$;
revoke all on function public.fokus_rem_grenze() from public, anon, authenticated;
drop trigger if exists fokus_rem_grenze on public.fokus_reminders;
create trigger fokus_rem_grenze after insert on public.fokus_reminders referencing new table as neu for each statement execute function public.fokus_rem_grenze();

-- So lange darf eine Erinnerung zu spät kommen. „In 5 Minuten“ ist nach einer halben Stunde sinnlos, eine Frist oder ein Gruß nicht.
create or replace function public.fokus_push_frist(p_key text) returns interval language sql immutable set search_path = '' as
$$ select case when p_key ~ '(^(liste|wieder|partner)_|_f$)' then interval '6 hours' else interval '30 minutes' end $$;

-- Dieses Gerät anmelden. Der Browser hat je Gerät nur eine Anmeldung: Wer sie vorweist, übernimmt sie, auch von einem anderen Konto.
create or replace function public.fokus_geraet_an(p_endpoint text, p_p256dh text, p_auth text) returns void language plpgsql security definer set search_path = '' as $$
declare ich uuid := auth.uid();
begin
  if ich is null then raise exception 'nicht angemeldet'; end if;
  if p_endpoint !~ '^https://' then raise exception 'ungültig'; end if;
  delete from public.fokus_push_subs where endpoint = p_endpoint and uid <> ich and p256dh = p_p256dh and auth = p_auth;
  insert into public.fokus_push_subs (uid, endpoint, p256dh, auth) values (ich, p_endpoint, p_p256dh, p_auth)
    on conflict (endpoint) do update set p256dh = excluded.p256dh, auth = excluded.auth where fokus_push_subs.uid = ich;
  -- Höchstens zehn Geräte je Konto, die ältesten fallen raus
  delete from public.fokus_push_subs where uid = ich and id not in (select id from public.fokus_push_subs where uid = ich order by id desc limit 10);
end $$;
revoke all on function public.fokus_geraet_an(text, text, text) from public, anon;
grant execute on function public.fokus_geraet_an(text, text, text) to authenticated;

/* Abgleich: p_liste ist alles, was die App gerade geplant hat, [{key, at, title, body, statt}], auch schon Fälliges.
   - Schon Verschicktes kommt nicht noch einmal. Ob etwas in der Zukunft liegt, entscheidet die Uhr des Servers, nicht die des Handys.
   - statt: nur eintragen, wenn die dort genannte Erinnerung nicht schon verschickt wurde.
   - Timer anderer Geräte (fokus_…), Tests und Grüße vom Partner bleiben unberührt.
   - Bekommt kein Gerät mehr Erinnerungen, bleiben auch keine Aufgabentitel liegen. p_liste null = nur das prüfen.
   Antwort: {geraete: Anzahl der Geräte mit Erinnerungen} */
create or replace function public.fokus_erinnern(p_liste jsonb, p_geraet text default '') returns jsonb language plpgsql security invoker set search_path = '' as $$
declare ich uuid := auth.uid(); n int;
begin
  if ich is null then raise exception 'nicht angemeldet'; end if;
  if jsonb_array_length(coalesce(p_liste, '[]')) > 800 then raise exception 'zu viele'; end if;
  perform pg_advisory_xact_lock(hashtextextended('fokus_erinnern' || ich::text, 0));
  select count(*) into n from public.fokus_push_subs where uid = ich;
  if n = 0 then delete from public.fokus_reminders where uid = ich and sent_at is null; end if;
  if n = 0 or p_liste is null then return jsonb_build_object('geraete', n); end if;

  delete from public.fokus_reminders r where r.uid = ich and r.sent_at is null
    and r.key <> 'test' and r.key !~ '^partner_' and (r.key !~ '^fokus_' or r.key = 'fokus_' || coalesce(p_geraet, ''))
    and r.key not in (select x.key from jsonb_to_recordset(p_liste) x(key text) where x.key is not null);

  insert into public.fokus_reminders as r (uid, key, at, title, body)
  select ich, x.key, x.at, left(coalesce(x.title, ''), 120), left(coalesce(x.body, ''), 300)
    from (select distinct on (y.key) y.* from jsonb_to_recordset(p_liste) y(key text, at timestamptz, title text, body text, statt text) order by y.key, y.at) x
   where x.key ~ '^[A-Za-z0-9_-]{3,80}$' and x.key !~ '^partner_' and x.at > now() and x.at < now() + interval '2 years'
     and (x.statt is null or not exists (select 1 from public.fokus_reminders s where s.uid = ich and s.key = x.statt and s.sent_at is not null))
  on conflict (uid, key) do update set at = excluded.at, title = excluded.title, body = excluded.body, sent_at = null, versuche = 0
   where (r.at, r.title, r.body) is distinct from (excluded.at, excluded.title, excluded.body) and (r.sent_at is null or r.at <> excluded.at);
  return jsonb_build_object('geraete', n);
end $$;
revoke all on function public.fokus_erinnern(jsonb, text) from public, anon;
grant execute on function public.fokus_erinnern(jsonb, text) to authenticated;

-- Fälliges in einem Schritt holen und als verschickt markieren: Auch zwei Läufe gleichzeitig schicken nichts doppelt. Höchstens 20 je Konto und Lauf.
create or replace function public.fokus_push_holen() returns setof public.fokus_reminders language sql volatile security definer set search_path = '' as $$
  update public.fokus_reminders r set sent_at = now(), versuche = r.versuche + 1
   from (select b.uid, b.key from public.fokus_reminders b
          join (select f.uid, f.key, f.at, row_number() over (partition by f.uid order by f.at) nr from public.fokus_reminders f
                 where f.sent_at is null and f.versuche < 12 and f.at <= now() and f.at > now() - public.fokus_push_frist(f.key)) d
            on d.uid = b.uid and d.key = b.key and d.nr <= 20
         order by b.at limit 500 for update of b skip locked) w
  where r.uid = w.uid and r.key = w.key and r.sent_at is null
  returning r.*;
$$;
revoke all on function public.fokus_push_holen() from public, anon, authenticated;
grant execute on function public.fokus_push_holen() to service_role;

-- Jede Minute: Gibt es etwas, das fällig ist oder noch in dieser Minute fällig wird (Timer enden selten genau zur vollen Minute)?
create or replace function public.fokus_push_tick() returns void language plpgsql security definer set search_path = '' as $$
declare s text;
begin
  -- Einmal in der Nacht aufräumen: alte Erinnerungen mit Aufgabentiteln und das Protokoll dieses Auftrags
  if to_char(now(), 'HH24:MI') = '03:11' then
    begin
      delete from public.fokus_reminders where at < now() - interval '3 days';
      delete from cron.job_run_details where start_time < now() - interval '3 days' and jobid in (select jobid from cron.job where jobname = 'fokus-push');
    exception when others then raise warning 'fokus_push_tick aufräumen: %', sqlerrm; end;
  end if;
  if not exists (select 1 from public.fokus_reminders where sent_at is null and versuche < 12 and at <= now() + interval '55 seconds' and at > now() - public.fokus_push_frist(key)) then return; end if;
  select v into s from public.fokus_intern where k = 'hook_secret';
  perform net.http_post(url := 'https://lysvcbekyxsykoyhclse.supabase.co/functions/v1/fokus-push', headers := jsonb_build_object('Content-Type', 'application/json', 'x-hook-secret', s), body := '{}'::jsonb, timeout_milliseconds := 20000);
end $$;
revoke all on function public.fokus_push_tick() from public, anon, authenticated;

-- Absender-Adresse für die Push-Dienste: die neue Seite
update public.fokus_intern set v = 'https://fluselo.pages.dev' where k = 'vapid_subject' and v = 'https://fluselo.netlify.app';
