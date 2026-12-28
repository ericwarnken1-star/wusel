-- KI für alle, gratis mit kleinem Limit (Dezember 2026). Ganz am Ende ausführen (nach fokus_sicherheit.sql und fokus_testkauf.sql), mehrfach ausführbar.
-- AUS, bis der Schalter „KI für alle“ in der Verwaltung an ist (ki_frei = true). Solange ändert sich für niemanden etwas.
-- Zwei Bremsen: Anfragen pro Person und Tag, und ein Monatsbudget für alle Gratis-Anfragen zusammen. Ist es leer, macht die Gratis-KI bis zum nächsten Monat Pause.
-- Natürliche Stimmen (ElevenLabs) gehören nicht dazu: fokus_stimme_nehmen fragt weiter fokus_ki_ok, also nur Pakete mit KI.
insert into public.fokus_settings values ('ki_frei','false'::jsonb),('ki_grenzen','{"tag":5,"budget_cent":1000}'::jsonb) on conflict (key) do nothing;

-- Ob es Gratis-KI gibt, müssen die Rechtstexte auch ohne Anmeldung wissen. Das Budget geht nur die Verwaltung etwas an.
drop policy if exists "fokus settings public" on public.fokus_settings;
create policy "fokus settings public" on public.fokus_settings for select to anon using (key in ('company','sales_live','contact','trial_days','ki_frei'));
drop policy if exists "fokus settings read" on public.fokus_settings;
create policy "fokus settings read" on public.fokus_settings for select to authenticated using (key <> 'ki_grenzen');

-- Was die KI kostet, je Monat, Art und Modell. Ohne Konto-Kennung. mikro = Millionstel Dollar.
create table if not exists public.fokus_ki_kosten (
  monat date not null, art text not null check (art in ('frei','paket')), modell text not null,
  anfragen int not null default 0, rein bigint not null default 0, raus bigint not null default 0, mikro bigint not null default 0,
  primary key (monat, art, modell));
alter table public.fokus_ki_kosten enable row level security;
revoke all on public.fokus_ki_kosten from anon, authenticated;
grant select on public.fokus_ki_kosten to authenticated;
grant select, insert, update on public.fokus_ki_kosten to service_role;
drop policy if exists "fokus ki kosten admin" on public.fokus_ki_kosten;
create policy "fokus ki kosten admin" on public.fokus_ki_kosten for select to authenticated using ((select public.fokus_is_admin()));

-- Gratis-KI für dieses Konto? Nur wenn sie an ist, das Konto in die App darf und kein Paket mit KI hat.
create or replace function public.fokus_ki_frei_ok(p_uid uuid) returns boolean language sql stable security definer set search_path='' as $$
  select coalesce((select value = 'true'::jsonb from public.fokus_settings where key='ki_frei'),false)
    and public.fokus_zugang_ok(p_uid) and not public.fokus_ki_ok(p_uid)
$$;
create or replace function public.fokus_ki_frei_tag() returns int language sql stable security definer set search_path='' as $$
  select coalesce((select (value->>'tag')::int from public.fokus_settings where key='ki_grenzen'),5)
$$;

-- 'ok' (Paket oder Admin), 'frei' (Gratis-KI), 'ki' (Konto ohne KI), 'zustimmung' (fehlt), 'limit' (Tageslimit), 'pause' (Monatsbudget leer)
create or replace function public.fokus_ki_nehmen(p_uid uuid) returns text language plpgsql security definer set search_path='' as $$
declare lim int; n int; frei boolean := false;
begin
  if not public.fokus_ki_ok(p_uid) then
    frei := public.fokus_ki_frei_ok(p_uid);
    if not frei then return 'ki'; end if;
  end if;
  if not exists(select 1 from public.fokus_admins where uid=p_uid) then
    if not exists(select 1 from public.fokus_consents where uid=p_uid and kind='ki') then return 'zustimmung'; end if;
    if frei then
      lim := public.fokus_ki_frei_tag();
      if lim < 1 then return 'limit'; end if;
      if coalesce((select sum(mikro) from public.fokus_ki_kosten where art='frei' and monat=date_trunc('month',current_date)::date),0)
        >= coalesce((select (value->>'budget_cent')::bigint from public.fokus_settings where key='ki_grenzen'),1000) * 10000 then return 'pause'; end if;
    else
      select p.ai_per_day into lim from public.fokus_access a join public.fokus_plans p on p.id=a.plan_id where a.uid=p_uid;
    end if;
  end if;
  insert into public.fokus_usage as u (uid,day,ai_calls) values (p_uid,current_date,1)
    on conflict (uid,day) do update set ai_calls=u.ai_calls+1 where lim is null or u.ai_calls<lim
    returning u.ai_calls into n;
  return case when n is null then 'limit' when frei then 'frei' else 'ok' end;
end $$;

-- Nach der Antwort: Kosten merken. Ging etwas schief, zählt die Anfrage für die Person nicht.
create or replace function public.fokus_ki_fertig(p_uid uuid, p_art text, p_modell text, p_rein int, p_raus int, p_mikro bigint, p_geklappt boolean) returns void
language plpgsql security definer set search_path='' as $$
begin
  if not p_geklappt then
    update public.fokus_usage set ai_calls=greatest(0,ai_calls-1) where uid=p_uid and day=current_date; return;
  end if;
  insert into public.fokus_ki_kosten as k (monat,art,modell,anfragen,rein,raus,mikro)
    values (date_trunc('month',current_date)::date,p_art,p_modell,1,p_rein,p_raus,p_mikro)
    on conflict (monat,art,modell) do update set anfragen=k.anfragen+1, rein=k.rein+excluded.rein, raus=k.raus+excluded.raus, mikro=k.mikro+excluded.mikro;
end $$;
revoke all on function public.fokus_ki_frei_ok(uuid), public.fokus_ki_frei_tag(), public.fokus_ki_nehmen(uuid), public.fokus_ki_fertig(uuid,text,text,int,int,bigint,boolean) from public, anon, authenticated;
grant execute on function public.fokus_ki_frei_ok(uuid), public.fokus_ki_frei_tag(), public.fokus_ki_nehmen(uuid), public.fokus_ki_fertig(uuid,text,text,int,int,bigint,boolean) to service_role;

-- Eigener Zugang (Stand fokus_testkauf.sql), neu: ki gilt auch für Gratis-KI, ki_frei sagt der App, dass es die Gratis-KI ist
create or replace function public.fokus_my_access() returns jsonb language plpgsql security definer set search_path='' as $$
declare d int; p text; live boolean; appr boolean; adm boolean; ki boolean; frei boolean; paket boolean; a public.fokus_access; pl public.fokus_plans; used int;
begin
  if auth.uid() is null then return null; end if;
  select (value#>>'{}')::boolean into live from public.fokus_settings where key='sales_live'; live := coalesce(live,false);
  select (value#>>'{}')::boolean into appr from public.fokus_settings where key='require_approval';
  select * into a from public.fokus_access where uid = auth.uid();
  if not found then
    select (value#>>'{}')::int into d from public.fokus_settings where key='trial_days';
    select value#>>'{}' into p from public.fokus_settings where key='trial_plan';
    if coalesce(appr,true) then
      insert into public.fokus_access(uid,plan_id,status,valid_until) values (auth.uid(),null,'pending',null) returning * into a;
    elsif not live then
      insert into public.fokus_access(uid,plan_id,status,valid_until) values (auth.uid(),'gratis','active',null) returning * into a;
    elsif coalesce(d,0) > 0 then
      insert into public.fokus_access(uid,plan_id,status,valid_until) values (auth.uid(),p,'trial',now()+make_interval(days=>d)) returning * into a;
    else
      insert into public.fokus_access(uid,plan_id,status,valid_until) values (auth.uid(),null,'ended',now()) returning * into a;
    end if;
  end if;
  adm := public.fokus_is_admin(); ki := public.fokus_ki_ok(auth.uid()); frei := public.fokus_ki_frei_ok(auth.uid()); paket := public.fokus_paket_ok(auth.uid());
  if not live and not adm and not paket and not a.sales_tester and public.fokus_zugang_ok(auth.uid()) then a.plan_id := 'gratis'; a.status := 'active'; a.valid_until := null; end if;
  select * into pl from public.fokus_plans where id = a.plan_id;
  select ai_calls into used from public.fokus_usage where uid = auth.uid() and day = current_date;
  return jsonb_build_object('admin', adm, 'live', live or a.sales_tester, 'ok', public.fokus_zugang_ok(auth.uid()), 'ki', ki or frei, 'ki_frei', frei, 'abo', a.stripe_subscription is not null,
    'status', a.status, 'valid_until', a.valid_until, 'plan', a.plan_id, 'plan_name', pl.name, 'ai_per_day', case when ki then pl.ai_per_day when frei then public.fokus_ki_frei_tag() end, 'ai_today', coalesce(used,0));
end $$;
