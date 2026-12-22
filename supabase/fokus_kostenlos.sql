-- Kostenlos ohne KI (Dezember 2026). Nach allen anderen fokus_*.sql ausführen, darf mehrfach laufen.
-- Solange der Verkauf nicht gestartet ist (sales_live = false), nutzen alle Fluselo kostenlos und ohne KI.
-- KI bekommen nur Admins und Konten mit einem gültigen Paket, das KI enthält (Verwaltung → Nutzer → Zugang vergeben).
insert into public.fokus_plans (id,name,description,price_cents,billing,period_days,ai_per_day,active,sort) values
 ('gratis','Kostenlos','Alles außer KI, ohne Ablauf.',0,'kostenlos',31,0,false,-1)
on conflict (id) do nothing;

-- Paket gerade gültig?
create or replace function public.fokus_paket_ok(p_uid uuid) returns boolean language sql stable security definer set search_path='' as $$
  select exists(select 1 from public.fokus_access where uid=p_uid and status in ('trial','active') and (valid_until is null or valid_until > now()))
$$;
-- Darf in die App: gültiges Paket, oder kostenlos, solange nicht verkauft wird. Pausiert heißt gesperrt.
create or replace function public.fokus_zugang_ok(p_uid uuid) returns boolean language sql stable security definer set search_path='' as $$
  select exists(select 1 from public.fokus_admins where uid=p_uid) or public.fokus_paket_ok(p_uid)
    or (not coalesce((select (value#>>'{}')::boolean from public.fokus_settings where key='sales_live'),false)
      and exists(select 1 from public.fokus_access where uid=p_uid and status<>'paused'
        and (status<>'pending' or not coalesce((select (value#>>'{}')::boolean from public.fokus_settings where key='require_approval'),true))))
$$;
-- Darf KI nutzen: Admin oder gültiges Paket mit KI (leer = unbegrenzt, 0 = keine)
create or replace function public.fokus_ki_ok(p_uid uuid) returns boolean language sql stable security definer set search_path='' as $$
  select exists(select 1 from public.fokus_admins where uid=p_uid)
    or (public.fokus_paket_ok(p_uid) and exists(select 1 from public.fokus_access a join public.fokus_plans p on p.id=a.plan_id where a.uid=p_uid and coalesce(p.ai_per_day,1)>0))
$$;
revoke all on function public.fokus_paket_ok(uuid), public.fokus_zugang_ok(uuid), public.fokus_ki_ok(uuid) from public, anon, authenticated;
grant execute on function public.fokus_paket_ok(uuid), public.fokus_zugang_ok(uuid), public.fokus_ki_ok(uuid) to service_role;

create or replace function public.fokus_is_member() returns boolean language sql stable security definer set search_path='' as
$$ select public.fokus_zugang_ok(auth.uid()) $$;

create or replace function public.fokus_my_access() returns jsonb language plpgsql security definer set search_path='' as $$
declare d int; p text; live boolean; appr boolean; adm boolean; ki boolean; paket boolean; a public.fokus_access; pl public.fokus_plans; used int;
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
  adm := public.fokus_is_admin(); ki := public.fokus_ki_ok(auth.uid()); paket := public.fokus_paket_ok(auth.uid());
  -- Abgelaufenes Paket in der kostenlosen Zeit: weiter als „Kostenlos“, die Zeile bleibt für die Verwaltung unverändert
  if not live and not adm and not paket and public.fokus_zugang_ok(auth.uid()) then a.plan_id := 'gratis'; a.status := 'active'; a.valid_until := null; end if;
  select * into pl from public.fokus_plans where id = a.plan_id;
  select ai_calls into used from public.fokus_usage where uid = auth.uid() and day = current_date;
  return jsonb_build_object('admin', adm, 'live', live, 'ok', public.fokus_zugang_ok(auth.uid()), 'ki', ki, 'abo', a.stripe_subscription is not null,
    'status', a.status, 'valid_until', a.valid_until, 'plan', a.plan_id, 'plan_name', pl.name, 'ai_per_day', case when ki then pl.ai_per_day end, 'ai_today', coalesce(used,0));
end $$;

-- Freischalten in der kostenlosen Zeit: ohne KI und ohne Ablauf. Ein Paket mit KI vergibst du unter „Zugang vergeben“.
create or replace function public.fokus_admin_approve(p_uid uuid, p_plan text default null, p_days int default null) returns void
language plpgsql security definer set search_path='' as $$
declare d int; p text; live boolean;
begin
  if not public.fokus_is_admin() then raise exception 'nur für Admins'; end if;
  select (value#>>'{}')::boolean into live from public.fokus_settings where key='sales_live';
  if not coalesce(live,false) and p_plan is null then
    update public.fokus_access set plan_id='gratis', status='active', valid_until=null, updated_at=now() where uid=p_uid; return;
  end if;
  select (value#>>'{}')::int into d from public.fokus_settings where key='trial_days';
  select value#>>'{}' into p from public.fokus_settings where key='trial_plan';
  update public.fokus_access set plan_id=coalesce(p_plan,p), status='trial',
    valid_until=case when coalesce(p_days,d,0)>0 then now()+make_interval(days=>coalesce(p_days,d)) else null end, updated_at=now()
  where uid=p_uid;
end $$;

-- Alle dürfen ohne Warten rein. Wieder einschaltbar: Verwaltung → Gewerbe → „Neue Konten erst nach meiner Freischaltung“.
-- Einmalig beim Umstellen: update public.fokus_settings set value='false' where key='require_approval';
