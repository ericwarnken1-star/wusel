#!/usr/bin/env bash
# Startet einen echten Supabase-Server auf diesem Rechner (Docker) und spielt unsere SQL-Dateien ein.
# Nur für partner.test.cjs, das Live-Projekt wird nicht angefasst.
#   store-app/test/partner-server.sh        starten oder SQL neu einspielen
#   store-app/test/partner-server.sh stop   beenden und alles wegwerfen
set -euo pipefail
SQL="$(cd "$(dirname "$0")/../../supabase" && pwd)"
D="${FLUSELO_TESTSERVER:-/tmp/fluselo-testserver}"
SB="npx --yes supabase@3"
mkdir -p "$D"; cd "$D"
if [ "${1:-}" = stop ]; then $SB stop --no-backup; exit; fi
if [ ! -e supabase/config.jsonc ]; then
  $SB init --force >/dev/null
  # Wie live: E-Mail bestätigen, und die Hauptadresse gehört einer anderen App (DigiFit). Dazu keine Bremse für viele Testkonten.
  sed -i -E 's/"enable_confirmations": false/"enable_confirmations": true/; s#"site_url": "[^"]*"#"site_url": "http://digifit.localhost:3000"#; s#"additional_redirect_urls": \[[^]]*\]#"additional_redirect_urls": ["http://localhost:4173/**"]#; s/"(email_sent|sign_in_sign_ups|token_verifications|token_refresh)": [0-9]+/"\1": 5000/' supabase/config.jsonc
fi
$SB status >/dev/null 2>&1 || $SB start -x studio,imgproxy,edge-runtime,logflare,vector,supavisor,postgres-meta >/dev/null
$SB status -o json 2>/dev/null > status.json
DB="$(docker ps --format '{{.Names}}' | grep '^supabase_db_' | head -1)"
# Die Abo-Aufträge und „Konto löschen“ gehören DigiFit und fehlen hier. fokus_admin_users bekommt später mehr Spalten, das bremst sonst den zweiten Start.
docker exec "$DB" psql -U postgres -qc "create schema if not exists private; create table if not exists private.stripe_tasks(id bigint generated always as identity,action text not null,subscription_id text not null,note text,created_at timestamptz not null default now(),done_at timestamptz,tries int not null default 0,error text); drop function if exists public.fokus_admin_users()" 2>/dev/null
LOESCHEN="create or replace function public.delete_account() returns void language plpgsql security definer set search_path='' as \$\$ begin
  if auth.uid() is null then raise exception 'nicht angemeldet'; end if;
  insert into private.stripe_tasks(action,subscription_id,note) select 'cancel_now',stripe_subscription,'Konto geloescht (Wusel)' from public.fokus_access where uid=auth.uid() and stripe_subscription is not null and status<>'ended';
  delete from auth.users where id=auth.uid(); end \$\$; revoke all on function public.delete_account() from public, anon; grant execute on function public.delete_account() to authenticated"
# Der Minutentakt für Mitteilungen bleibt aus, damit nichts an den echten Server geht
for f in fokus fokus_zugang fokus_gemeinsam fokus_einladung fokus_meldungen fokus_kostenlos fokus_testkauf fokus_kalender fokus_termine fokus_stimme fokus_erinnern fokus_sicherheit fokus_partner fokus_ki_frei fokus_support fokus_treff; do
  [ -e "$SQL/$f.sql" ] || continue
  sed -e 's#https://lysvcbekyxsykoyhclse.supabase.co#http://127.0.0.1:1#' -e '/^select cron\./d' "$SQL/$f.sql" |
    sed -E 's/^create policy ("[^"]+") on (public\.fokus_(push_subs|reminders)) /drop policy if exists \1 on \2; &/' |
    docker exec -i "$DB" psql -U postgres -q -v ON_ERROR_STOP=1 2>&1 | grep -v NOTICE || true
done
docker exec "$DB" psql -U postgres -qc "$LOESCHEN"
docker exec "$DB" psql -U postgres -qc "notify pgrst,'reload schema'"
echo "Testserver läuft. Jetzt: node store-app/test/partner.test.cjs"
