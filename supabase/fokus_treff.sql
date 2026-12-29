-- Zusammen auf dem Globus (Dezember 2026). Nach fokus_partner.sql und fokus_sicherheit.sql ausführen, mehrfach ausführbar.
-- Grundsatz: Niemand ist dabei, der es nicht selbst eingeschaltet hat. Wer mitmacht, ist ein Tier mit Spitznamen aus einer festen Liste.
-- Es gibt keinen freien Text: Spitznamen und Grüße sind Nummern, die Wörter dazu stehen in wusel-app/treff.js.
-- Kein Konto erfährt die Kennung eines anderen. Die Tabellen liest niemand direkt, alles läuft über die Funktionen unten.

create table if not exists public.fokus_treff (
  uid uuid primary key references auth.users(id) on delete cascade,
  wie smallint not null check (wie between 0 and 15),        -- Eigenschaft, z. B. „Mutig“
  tier smallint not null check (tier between 0 and 11),      -- Tier, z. B. „Otter“
  ort text not null check (ort in ('berlin','paris','newyork','rio','kairo','tokio','sydney')), -- ausgesuchte Stadt auf dem Globus, nicht der Wohnort
  liga boolean not null default false,                       -- beim Wochenziel dabei
  still boolean not null default false,                      -- gerade unsichtbar
  bis timestamptz, fokus boolean not null default false,     -- anwesend bis, Timer läuft
  seit timestamptz not null default now()
);
create index if not exists fokus_treff_bis on public.fokus_treff(bis);
create table if not exists public.fokus_treff_tage (
  uid uuid not null references public.fokus_treff(uid) on delete cascade,
  tag date not null, ort text not null, n smallint not null check (n between 0 and 40),
  primary key (uid, tag)
);
create index if not exists fokus_treff_tage_tag on public.fokus_treff_tage(tag);
create table if not exists public.fokus_treff_gruesse (
  id bigint generated always as identity primary key,
  uid uuid not null references public.fokus_treff(uid) on delete cascade,
  ort text not null, nr smallint not null check (nr between 0 and 5), at timestamptz not null default now()
);
create index if not exists fokus_treff_gruesse_ort on public.fokus_treff_gruesse(ort, at);
create index if not exists fokus_treff_gruesse_uid on public.fokus_treff_gruesse(uid, at);
alter table public.fokus_treff enable row level security;
alter table public.fokus_treff_tage enable row level security;
alter table public.fokus_treff_gruesse enable row level security;
revoke all on public.fokus_treff, public.fokus_treff_tage, public.fokus_treff_gruesse from public, anon, authenticated;

create or replace function public.fokus_treff_heute() returns date language sql stable set search_path='' as
$$ select (now() at time zone 'Europe/Berlin')::date $$;

-- Alles für die Ansicht in einem Aufruf. Wer nicht mitmacht, sieht auch niemanden: {"ich":null}
create or replace function public.fokus_treff_stand() returns jsonb
language plpgsql stable security definer set search_path='' as $$
declare me uuid := auth.uid(); r public.fokus_treff; mo date := date_trunc('week', public.fokus_treff_heute())::date;
begin
  if me is null or not public.fokus_is_member() then raise exception 'no_access'; end if;
  select * into r from public.fokus_treff where uid=me;
  if not found then return jsonb_build_object('ich',null); end if;
  return jsonb_build_object(
    'ich', jsonb_build_object('w',r.wie,'t',r.tier,'ort',r.ort,'liga',r.liga,'still',r.still),
    'hier', coalesce((select jsonb_agg(jsonb_build_object('w',x.wie,'t',x.tier,'f',x.fokus,'du',x.uid=me) order by x.uid=me desc, x.fokus desc, x.wie, x.tier)
      from (select * from public.fokus_treff where ort=r.ort and bis>now() and not still order by uid=me desc, fokus desc, wie, tier limit 24) x),'[]'),
    'orte', coalesce((select jsonb_object_agg(o.ort, jsonb_build_object('n',o.n,'f',o.f,'wer',o.wer)) from (
      select ort, count(*) n, count(*) filter (where fokus) f, to_jsonb((array_agg(jsonb_build_array(wie,tier) order by fokus desc, wie, tier))[1:3]) wer
      from public.fokus_treff where bis>now() and not still group by ort) o),'{}'),
    'gruesse', coalesce((select jsonb_agg(jsonb_build_object('id',g.id,'w',g.wie,'t',g.tier,'nr',g.nr,'vor',g.vor,'du',g.du) order by g.id desc) from (
      select g.id, t.wie, t.tier, g.nr, floor(extract(epoch from now()-g.at))::int vor, g.uid=me du
      from public.fokus_treff_gruesse g join public.fokus_treff t on t.uid=g.uid
      where g.ort=r.ort and g.at > now() - interval '15 minutes' and (not t.still or t.uid=me) order by g.id desc limit 5) g),'[]'),
    -- Rangliste nur als Summe je Stadt, nie je Person. Sehen kann sie, wer selbst mitzählt.
    'woche', case when r.liga then jsonb_build_object(
      'dein', (select coalesce(sum(n),0) from public.fokus_treff_tage where uid=me and tag>=mo),
      'orte', coalesce((select jsonb_object_agg(o.ort,o.n) from (select ort, sum(n) n from public.fokus_treff_tage where tag>=mo group by ort having sum(n)>0) o),'{}')) end);
end $$;

-- Mitmachen oder etwas ändern. Beim ersten Mal wird die Zustimmung festgehalten.
create or replace function public.fokus_treff_an(p_wie int, p_tier int, p_ort text, p_liga boolean default false, p_still boolean default false) returns jsonb
language plpgsql security definer set search_path='' as $$
declare me uuid := auth.uid();
begin
  if me is null or not public.fokus_is_member() then raise exception 'no_access'; end if;
  insert into public.fokus_treff(uid,wie,tier,ort,liga,still) values (me,p_wie,p_tier,p_ort,coalesce(p_liga,false),coalesce(p_still,false))
    on conflict (uid) do update set wie=excluded.wie, tier=excluded.tier, ort=excluded.ort, liga=excluded.liga, still=excluded.still;
  if not coalesce(p_liga,false) then delete from public.fokus_treff_tage where uid=me; end if;
  insert into public.fokus_consents(uid,kind,version) values (me,'treff','2026-12-28') on conflict do nothing;
  return public.fokus_treff_stand();
end $$;

-- Aussteigen: alles sofort weg, auch der Beitrag zum Wochenziel
create or replace function public.fokus_treff_aus() returns void language sql security definer set search_path='' as $$
  delete from public.fokus_treff where uid=auth.uid();
  delete from public.fokus_consents where uid=auth.uid() and kind='treff';
$$;

-- „Ich bin da“ für p_min Minuten, 0 = weg. Wer nur schaut, überschreibt keinen laufenden Timer von einem anderen Gerät.
create or replace function public.fokus_treff_da(p_fokus boolean, p_min int) returns jsonb
language plpgsql security definer set search_path='' as $$
begin
  if auth.uid() is null or not public.fokus_is_member() then raise exception 'no_access'; end if;
  update public.fokus_treff set fokus = p_fokus and p_min>0, bis = case when p_min>0 then now()+make_interval(mins=>least(p_min,180)) end
    where uid=auth.uid() and (p_fokus or not (fokus and coalesce(bis>now(),false)));
  return public.fokus_treff_stand();
end $$;

-- Gruß an alle in derselben Stadt. Nur wer selbst sichtbar da ist, und nicht im Sekundentakt.
create or replace function public.fokus_treff_gruss(p_nr int) returns text
language plpgsql security definer set search_path='' as $$
declare me uuid := auth.uid(); r public.fokus_treff;
begin
  if me is null or not public.fokus_is_member() then raise exception 'no_access'; end if;
  select * into r from public.fokus_treff where uid=me for update;
  if not found or r.still or r.bis is null or r.bis<=now() then return 'nicht_da'; end if;
  delete from public.fokus_treff_gruesse where at < now() - interval '1 hour';
  if exists(select 1 from public.fokus_treff_gruesse where uid=me and at > now() - interval '15 seconds')
    or (select count(*) from public.fokus_treff_gruesse where uid=me) >= 20 then return 'langsam'; end if;
  insert into public.fokus_treff_gruesse(uid,ort,nr) values (me,r.ort,p_nr);
  return 'ok';
end $$;

-- Geschaffte Schritte eines Tages als Gesamtzahl, damit doppeltes Senden nichts doppelt zählt. Höchstens 40 am Tag.
create or replace function public.fokus_treff_tag(p_tag date, p_n int) returns void
language plpgsql security definer set search_path='' as $$
declare me uuid := auth.uid(); h date := public.fokus_treff_heute(); r public.fokus_treff;
begin
  if me is null or not public.fokus_is_member() then raise exception 'no_access'; end if;
  select * into r from public.fokus_treff where uid=me and liga;
  if not found or p_tag is null or p_tag < h-1 or p_tag > h+1 then return; end if;
  delete from public.fokus_treff_tage where tag < h-14;
  insert into public.fokus_treff_tage as t (uid,tag,ort,n) values (me,p_tag,r.ort,least(40,greatest(0,coalesce(p_n,0))))
    on conflict (uid,tag) do update set n=excluded.n;
end $$;

-- „Fluselo-Daten löschen“ nimmt auch das mit
create or replace function public.fokus_treff_weg() returns trigger language plpgsql security definer set search_path='' as
$$ begin delete from public.fokus_treff where uid=old.uid; return old; end $$;
drop trigger if exists fokus_treff_weg on public.fokus_access;
create trigger fokus_treff_weg after delete on public.fokus_access for each row execute function public.fokus_treff_weg();

revoke all on function public.fokus_treff_heute(), public.fokus_treff_weg() from public, anon, authenticated;
revoke all on function public.fokus_treff_stand(), public.fokus_treff_an(int,int,text,boolean,boolean), public.fokus_treff_aus(), public.fokus_treff_da(boolean,int), public.fokus_treff_gruss(int), public.fokus_treff_tag(date,int) from public, anon;
grant execute on function public.fokus_treff_stand(), public.fokus_treff_an(int,int,text,boolean,boolean), public.fokus_treff_aus(), public.fokus_treff_da(boolean,int), public.fokus_treff_gruss(int), public.fokus_treff_tag(date,int) to authenticated;
