-- Partner-Modus, aktueller Stand. Als letzte Datei ausführen (nach fokus_gemeinsam.sql und fokus_einladung.sql), mehrfach ausführbar.

-- Alles für die Partner-Ansicht in einem Aufruf: wer, seit wann, Name, „Wie tickst du?“ (nur wenn freigegeben), offene Einladung.
create or replace function public.fokus_partner_stand() returns jsonb
language sql stable security definer set search_path='' as $$
  select jsonb_build_object('uid',p.partner,'seit',p.created_at,'style',public.fokus_partner_style(p.partner),
    'name',case when public.fokus_is_paired(p.partner) then (select left(btrim(data->>'name'),24) from public.fokus_items where owner=p.partner and id='profile') end,
    'invite',(select jsonb_build_object('code',code,'expires_at',expires_at) from public.fokus_invites where uid=auth.uid() and expires_at > now()))
  from (select auth.uid() u) me left join public.fokus_pairs p on p.uid=me.u where me.u is not null
$$;

-- Mitteilung vom Partner aufs Gerät, auch wenn Fluselo zu ist. Den Versand übernimmt fokus-push mit den Erinnerungen.
-- Nur mit eingeschalteten Mitteilungen, abschaltbar im Partner-Bereich. Je Sorte höchstens eine offene, die neueste gewinnt.
-- versuche zählt jeden Versand mit (fokus_erinnern.sql) und fängt deshalb bei jeder neuen Mitteilung wieder bei 0 an.
-- Klappt das Eintragen nicht, kommt der Gruß trotzdem in der App an.
alter table public.fokus_reminders add column if not exists versuche smallint not null default 0;
create or replace function public.fokus_partner_push(p_to uuid, p_key text, p_title text, p_body text) returns void
language plpgsql security definer set search_path='' as $$
begin
  insert into public.fokus_reminders(uid,key,at,title,body)
  select p_to,'partner_'||p_key,now(),coalesce(nullif(btrim(p_title),''),'Dein Partner'),p_body
  where exists(select 1 from public.fokus_push_subs where uid=p_to)
    and not exists(select 1 from public.fokus_items where owner=p_to and id='profile' and data->'partnerPush'='false'::jsonb)
  on conflict (uid,key) do update set at=excluded.at,title=excluded.title,body=excluded.body,sent_at=null,versuche=0;
exception when others then raise warning 'fokus_partner_push: %', sqlerrm;
end $$;

-- Grüße: höchstens 30 pro Stunde. Absender und Zeit setzt der Server, Name und Text sind immer kurzer Text.
create or replace function public.fokus_cheers_neu() returns trigger
language plpgsql security definer set search_path='' as $$
declare n text := left(btrim(coalesce(new.data->>'name','')),24); t text := left(btrim(coalesce(new.data->>'text','')),80);
begin
  if t='' then raise exception 'empty'; end if;
  perform pg_advisory_xact_lock(hashtextextended('fokus_cheers'||new.from_uid::text,0));
  if (select count(*) from public.fokus_cheers where from_uid=new.from_uid and created_at > now() - interval '1 hour') >= 30 then raise exception 'slow_down'; end if;
  new.created_at := now();
  new.data := jsonb_build_object('to',new.to_uid,'from',new.from_uid,'name',n,'text',t,'at',floor(extract(epoch from now())*1000));
  perform public.fokus_partner_push(new.to_uid,'gruss',n,t);
  return new;
end $$;
drop trigger if exists fokus_cheers_neu on public.fokus_cheers;
create trigger fokus_cheers_neu before insert on public.fokus_cheers for each row execute function public.fokus_cheers_neu();

-- Der geteilte Fortschritt besteht aus ein paar Zahlen und einem Namen, mehr passt nicht hinein
alter table public.fokus_people drop constraint if exists fokus_people_klein;
alter table public.fokus_people add constraint fokus_people_klein check (jsonb_typeof(data)='object' and length(data::text) < 2000) not valid;

-- Einkaufslisten bleiben auch zu zweit Einkaufslisten. Bis zu 60 Schritte, so viele wie bei eigenen Aufgaben.
alter table public.fokus_shared add column if not exists einkauf boolean not null default false;
drop function if exists public.fokus_shared_new(uuid,text,int,jsonb);
create or replace function public.fokus_shared_new(p_partner uuid, p_title text, p_mins int, p_steps jsonb default '[]', p_einkauf boolean default false) returns uuid
language plpgsql security definer set search_path='' as $$
declare r uuid; s jsonb;
begin
  if not public.fokus_is_paired(p_partner) then raise exception 'not_paired'; end if;
  if (select count(*) from public.fokus_shared where creator=auth.uid() and done_at is null) >= 100 then raise exception 'too_many'; end if;
  if p_steps is null or jsonb_typeof(p_steps) <> 'array' then p_steps := '[]'; end if;
  select coalesce(jsonb_agg(jsonb_build_object('id',substr(gen_random_uuid()::text,1,8),'t',left(btrim(x.v->>'t'),90),
      'd',coalesce(x.v->'d'='true'::jsonb,false),'by',case when x.v->'d'='true'::jsonb then auth.uid() end,'who',null) order by x.n),'[]')
    into s from jsonb_array_elements(p_steps) with ordinality x(v,n) where x.n<=60 and btrim(coalesce(x.v->>'t',''))<>'';
  insert into public.fokus_shared(creator,partner,title,mins,steps,einkauf)
    values (auth.uid(),p_partner,left(btrim(p_title),140),least(600,greatest(1,coalesce(p_mins,15))),s,coalesce(p_einkauf,false)) returning id into r;
  return r;
end $$;

create or replace function public.fokus_shared_act(p_id uuid, p_act text, p_step text default null, p_val text default null) returns void
language plpgsql security definer set search_path='' as $$
declare r public.fokus_shared; me uuid := auth.uid(); s jsonb;
begin
  select * into r from public.fokus_shared where id=p_id for update;
  if not found or me is null or not (r.creator=me or (r.partner=me and public.fokus_is_paired(r.creator))) then raise exception 'not_found'; end if;
  if p_act='step' then
    select coalesce(jsonb_agg(case when x.v->>'id'=p_step then x.v||jsonb_build_object('d',p_val='1','by',case when p_val='1' then me end) else x.v end order by x.n),'[]')
      into s from jsonb_array_elements(r.steps) with ordinality x(v,n);
  elsif p_act='claim' then -- man übernimmt nur selbst etwas, niemand teilt dem anderen etwas zu
    select coalesce(jsonb_agg(case when x.v->>'id'<>p_step then x.v
        when p_val='1' and x.v->>'who' is null then x.v||jsonb_build_object('who',me)
        when p_val='0' and x.v->>'who'=me::text then x.v||jsonb_build_object('who',null) else x.v end order by x.n),'[]')
      into s from jsonb_array_elements(r.steps) with ordinality x(v,n);
  elsif p_act='add' then
    -- p_step: Kennung vom Gerät. Kommt derselbe Eintrag nach einem Funkloch noch einmal, steht er trotzdem nur einmal da.
    if btrim(coalesce(p_val,''))='' or jsonb_array_length(r.steps)>=60 or r.steps @> jsonb_build_array(jsonb_build_object('id',left(p_step,12))) then return; end if;
    s := r.steps||jsonb_build_array(jsonb_build_object('id',coalesce(nullif(left(p_step,12),''),substr(gen_random_uuid()::text,1,8)),'t',left(btrim(p_val),90),'d',false,'by',null,'who',null));
  elsif p_act='done' then
    update public.fokus_shared set done_at=case when p_val='1' then coalesce(done_at,now()) end, done_by=case when p_val='1' then coalesce(done_by,me) end, updated_at=now() where id=p_id;
    return;
  else raise exception 'unknown_act'; end if;
  update public.fokus_shared set steps=s, updated_at=now() where id=p_id;
end $$;

-- Wie in fokus_einladung.sql, dazu eine Mitteilung an die Person, die eingeladen hat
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
    perform public.fokus_partner_push(o,'neu','Ihr seid verbunden',
      coalesce((select nullif(left(btrim(data->>'name'),24),'') from public.fokus_items where owner=me and id='profile'),'Dein Partner')||' hat deine Einladung angenommen.');
  end if;
  return jsonb_build_object('s',case when p_ok then 'paired' else 'found' end,'uid',case when p_ok then o end,
    'name',(select left(data->>'name',24) from public.fokus_items where owner=o and id='profile'));
end $$;

-- Wer mit einem gültigen Partner-Code kommt, muss nicht auf die Freischaltung warten: kostenlos und ohne KI, wie beim Freischalten von Hand.
-- Ein Code öffnet genau ein Konto, und jede Person kann so höchstens 5 Konten in 30 Tagen hereinholen.
-- Gemerkt wird nur, wessen Code benutzt wurde, nicht von wem. Zählt auch dann weiter, wenn das neue Konto wieder gelöscht wird.
create table if not exists public.fokus_invite_joins (
  code text primary key, von uuid not null references auth.users(id) on delete cascade, at timestamptz not null default now());
create index if not exists fokus_invite_joins_von on public.fokus_invite_joins(von, at);
alter table public.fokus_invite_joins enable row level security;
revoke all on public.fokus_invite_joins from public, anon, authenticated;
create or replace function public.fokus_invite_join(p_code text) returns text
language plpgsql security definer set search_path='' as $$
declare me uuid := auth.uid(); v public.fokus_invites; live boolean; d int; p text; c text := upper(regexp_replace(coalesce(p_code,''),'[^A-Za-z0-9]','','g'));
begin
  if me is null or not exists(select 1 from public.fokus_access where uid=me and status='pending') then return 'no_access'; end if;
  perform pg_advisory_xact_lock(hashtextextended('fokus_pairs',0));
  if (select count(*) from public.fokus_invite_tries where uid=me and at > now() - interval '1 hour') >= 10 then return 'slow_down'; end if;
  select * into v from public.fokus_invites where code=c and expires_at > now();
  if v.uid is null or v.uid=me or exists(select 1 from public.fokus_invite_joins where code=c) or not public.fokus_zugang_ok(v.uid) then
    insert into public.fokus_invite_tries(uid) values (me); return 'invalid'; end if;
  if (select count(*) from public.fokus_invite_joins where von=v.uid and at > now() - interval '30 days') >= 5 then return 'voll'; end if;
  select coalesce((value#>>'{}')::boolean,false) into live from public.fokus_settings where key='sales_live';
  select (value#>>'{}')::int into d from public.fokus_settings where key='trial_days';
  select value#>>'{}' into p from public.fokus_settings where key='trial_plan';
  insert into public.fokus_invite_joins(code,von) values (c,v.uid);
  update public.fokus_access set updated_at=now(), plan_id=case when live then p else 'gratis' end,
    status=case when live then 'trial' else 'active' end, valid_until=case when live and coalesce(d,0)>0 then now()+make_interval(days=>d) end where uid=me;
  return 'ok';
end $$;
-- „Fluselo-Daten löschen“ nimmt auch das mit
create or replace function public.fokus_invite_joins_weg() returns trigger language plpgsql security definer set search_path='' as
$$ begin delete from public.fokus_invite_joins where von=old.uid; return old; end $$;
drop trigger if exists fokus_invite_joins_weg on public.fokus_access;
create trigger fokus_invite_joins_weg after delete on public.fokus_access for each row execute function public.fokus_invite_joins_weg();

-- Trennen gilt sofort für beide, auch für Mitteilungen, die noch unterwegs sind
create or replace function public.fokus_unpair() returns void
language sql security definer set search_path='' as $$
  delete from public.fokus_reminders where key like 'partner\_%' and sent_at is null
    and uid in (select unnest(array[uid,partner]) from public.fokus_pairs where uid=auth.uid());
  delete from public.fokus_pairs where auth.uid() in (uid,partner);
$$;

revoke all on function public.fokus_partner_push(uuid,text,text,text), public.fokus_cheers_neu(), public.fokus_invite_joins_weg() from public, anon, authenticated;
revoke all on function public.fokus_invite_join(text), public.fokus_partner_stand(), public.fokus_shared_new(uuid,text,int,jsonb,boolean), public.fokus_shared_act(uuid,text,text,text), public.fokus_invite_use(text,boolean), public.fokus_unpair() from public, anon;
grant execute on function public.fokus_invite_join(text), public.fokus_partner_stand(), public.fokus_shared_new(uuid,text,int,jsonb,boolean), public.fokus_shared_act(uuid,text,text,text), public.fokus_invite_use(text,boolean), public.fokus_unpair() to authenticated;
