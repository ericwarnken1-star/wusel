-- Support-Tickets (Dezember 2026). Nach fokus_erinnern.sql ausführen (braucht fokus_intern), mehrfach ausführbar.
-- App → fokus_ticket_neu / fokus_ticket_antwort → Tabellen → fokus_ticket_mail → Funktion fokus-support → Hinweis per E-Mail, ohne den Text des Tickets.
-- Die Tabellen selbst sind für niemanden direkt lesbar, alles läuft über die Funktionen hier.
create table if not exists public.fokus_tickets (
  id bigint generated always as identity primary key,
  uid uuid not null references auth.users(id) on delete cascade,
  thema text not null check (thema in ('fehler','konto','erinnerung','partner','idee','anderes')),
  geraet text not null default '' check (length(geraet) <= 200),
  status text not null default 'offen' check (status in ('offen','beantwortet','erledigt')),
  neu boolean not null default false, -- Antwort da, die Person hat sie noch nicht gesehen
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create table if not exists public.fokus_ticket_texte (
  id bigint generated always as identity primary key,
  ticket bigint not null references public.fokus_tickets(id) on delete cascade,
  team boolean not null default false,
  text text not null check (length(text) between 1 and 4000),
  dateien text[] not null default '{}' check (cardinality(dateien) <= 3), -- Pfade im Speicher „fokus-support“
  created_at timestamptz not null default now()
);
create index if not exists fokus_tickets_uid on public.fokus_tickets(uid);
create index if not exists fokus_ticket_texte_ticket on public.fokus_ticket_texte(ticket);
alter table public.fokus_tickets enable row level security;
alter table public.fokus_ticket_texte enable row level security;
revoke all on public.fokus_tickets, public.fokus_ticket_texte from public, anon, authenticated;
grant select on public.fokus_tickets to service_role;

/* Bilder und Videos: privater Speicher, je Konto ein Ordner. Erst hochladen, dann mit dem Ticket verknüpfen.
   Lesen können nur die Person selbst und Admins. Was zu keinem Ticket (mehr) gehört, räumt fokus-support jede Nacht weg, denn SQL darf im Speicher nicht löschen. */
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
  values ('fokus-support', 'fokus-support', false, 52428800, array['image/jpeg','image/png','image/webp','video/mp4','video/quicktime','video/webm'])
  on conflict (id) do update set public = false, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;
-- Platz für noch eine Datei? Höchstens 10 am Tag und 150 MB je Konto, damit niemand den Speicher füllt.
create or replace function public.fokus_support_platz() returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.fokus_access where uid = auth.uid())
    and (select count(*) filter (where o.created_at > now() - interval '1 day') < 10 and coalesce(sum((o.metadata->>'size')::bigint), 0) < 157286400
         from storage.objects o where o.bucket_id = 'fokus-support' and (storage.foldername(o.name))[1] = auth.uid()::text)
$$;
drop policy if exists "fokus support anlegen" on storage.objects;
create policy "fokus support anlegen" on storage.objects for insert to authenticated with check (bucket_id = 'fokus-support' and (storage.foldername(name))[1] = (select auth.uid())::text and public.fokus_support_platz());
drop policy if exists "fokus support lesen" on storage.objects;
create policy "fokus support lesen" on storage.objects for select to authenticated using (bucket_id = 'fokus-support' and ((storage.foldername(name))[1] = (select auth.uid())::text or (select public.fokus_is_admin())));
drop policy if exists "fokus support loeschen" on storage.objects;
create policy "fokus support loeschen" on storage.objects for delete to authenticated using (bucket_id = 'fokus-support' and (storage.foldername(name))[1] = (select auth.uid())::text);
-- Nur eigene Dateien, die es wirklich gibt
create or replace function public.fokus_support_dateien(p text[]) returns text[] language sql stable security definer set search_path = '' as $$
  select coalesce(array_agg(o.name order by array_position(p, o.name)), '{}') from storage.objects o
   where o.bucket_id = 'fokus-support' and o.name = any(p) and (storage.foldername(o.name))[1] = auth.uid()::text
$$;
create or replace function public.fokus_support_waisen() returns setof text language sql stable security definer set search_path = '' as $$
  select o.name from storage.objects o where o.bucket_id = 'fokus-support' and o.created_at < now() - interval '3 hours'
    and not exists (select 1 from public.fokus_ticket_texte x where o.name = any(x.dateien)) limit 1000
$$;

-- Ruft fokus-support. p_art: 'neu' (Mail an die Admins), 'antwort' (Mail an die Person) oder 'raeumen' (alte Dateien löschen, ohne Mail). Geht die Mail nicht raus, ist das Ticket trotzdem da.
create or replace function public.fokus_ticket_mail(p_ticket bigint, p_art text) returns void language plpgsql security definer set search_path = '' as $$
declare s text;
begin
  select v into s from public.fokus_intern where k = 'hook_secret';
  if s is null then return; end if;
  perform net.http_post(url := 'https://lysvcbekyxsykoyhclse.supabase.co/functions/v1/fokus-support', headers := jsonb_build_object('Content-Type', 'application/json', 'x-hook-secret', s), body := jsonb_build_object('ticket', p_ticket, 'art', p_art), timeout_milliseconds := 20000);
exception when others then raise warning 'fokus_ticket_mail: %', sqlerrm;
end $$;

-- Schreiben zählt mit: höchstens 5 neue Tickets und 30 Nachrichten in 24 Stunden je Konto
create or replace function public.fokus_ticket_bremse(p_neu boolean) returns void language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null then raise exception 'nicht angemeldet'; end if;
  -- Nur wer in Fluselo ein Konto hat, auch wartend oder pausiert. Reine DigiFit-Konten nicht.
  if not exists (select 1 from public.fokus_access where uid = auth.uid()) then raise exception 'kein Konto'; end if;
  perform pg_advisory_xact_lock(hashtextextended('fokus_ticket' || auth.uid()::text, 0));
  if p_neu and (select count(*) from public.fokus_tickets where uid = auth.uid() and created_at > now() - interval '1 day') >= 5
    or (select count(*) from public.fokus_ticket_texte x join public.fokus_tickets t on t.id = x.ticket where t.uid = auth.uid() and not x.team and x.created_at > now() - interval '1 day') >= 30
  then raise exception 'zu viele'; end if;
end $$;

create or replace function public.fokus_ticket_neu(p_thema text, p_text text, p_geraet text default '', p_dateien text[] default '{}') returns bigint language plpgsql security definer set search_path = '' as $$
declare n bigint;
begin
  perform public.fokus_ticket_bremse(true);
  insert into public.fokus_tickets (uid, thema, geraet) values (auth.uid(), p_thema, left(coalesce(p_geraet, ''), 200)) returning id into n;
  insert into public.fokus_ticket_texte (ticket, text, dateien) values (n, left(btrim(p_text), 4000), public.fokus_support_dateien(p_dateien));
  perform public.fokus_ticket_mail(n, 'neu');
  return n;
end $$;

-- Nachfrage der Person zum eigenen Ticket. Ein erledigtes geht damit wieder auf.
create or replace function public.fokus_ticket_antwort(p_id bigint, p_text text, p_dateien text[] default '{}') returns void language plpgsql security definer set search_path = '' as $$
declare alt text;
begin
  perform public.fokus_ticket_bremse(false);
  select status into alt from public.fokus_tickets where id = p_id and uid = auth.uid() for update;
  if not found then raise exception 'nicht gefunden'; end if;
  insert into public.fokus_ticket_texte (ticket, text, dateien) values (p_id, left(btrim(p_text), 4000), public.fokus_support_dateien(p_dateien));
  update public.fokus_tickets set status = 'offen', neu = false, updated_at = now() where id = p_id;
  if alt <> 'offen' then perform public.fokus_ticket_mail(p_id, 'neu'); end if;
end $$;

create or replace function public.fokus_ticket_liste(p_admin boolean) returns jsonb language sql stable security definer set search_path = '' as $$
  select coalesce(jsonb_agg(jsonb_build_object('id', t.id, 'thema', t.thema, 'geraet', t.geraet, 'status', t.status, 'neu', t.neu, 'at', t.created_at, 'upd', t.updated_at,
      'texte', (select jsonb_agg(jsonb_build_object('team', x.team, 'text', x.text, 'dateien', x.dateien, 'at', x.created_at) order by x.id) from public.fokus_ticket_texte x where x.ticket = t.id))
      || case when p_admin then jsonb_build_object('email', (select u.email from auth.users u where u.id = t.uid)) else '{}'::jsonb end
    order by (t.status = 'offen') desc, t.updated_at desc), '[]'::jsonb)
  from (select * from public.fokus_tickets where p_admin or uid = auth.uid() order by (status = 'offen') desc, updated_at desc limit 200) t
$$;
create or replace function public.fokus_tickets_mein() returns jsonb language sql stable security definer set search_path = '' as $$ select public.fokus_ticket_liste(false) $$;
create or replace function public.fokus_ticket_gelesen(p_id bigint) returns void language sql security definer set search_path = '' as $$
  update public.fokus_tickets set neu = false where id = p_id and uid = auth.uid() $$;
create or replace function public.fokus_ticket_weg(p_id bigint) returns void language sql security definer set search_path = '' as $$
  delete from public.fokus_tickets where id = p_id and uid = auth.uid() $$;

-- Verwaltung
create or replace function public.fokus_admin_tickets() returns jsonb language plpgsql stable security definer set search_path = '' as $$
begin
  if not public.fokus_is_admin() then raise exception 'nur für Admins'; end if;
  return public.fokus_ticket_liste(true);
end $$;
-- p_text leer: nur den Status ändern
create or replace function public.fokus_admin_ticket(p_id bigint, p_text text, p_status text) returns void language plpgsql security definer set search_path = '' as $$
declare t text := btrim(coalesce(p_text, ''));
begin
  if not public.fokus_is_admin() then raise exception 'nur für Admins'; end if;
  update public.fokus_tickets set status = p_status, neu = neu or t <> '', updated_at = now() where id = p_id;
  if not found then raise exception 'nicht gefunden'; end if;
  if t <> '' then
    insert into public.fokus_ticket_texte (ticket, team, text) values (p_id, true, left(t, 4000));
    perform public.fokus_ticket_mail(p_id, 'antwort');
  end if;
end $$;

-- „Nur Fluselo löschen“ (fokus_delete_me) nimmt die Tickets mit. Als Trigger, damit fokus_delete_me nicht noch eine Fassung braucht.
create or replace function public.fokus_tickets_mitloeschen() returns trigger language plpgsql security definer set search_path = '' as $$
begin delete from public.fokus_tickets where uid = old.uid; return old; end $$;
drop trigger if exists fokus_tickets_mitloeschen on public.fokus_access;
create trigger fokus_tickets_mitloeschen after delete on public.fokus_access for each row execute function public.fokus_tickets_mitloeschen();

revoke all on function public.fokus_ticket_mail(bigint, text), public.fokus_ticket_bremse(boolean), public.fokus_ticket_liste(boolean), public.fokus_tickets_mitloeschen(), public.fokus_support_dateien(text[]), public.fokus_support_waisen() from public, anon, authenticated;
grant execute on function public.fokus_support_waisen() to service_role;
revoke all on function public.fokus_support_platz() from public, anon;
grant execute on function public.fokus_support_platz() to authenticated;
revoke all on function public.fokus_ticket_neu(text, text, text, text[]), public.fokus_ticket_antwort(bigint, text, text[]), public.fokus_tickets_mein(), public.fokus_ticket_gelesen(bigint), public.fokus_ticket_weg(bigint), public.fokus_admin_tickets(), public.fokus_admin_ticket(bigint, text, text) from public, anon;
grant execute on function public.fokus_ticket_neu(text, text, text, text[]), public.fokus_ticket_antwort(bigint, text, text[]), public.fokus_tickets_mein(), public.fokus_ticket_gelesen(bigint), public.fokus_ticket_weg(bigint), public.fokus_admin_tickets(), public.fokus_admin_ticket(bigint, text, text) to authenticated;

-- Jede Nacht: Beantwortetes und Erledigtes 90 Tage nach der letzten Änderung löschen, danach Dateien ohne Ticket. So steht es auch in der Datenschutzerklärung.
select cron.schedule('fokus-tickets-aufraeumen', '23 3 * * *', $$delete from public.fokus_tickets where status <> 'offen' and updated_at < now() - interval '90 days'; select public.fokus_ticket_mail(0, 'raeumen')$$);
