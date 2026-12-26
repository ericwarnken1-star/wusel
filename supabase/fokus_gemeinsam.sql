-- Gemeinsame Aufgaben für zwei Partner. Nach fokus.sql und fokus_zugang.sql ausführen, mehrfach ausführbar.
-- Grundsatz: Private Aufgaben bleiben in fokus_items und sind nur für dich lesbar.
-- Hier landet nur, was jemand bewusst teilt, und nur wenn sich BEIDE gegenseitig als Partner gewählt haben.
create table if not exists public.fokus_shared (
  id uuid primary key default gen_random_uuid(),
  creator uuid not null references auth.users(id) on delete cascade,
  partner uuid references auth.users(id) on delete set null,
  title text not null check (length(title) between 1 and 140),
  mins int not null default 15 check (mins between 1 and 600),
  steps jsonb not null default '[]'::jsonb,  -- [{id,t,d,by,who}]
  done_at timestamptz, done_by uuid,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create index if not exists fokus_shared_creator on public.fokus_shared(creator);
create index if not exists fokus_shared_partner on public.fokus_shared(partner);
alter table public.fokus_shared enable row level security;

-- Haben wir uns gegenseitig gewählt? Gibt nur über die eigene Verbindung Auskunft.
create or replace function public.fokus_is_paired(p_other uuid) returns boolean
language sql stable security definer set search_path='' as $$
  select public.fokus_is_member() and p_other is not null and p_other <> auth.uid()
    and exists(select 1 from public.fokus_items where owner=auth.uid() and id='profile' and data->>'partnerId'=p_other::text)
    and exists(select 1 from public.fokus_items where owner=p_other and id='profile' and data->>'partnerId'=auth.uid()::text)
$$;

-- Lesen: wer geteilt hat, immer. Der andere nur, solange die Verbindung auf beiden Seiten besteht.
drop policy if exists "fokus shared read" on public.fokus_shared;
create policy "fokus shared read" on public.fokus_shared for select to authenticated
  using (creator = (select auth.uid()) or (partner = (select auth.uid()) and public.fokus_is_paired(creator)));
drop policy if exists "fokus shared delete" on public.fokus_shared;
create policy "fokus shared delete" on public.fokus_shared for delete to authenticated using (creator = (select auth.uid()));
-- Anlegen und Ändern nur über die Funktionen unten
revoke all on public.fokus_shared from anon, authenticated;
grant select, delete on public.fokus_shared to authenticated;

create or replace function public.fokus_shared_new(p_partner uuid, p_title text, p_mins int, p_steps jsonb default '[]') returns uuid
language plpgsql security definer set search_path='' as $$
declare r uuid; s jsonb;
begin
  if not public.fokus_is_paired(p_partner) then raise exception 'not_paired'; end if;
  if (select count(*) from public.fokus_shared where creator=auth.uid() and done_at is null) >= 100 then raise exception 'too_many'; end if;
  if p_steps is null or jsonb_typeof(p_steps) <> 'array' then p_steps := '[]'; end if;
  select coalesce(jsonb_agg(jsonb_build_object('id',substr(gen_random_uuid()::text,1,8),'t',left(btrim(x.v->>'t'),90),
      'd',coalesce(x.v->'d'='true'::jsonb,false),'by',case when x.v->'d'='true'::jsonb then auth.uid() end,'who',null) order by x.n),'[]')
    into s from jsonb_array_elements(p_steps) with ordinality x(v,n) where x.n<=30 and btrim(coalesce(x.v->>'t',''))<>'';
  insert into public.fokus_shared(creator,partner,title,mins,steps)
    values (auth.uid(),p_partner,left(btrim(p_title),140),least(600,greatest(1,coalesce(p_mins,15))),s) returning id into r;
  return r;
end $$;

-- Eine Änderung nach der anderen (Zeilensperre), damit gleichzeitiges Abhaken nichts überschreibt.
create or replace function public.fokus_shared_act(p_id uuid, p_act text, p_step text default null, p_val text default null) returns void
language plpgsql security definer set search_path='' as $$
declare r public.fokus_shared; me uuid := auth.uid(); s jsonb;
begin
  select * into r from public.fokus_shared where id=p_id for update;
  if not found or me is null or not (r.creator=me or (r.partner=me and public.fokus_is_paired(r.creator))) then raise exception 'not_found'; end if;
  s := r.steps;
  if p_act='step' then
    select coalesce(jsonb_agg(case when x.v->>'id'=p_step then x.v||jsonb_build_object('d',p_val='1','by',case when p_val='1' then me end) else x.v end order by x.n),'[]')
      into s from jsonb_array_elements(r.steps) with ordinality x(v,n);
  elsif p_act='claim' then -- man übernimmt nur selbst etwas, niemand teilt dem anderen etwas zu
    select coalesce(jsonb_agg(case when x.v->>'id'<>p_step then x.v
        when p_val='1' and x.v->>'who' is null then x.v||jsonb_build_object('who',me)
        when p_val='0' and x.v->>'who'=me::text then x.v||jsonb_build_object('who',null) else x.v end order by x.n),'[]')
      into s from jsonb_array_elements(r.steps) with ordinality x(v,n);
  elsif p_act='add' then
    if btrim(coalesce(p_val,''))='' or jsonb_array_length(r.steps)>=30 then return; end if;
    s := r.steps||jsonb_build_array(jsonb_build_object('id',substr(gen_random_uuid()::text,1,8),'t',left(btrim(p_val),90),'d',false,'by',null,'who',null));
  elsif p_act='done' then
    update public.fokus_shared set done_at=case when p_val='1' then coalesce(done_at,now()) end, done_by=case when p_val='1' then coalesce(done_by,me) end, updated_at=now() where id=p_id;
    return;
  else raise exception 'unknown_act'; end if;
  update public.fokus_shared set steps=s, updated_at=now() where id=p_id;
end $$;

revoke all on function public.fokus_is_paired(uuid) from public, anon;
revoke all on function public.fokus_shared_new(uuid,text,int,jsonb) from public, anon;
revoke all on function public.fokus_shared_act(uuid,text,text,text) from public, anon;
grant execute on function public.fokus_is_paired(uuid) to authenticated;
grant execute on function public.fokus_shared_new(uuid,text,int,jsonb) to authenticated;
grant execute on function public.fokus_shared_act(uuid,text,text,text) to authenticated;

do $$ begin alter publication supabase_realtime add table public.fokus_shared; exception when others then null; end $$;

-- „Wie tickst du?“ (adhs | infj | both | none): steht im privaten Profil. Der Partner bekommt es nur bei
-- gegenseitiger Verbindung UND wenn die Person es selbst freigegeben hat.
create or replace function public.fokus_partner_style(p_other uuid) returns text
language sql stable security definer set search_path='' as $$
  select case when data->'us'->>'me' in ('adhs','infj','both','none') then data->'us'->>'me' end
  from public.fokus_items where owner=p_other and id='profile' and data->'us'->'share'='true'::jsonb and public.fokus_is_paired(p_other)
$$;
revoke all on function public.fokus_partner_style(uuid) from public, anon;
grant execute on function public.fokus_partner_style(uuid) to authenticated;

-- „Fluselo-Daten löschen“ nimmt auch Gemeinsames mit: Eigenes verschwindet, beim Partner löst sich nur die Verknüpfung.
create or replace function public.fokus_delete_me() returns void language plpgsql security definer set search_path='' as $$
begin
  if auth.uid() is null then raise exception 'nicht angemeldet'; end if;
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
