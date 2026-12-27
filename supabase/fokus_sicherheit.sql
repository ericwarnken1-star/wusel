-- Sicherheit (Dezember 2026). Nach allen anderen fokus_*.sql ausführen, mehrfach ausführbar.

-- 1. KI-Anfragen (Edge Function fokus-ai): Zugang prüfen und zählen in einem Schritt.
-- Vorher wurde erst gelesen und dann geschrieben. Viele Anfragen gleichzeitig kamen so am Tageslimit vorbei.
-- 'ok', 'ki' (Konto ohne KI), 'zustimmung' (fehlt) oder 'limit' (Tageslimit erreicht)
create or replace function public.fokus_ki_nehmen(p_uid uuid) returns text language plpgsql security definer set search_path='' as $$
declare lim int; n int;
begin
  if not public.fokus_ki_ok(p_uid) then return 'ki'; end if;
  if not exists(select 1 from public.fokus_admins where uid=p_uid) then
    if not exists(select 1 from public.fokus_consents where uid=p_uid and kind='ki') then return 'zustimmung'; end if;
    select p.ai_per_day into lim from public.fokus_access a join public.fokus_plans p on p.id=a.plan_id where a.uid=p_uid;
  end if;
  insert into public.fokus_usage as u (uid,day,ai_calls) values (p_uid,current_date,1)
    on conflict (uid,day) do update set ai_calls=u.ai_calls+1 where lim is null or u.ai_calls<lim
    returning u.ai_calls into n;
  return case when n is null then 'limit' else 'ok' end;
end $$;
revoke all on function public.fokus_ki_nehmen(uuid) from public, anon, authenticated;
grant execute on function public.fokus_ki_nehmen(uuid) to service_role;

-- 2. „Fluselo-Daten löschen“: Inhalte sind sofort weg. Drei Dinge lassen sich damit aber nicht mehr zurücksetzen:
-- der KI-Zähler von heute, eine Sperre durch die Verwaltung und eine schon genutzte Probezeit.
-- Ein laufendes Abo wird beendet, sonst würde Stripe weiter abbuchen, ohne dass es hier noch jemand zuordnen kann.
create or replace function public.fokus_delete_me() returns void language plpgsql security definer set search_path='' as $$
declare a public.fokus_access;
begin
  if auth.uid() is null then raise exception 'nicht angemeldet'; end if;
  delete from public.fokus_pairs where auth.uid() in (uid, partner);
  delete from public.fokus_invites where uid = auth.uid();
  delete from public.fokus_invite_tries where uid = auth.uid();
  delete from public.fokus_shared where creator = auth.uid();
  update public.fokus_shared set partner = null where partner = auth.uid();
  delete from public.fokus_cheers where from_uid = auth.uid() or to_uid = auth.uid();
  delete from public.fokus_items where owner = auth.uid();
  delete from public.fokus_people where uid = auth.uid();
  delete from public.fokus_push_subs where uid = auth.uid();
  delete from public.fokus_reminders where uid = auth.uid();
  delete from public.fokus_consents where uid = auth.uid();
  delete from public.fokus_cal where uid = auth.uid();
  update public.fokus_reports set uid = null where uid = auth.uid(); -- wie in der Datenschutzerklärung: bleibt ohne Bezug zum Konto
  delete from public.fokus_usage where uid = auth.uid() and day < current_date;
  delete from public.fokus_access where uid = auth.uid() returning * into a;
  delete from public.fokus_admins where uid = auth.uid();
  if a.stripe_subscription is not null and a.status <> 'ended' then
    -- Warteliste aus dem gemeinsamen Projekt mit DigiFit, die auch „Konto löschen“ benutzt. stripe-worker arbeitet sie alle 10 Minuten ab.
    insert into private.stripe_tasks (action, subscription_id, note) values ('cancel_now', a.stripe_subscription, 'Fluselo-Daten geloescht');
  end if;
  if a.status = 'paused' then
    insert into public.fokus_access(uid, status) values (a.uid, 'paused');
  elsif a.status in ('trial','active','ended') and a.plan_id is distinct from 'gratis' then
    insert into public.fokus_access(uid, status, valid_until) values (a.uid, 'ended', now());
  end if;
end $$;
revoke all on function public.fokus_delete_me() from public, anon;
grant execute on function public.fokus_delete_me() to authenticated;

-- 3. Größengrenzen, damit ein einzelnes Konto nicht die gemeinsame Datenbank füllen kann.
-- Der größte echte Eintrag ist eine Aufgabe mit 60 Schritten, das sind rund 8000 Zeichen.
alter table public.fokus_items drop constraint if exists fokus_items_groesse;
alter table public.fokus_items add constraint fokus_items_groesse check (length(id) <= 64 and length(data::text) <= 64000) not valid;
create or replace function public.fokus_items_anzahl() returns trigger language plpgsql security definer set search_path='' as $$
begin
  if (select count(*) from public.fokus_items where owner=new.owner) >= 20000
    and not exists(select 1 from public.fokus_items where owner=new.owner and id=new.id) then raise exception 'too_many'; end if;
  return new;
end $$;
drop trigger if exists fokus_items_anzahl on public.fokus_items;
create trigger fokus_items_anzahl before insert on public.fokus_items for each row execute function public.fokus_items_anzahl();

-- 4. Live-Abgleich zwischen den eigenen Geräten über einen privaten Kanal je Konto.
-- Vorher lief das über die Veröffentlichung „supabase_realtime“. Beim Löschen prüft Supabase dort keine Zugriffsregeln,
-- deshalb bekam jede angemeldete App Konto-Kennung und Eintrags-Kennung mit (nie Inhalte). Jetzt geht nur ein leeres „Es gibt Neues“ raus.
create or replace function public.fokus_items_melden() returns trigger language plpgsql security definer set search_path='' as $$
declare o uuid;
begin
  for o in select distinct owner from zeilen loop
    perform realtime.send('{}'::jsonb, 'neu', 'fokus:'||o::text, true);
  end loop;
  return null;
end $$;
drop trigger if exists fokus_items_neu on public.fokus_items;
create trigger fokus_items_neu after insert on public.fokus_items referencing new table as zeilen for each statement execute function public.fokus_items_melden();
drop trigger if exists fokus_items_anders on public.fokus_items;
create trigger fokus_items_anders after update on public.fokus_items referencing new table as zeilen for each statement execute function public.fokus_items_melden();
drop trigger if exists fokus_items_weg on public.fokus_items;
create trigger fokus_items_weg after delete on public.fokus_items referencing old table as zeilen for each statement execute function public.fokus_items_melden();
revoke all on function public.fokus_items_anzahl(), public.fokus_items_melden() from public, anon, authenticated;

-- Zuhören darf man nur im eigenen Kanal, senden darf niemand (dafür gibt es keine Regel)
drop policy if exists "fokus eigener kanal" on realtime.messages;
create policy "fokus eigener kanal" on realtime.messages for select to authenticated
  using (extension = 'broadcast' and (select realtime.topic()) = 'fokus:'||(select auth.uid())::text);

-- Ältere App-Fassungen fragen ohnehin alle 30 Sekunden und beim Öffnen nach
do $$ begin
  if exists(select 1 from pg_publication_tables where pubname='supabase_realtime' and schemaname='public' and tablename='fokus_items') then
    alter publication supabase_realtime drop table public.fokus_items;
  end if;
end $$;
