// Fluselo: verschickt fällige Erinnerungen als Push-Benachrichtigung.
// Wird jede Minute von der Datenbank (pg_cron → fokus_push_tick) aufgerufen, geschützt durch x-hook-secret.
import webpush from "npm:web-push@3.6.7";
import { createClient } from "npm:@supabase/supabase-js@2";

const sb = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });
let cfg: Record<string, string> | null = null;
async function loadCfg() {
  if (cfg) return cfg;
  const { data, error } = await sb.from("fokus_intern").select("k,v");
  if (error) throw error;
  const c: Record<string, string> = Object.fromEntries((data || []).map((r: { k: string; v: string }) => [r.k, r.v]));
  if (!c.vapid_public || !c.vapid_private) {
    const k = webpush.generateVAPIDKeys();
    const { error: e2 } = await sb.from("fokus_intern").insert([{ k: "vapid_public", v: k.publicKey }, { k: "vapid_private", v: k.privateKey }]);
    if (e2) throw e2;
    c.vapid_public = k.publicKey; c.vapid_private = k.privateKey;
  }
  cfg = c;
  webpush.setVapidDetails(cfg.vapid_subject, cfg.vapid_public, cfg.vapid_private);
  return cfg;
}
type Sub = { id: number; uid: string; endpoint: string; p256dh: string; auth: string };
type Rem = { uid: string; key: string; title: string; body: string; at: string };

Deno.serve(async (req: Request) => {
  if (req.method !== "POST") return new Response("nope", { status: 405 });
  let c: Record<string, string>;
  try { c = await loadCfg(); } catch (e) { console.error("cfg", e); return new Response("cfg", { status: 500 }); }
  if (!c.hook_secret || req.headers.get("x-hook-secret") !== c.hook_secret) return new Response("forbidden", { status: 403 });

  const now = Date.now();
  const { data: due, error } = await sb.from("fokus_reminders").select("uid,key,title,body,at")
    .is("sent_at", null).lte("at", new Date(now).toISOString()).gt("at", new Date(now - 30 * 60e3).toISOString()).limit(500);
  if (error) { console.error(error); return new Response("db", { status: 500 }); }
  const rems = (due || []) as Rem[];
  if (!rems.length) return Response.json({ sent: 0 });
  // Erst als verschickt markieren, damit nichts doppelt kommt
  for (const r of rems) await sb.from("fokus_reminders").update({ sent_at: new Date().toISOString() }).eq("uid", r.uid).eq("key", r.key).is("sent_at", null);
  const uids = [...new Set(rems.map((r) => r.uid))];
  const { data: subs } = await sb.from("fokus_push_subs").select("id,uid,endpoint,p256dh,auth").in("uid", uids);
  const gone: number[] = [];
  let ok = 0;
  await Promise.all(rems.flatMap((r) => ((subs || []) as Sub[]).filter((s) => s.uid === r.uid).map(async (s) => {
    const payload = JSON.stringify({ title: String(r.title || "Fluselo").slice(0, 120), body: String(r.body || "").slice(0, 300), url: "./", tag: r.key });
    try { await webpush.sendNotification({ endpoint: s.endpoint, keys: { p256dh: s.p256dh, auth: s.auth } }, payload, { TTL: 1800, urgency: "high" }); ok++; }
    catch (e) {
      const code = (e as { statusCode?: number }).statusCode;
      if (code === 404 || code === 410) gone.push(s.id); else console.error("push", code, (e as Error).message);
    }
  })));
  if (gone.length) await sb.from("fokus_push_subs").delete().in("id", gone);
  await sb.from("fokus_reminders").delete().lt("at", new Date(now - 3 * 864e5).toISOString());
  return Response.json({ sent: ok, removed: gone.length });
});
