// Fluselo: liefert den privaten Kalender zum Abonnieren (Apple, Google, Outlook).
// Kalender-Apps können sich nicht anmelden, deshalb ohne JWT: Der zufällige Schlüssel im Link ist die Berechtigung.
import { createClient } from "npm:@supabase/supabase-js@2";
import { events, ics, type Task } from "./feed.ts";

const sb = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });
const no = (status: number) => new Response(status === 404 ? "Diesen Kalender gibt es nicht (mehr)." : "Fehler", { status, headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" } });

Deno.serve(async (req: Request) => {
  if (req.method !== "GET" && req.method !== "HEAD") return no(405);
  const url = new URL(req.url), token = /\/([0-9a-f]{64})\.ics$/.exec(url.pathname)?.[1];
  if (!token) return no(404);
  const { data: cal, error } = await sb.from("fokus_cal").select("uid,neutral,tz").eq("token", token).maybeSingle();
  if (error) { console.error("cal", error.message); return no(500); }
  if (!cal) return no(404);
  const [acc, items] = await Promise.all([
    sb.rpc("fokus_zugang_ok", { p_uid: cal.uid }),
    sb.from("fokus_items").select("id,data").eq("owner", cal.uid).or("id.like.t_*,id.eq.profile").limit(1000),
  ]);
  const bad = acc.error || items.error;
  if (bad) { console.error("db", bad.message); return no(500); }
  if (acc.data !== true) return no(404);
  const rows = (items.data || []) as { id: string; data: Task & { dayStart?: number } }[];
  const dayStart = Number(rows.find((r) => r.id === "profile")?.data?.dayStart) || 0, now = Date.now();
  // ?ohnezeit=1 fragt nur die Zentrale. Abonnierte Kalender bleiben ohne ganztägige Einträge für heute.
  const body = ics(events(rows, now, cal.tz, dayStart, url.searchParams.get("ohnezeit") === "1"), now, cal.tz, cal.neutral);
  return new Response(req.method === "HEAD" ? null : body, { headers: { "Content-Type": "text/calendar; charset=utf-8", "Content-Disposition": 'inline; filename="fluselo.ics"', "Cache-Control": "private, max-age=300", "X-Robots-Tag": "noindex" } });
});
