-- Natürliche Stimmen (Edge Function fokus-stimme): Zeichen pro Tag zählen und Zugang prüfen, in einem Schritt.
alter table public.fokus_usage add column if not exists tts_chars int not null default 0;
-- 'ok', 'ki' (Konto ohne KI), 'zustimmung' (fehlt) oder 'limit' (Tageslimit erreicht)
create or replace function public.fokus_stimme_nehmen(p_uid uuid, p_zeichen int, p_limit int) returns text language plpgsql security definer set search_path='' as $$
declare n int;
begin
  if not public.fokus_ki_ok(p_uid) then return 'ki'; end if;
  if not exists(select 1 from public.fokus_consents where uid=p_uid and kind='stimme') then return 'zustimmung'; end if;
  if p_zeichen<1 or p_zeichen>p_limit then return 'limit'; end if;
  insert into public.fokus_usage as u (uid,day,tts_chars) values (p_uid,current_date,p_zeichen)
    on conflict (uid,day) do update set tts_chars=u.tts_chars+excluded.tts_chars where u.tts_chars+excluded.tts_chars<=p_limit
    returning u.tts_chars into n;
  return case when n is null then 'limit' else 'ok' end;
end $$;
revoke all on function public.fokus_stimme_nehmen(uuid,int,int) from public, anon, authenticated;
grant execute on function public.fokus_stimme_nehmen(uuid,int,int) to service_role;
