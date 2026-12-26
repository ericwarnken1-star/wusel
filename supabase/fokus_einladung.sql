-- Partner per Einladungscode. Nach fokus_gemeinsam.sql ausführen, mehrfach ausführbar.
-- Vorher konnten alle freigeschalteten Nutzer einander sehen. Jetzt sieht dich nur, wer mit dir verbunden ist.

-- Verbindung: pro Person genau eine Zeile, immer paarweise. Nur die Funktionen unten schreiben hier.
create table if not exists public.fokus_pairs (
  uid uuid primary key references auth.users(id) on delete cascade,
  partner uuid not null unique references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(), check (uid <> partner));
-- Einladung: ein offener Code pro Person, einmal nutzbar, 7 Tage gültig
create table if not exists public.fokus_invites (
  uid uuid primary key references auth.users(id) on delete cascade,
  code text not null unique, expires_at timestamptz not null);
-- Fehlversuche, damit niemand Codes durchprobiert
create table if not exists public.fokus_invite_tries (
  uid uuid not null references auth.users(id) on delete cascade, at timestamptz not null default now());
create index if not exists fokus_invite_tries_uid on public.fokus_invite_tries(uid, at);
alter table public.fokus_pairs enable row level security;
alter table public.fokus_invites enable row level security;
alter table public.fokus_invite_tries enable row level security;
revoke all on public.fokus_pairs, public.fokus_invites, public.fokus_invite_tries from public, anon, authenticated;

create or replace function public.fokus_is_paired(p_other uuid) returns boolean
language sql stable security definer set search_path='' as $$
  select public.fokus_is_member() and exists(select 1 from public.fokus_pairs where uid=auth.uid() and partner=p_other)
$$;
create or replace function public.fokus_my_partner() returns uuid
language sql stable security definer set search_path='' as $$
  select partner from public.fokus_pairs where uid=auth.uid()
$$;

-- Code holen (offenen wiederverwenden) oder mit p_new einen neuen machen, der alte gilt dann nicht mehr
create or replace function public.fokus_invite_new(p_new boolean default false) returns jsonb
language plpgsql security definer set search_path='' as $$
declare me uuid := auth.uid(); r public.fokus_invites; b bytea; c text := '';
begin
  if me is null or not public.fokus_is_member() then raise exception 'no_access'; end if;
  if exists(select 1 from public.fokus_pairs where uid=me) then raise exception 'already_paired'; end if;
  if not p_new then
    select * into r from public.fokus_invites where uid=me and expires_at > now() + interval '1 hour';
  end if;
  if r.code is null then
    -- 8 Zeichen aus 32 gut lesbaren (ohne 0, 1, I, O): 40 zufällige Bit
    b := uuid_send(gen_random_uuid());
    for i in 0..7 loop c := c || substr('ABCDEFGHJKLMNPQRSTUVWXYZ23456789', 1+(get_byte(b, case when i<6 then i else i+4 end) & 31), 1); end loop;
    insert into public.fokus_invites(uid,code,expires_at) values (me,c,now()+interval '7 days')
      on conflict (uid) do update set code=excluded.code, expires_at=excluded.expires_at returning * into r;
  end if;
  return jsonb_build_object('code',r.code,'expires_at',r.expires_at);
end $$;
create or replace function public.fokus_invite_cancel() returns void
language sql security definer set search_path='' as $$ delete from public.fokus_invites where uid=auth.uid() $$;

-- Einlösen in zwei Schritten: erst den Namen zeigen (p_ok=false), dann verbinden (p_ok=true).
-- Antwortet mit einem Status statt mit einem Fehler, damit Fehlversuche gespeichert bleiben.
create or replace function public.fokus_invite_use(p_code text, p_ok boolean default false) returns jsonb
language plpgsql security definer set search_path='' as $$
declare me uuid := auth.uid(); o uuid; c text := upper(regexp_replace(coalesce(p_code,''),'[^A-Za-z0-9]','','g'));
begin
  if me is null or not public.fokus_is_member() then return jsonb_build_object('s','no_access'); end if;
  perform pg_advisory_xact_lock(hashtextextended('fokus_pairs',0));
  if exists(select 1 from public.fokus_pairs where uid=me) then return jsonb_build_object('s','already_paired'); end if;
  delete from public.fokus_invite_tries where at < now() - interval '1 day';
  if (select count(*) from public.fokus_invite_tries where uid=me and at > now() - interval '1 hour') >= 10 then return jsonb_build_object('s','slow_down'); end if;
  select uid into o from public.fokus_invites where code=c and expires_at > now();
  if o is null or exists(select 1 from public.fokus_pairs where uid=o) then
    insert into public.fokus_invite_tries(uid) values (me); return jsonb_build_object('s','invalid'); end if;
  if o=me then return jsonb_build_object('s','own'); end if;
  if p_ok then
    insert into public.fokus_pairs(uid,partner) values (me,o),(o,me);
    delete from public.fokus_invites where uid in (me,o);
  end if;
  return jsonb_build_object('s',case when p_ok then 'paired' else 'found' end,'uid',case when p_ok then o end,
    'name',(select left(data->>'name',24) from public.fokus_items where owner=o and id='profile'));
end $$;
-- Trennen geht jederzeit allein und gilt sofort für beide
create or replace function public.fokus_unpair() returns void
language sql security definer set search_path='' as $$ delete from public.fokus_pairs where auth.uid() in (uid,partner) $$;

-- Fortschritt und Aufmunterungen nur noch zwischen Verbundenen
drop policy if exists "fokus people read" on public.fokus_people;
create policy "fokus people read" on public.fokus_people for select to authenticated
  using (uid = (select auth.uid()) or public.fokus_is_paired(uid));
drop policy if exists "fokus cheers send" on public.fokus_cheers;
create policy "fokus cheers send" on public.fokus_cheers for insert to authenticated
  with check (from_uid = (select auth.uid()) and public.fokus_is_paired(to_uid) and length(data::text) < 2000);

revoke all on function public.fokus_is_paired(uuid), public.fokus_my_partner(), public.fokus_invite_new(boolean), public.fokus_invite_cancel(), public.fokus_invite_use(text,boolean), public.fokus_unpair() from public, anon;
grant execute on function public.fokus_is_paired(uuid), public.fokus_my_partner(), public.fokus_invite_new(boolean), public.fokus_invite_cancel(), public.fokus_invite_use(text,boolean), public.fokus_unpair() to authenticated;

-- „Fluselo-Daten löschen“ löst auch Verbindung und Einladung
create or replace function public.fokus_delete_me() returns void language plpgsql security definer set search_path='' as $$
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
  delete from public.fokus_usage where uid = auth.uid();
  delete from public.fokus_access where uid = auth.uid();
  delete from public.fokus_admins where uid = auth.uid();
end $$;
revoke all on function public.fokus_delete_me() from public, anon;
grant execute on function public.fokus_delete_me() to authenticated;
