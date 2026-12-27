// Fluselo: verschickt fällige Erinnerungen als Push-Benachrichtigung.
// Wird jede Minute von der Datenbank aufgerufen (pg_cron → fokus_push_tick, siehe fokus_erinnern.sql), geschützt durch x-hook-secret.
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
type Rem = { uid: string; key: string; title: string; body: string; at: string; sent_at: string };
const pause = (ms: number) => new Promise((r) => setTimeout(r, ms));

// Nur an echte Push-Dienste senden (Chrome und Android, iPhone und Mac, Firefox, Windows), nie an beliebige Adressen
const DIENST = /(^|\.)(googleapis\.com|google\.com|push\.apple\.com|push\.services\.mozilla\.com|notify\.windows\.com)$/;
const erlaubt = (u: string) => { try { const x = new URL(u); return x.protocol === "https:" && !x.port && DIENST.test(x.hostname); } catch { return false; } };

// Wie fokus_push_frist in fokus_erinnern.sql: So lange lohnt sich die Zustellung noch, etwa wenn das Handy offline war
const frist = (k: string) => /(^(liste|wieder|partner)_|_f$)/.test(k) ? 6 * 3600 : 1800;
// Erinnerungen zur selben Aufgabe am selben Tag gehören zusammen. War das Handy offline, kommt nur die neueste an.
const gruppe = (k: string) => (/^t_[a-z0-9]+_\d{4}-\d{2}-\d{2}/.exec(k) || [k])[0];

async function senden(s: Sub, r: Rem): Promise<"ok" | "weg" | "nein" | "spaeter"> {
  if (!erlaubt(s.endpoint)) { console.error("unbekannter Push-Dienst", s.id); return "nein"; }
  const payload = JSON.stringify({ title: String(r.title || "Fluselo").slice(0, 120), body: String(r.body || "").slice(0, 300), url: "./", tag: r.key, at: Date.parse(r.at) });
  const topic = gruppe(r.key).replace(/[^A-Za-z0-9_-]/g, "").slice(0, 32);
  for (const warten of [0, 2000, 6000]) {
    if (warten) await pause(warten);
    const TTL = Math.max(60, Math.round(frist(r.key) - (Date.now() - Date.parse(r.at)) / 1000));
    try {
      await webpush.sendNotification({ endpoint: s.endpoint, keys: { p256dh: s.p256dh, auth: s.auth } }, payload, { TTL, urgency: "high", topic, timeout: 10000 });
      return "ok";
    } catch (e) {
      const code = (e as { statusCode?: number }).statusCode || 0;
      if (code === 404 || code === 410) return "weg";
      console.error("push", code, new URL(s.endpoint).hostname, String((e as { body?: string }).body || (e as Error).message).slice(0, 200));
      if (code >= 400 && code < 500 && code !== 408 && code !== 429) return "nein";
    }
  }
  return "spaeter";
}

async function runde() {
  const { data, error } = await sb.rpc("fokus_push_holen");
  if (error) throw error;
  // Lag der Versand still, ist zur selben Aufgabe vielleicht mehreres fällig: nur das Neueste schicken
  const neu = new Map<string, Rem>();
  for (const r of ((data || []) as Rem[]).sort((a, b) => Date.parse(a.at) - Date.parse(b.at))) neu.set(r.uid + gruppe(r.key), r);
  if (!neu.size) return;
  const { data: subs, error: e2 } = await sb.from("fokus_push_subs").select("id,uid,endpoint,p256dh,auth").in("uid", [...new Set([...neu.values()].map((r) => r.uid))]);
  const nochmal = (r: Rem) => sb.from("fokus_reminders").update({ sent_at: null }).eq("uid", r.uid).eq("key", r.key).eq("sent_at", r.sent_at);
  if (e2) { await Promise.all([...neu.values()].map(nochmal)); throw e2; }
  const weg = new Set<number>();
  let ok = 0;
  await Promise.all([...neu.values()].map(async (r) => {
    const erg = await Promise.all(((subs || []) as Sub[]).filter((s) => s.uid === r.uid).map(async (s) => { const x = await senden(s, r); if (x === "weg") weg.add(s.id); return x; }));
    ok += erg.filter((x) => x === "ok").length;
    // Kein Gerät erreicht, aber der Push-Dienst hatte nur eine Störung: Der nächste Lauf versucht es noch mal
    if (!erg.includes("ok") && erg.includes("spaeter")) await nochmal(r);
  }));
  if (weg.size) await sb.from("fokus_push_subs").delete().in("id", [...weg]);
  console.log("verschickt", ok, "abgemeldet", weg.size);
}

async function lauf() {
  // Knapp eine Minute lang alles pünktlich schicken, was in dieser Minute fällig wird. Danach übernimmt der nächste Aufruf.
  const ende = Date.now() + 55e3;
  for (;;) {
    await runde();
    const { data } = await sb.from("fokus_reminders").select("at").is("sent_at", null).gt("at", new Date().toISOString()).lte("at", new Date(ende).toISOString()).order("at").limit(1);
    if (!data || !data.length) return;
    await pause(Math.max(0, Date.parse(data[0].at) - Date.now()) + 50);
  }
}

Deno.serve(async (req: Request) => {
  if (req.method !== "POST") return new Response("nope", { status: 405 });
  let c: Record<string, string>;
  try { c = await loadCfg(); } catch (e) { console.error("cfg", e); return new Response("cfg", { status: 500 }); }
  if (!c.hook_secret || req.headers.get("x-hook-secret") !== c.hook_secret) return new Response("forbidden", { status: 403 });
  // Gleich antworten und im Hintergrund weiterarbeiten, damit der Aufruf aus der Datenbank nicht abläuft
  // @ts-ignore EdgeRuntime gibt es nur bei Supabase
  EdgeRuntime.waitUntil(lauf().catch((e) => console.error("lauf", e)));
  return Response.json({ ok: true }, { status: 202 });
});
