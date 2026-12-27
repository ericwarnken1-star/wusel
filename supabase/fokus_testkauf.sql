-- Testkäufer (Dezember 2026). Nach fokus_kostenlos.sql ausführen, darf mehrfach laufen.
-- Konten mit sales_tester = true sehen Preise und „Buchen“, auch solange der Verkauf aus ist (sales_live = false),
-- und bekommen dann keinen Gratis-Zugang. So lässt sich der Kauf testen, ohne den Verkauf für alle zu starten.
-- Freischalten: update public.fokus_access set sales_tester = true, status = 'ended' where uid = (select id from auth.users where lower(email) = lower('TEST@EMAIL.DE'));
alter table public.fokus_access add column if not exists sales_tester boolean not null default false;

create or replace function public.fokus_zugang_ok(p_uid uuid) returns boolean language sql stable security definer set search_path='' as $$
  select exists(select 1 from public.fokus_admins where uid=p_uid) or public.fokus_paket_ok(p_uid)
    or (not coalesce((select (value#>>'{}')::boolean from public.fokus_settings where key='sales_live'),false)
      and exists(select 1 from public.fokus_access where uid=p_uid and status<>'paused' and not sales_tester
        and (status<>'pending' or not coalesce((select (value#>>'{}')::boolean from public.fokus_settings where key='require_approval'),true))))
$$;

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
  if not live and not adm and not paket and not a.sales_tester and public.fokus_zugang_ok(auth.uid()) then a.plan_id := 'gratis'; a.status := 'active'; a.valid_until := null; end if;
  select * into pl from public.fokus_plans where id = a.plan_id;
  select ai_calls into used from public.fokus_usage where uid = auth.uid() and day = current_date;
  return jsonb_build_object('admin', adm, 'live', live or a.sales_tester, 'ok', public.fokus_zugang_ok(auth.uid()), 'ki', ki, 'abo', a.stripe_subscription is not null,
    'status', a.status, 'valid_until', a.valid_until, 'plan', a.plan_id, 'plan_name', pl.name, 'ai_per_day', case when ki then pl.ai_per_day end, 'ai_today', coalesce(used,0));
end $$;
