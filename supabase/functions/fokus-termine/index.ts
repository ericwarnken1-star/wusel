// Fluselo: zeigt Termine aus dem eigenen Kalender (Google, Apple, Outlook, Dienstplan) in der App.
// Der Kalender-Link liegt nur auf dem Server. Termine werden geholt und durchgereicht, nicht gespeichert und nicht protokolliert.
import { createClient } from "npm:@supabase/supabase-js@2";
import ICAL from "npm:ical.js@2.2.1";
import { kalenderName, termine, type Termin } from "./leser.ts";
import { Fehler, hole, sauber } from "./holen.ts";

const sb = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });
const HOST = new URL(Deno.env.get("SUPABASE_URL")!).hostname, TAGE = 14;
const CORS = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type", "Access-Control-Allow-Methods": "POST, OPTIONS" };
const j = (o: unknown, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { ...CORS, "Content-Type": "application/json", "Cache-Control": "no-store" } });
const dns = async (h: string) => (await Promise.all((["A", "AAAA"] as const).map((t) => Deno.resolveDns(h, t).catch(() => [] as string[])))).flat();
const netz = { fetch: (u: string | URL | Request, o?: RequestInit) => fetch(u, o), dns };
type Zeile = { id: string; url: string; name: string };

/** Heute, gestern (Nachteulen) und zwei Wochen voraus */
const lies = (text: string, tz: string) => { const n = Date.now(); return termine(ICAL, text, n - 36 * 36e5, n + TAGE * 864e5, tz); };

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  if (req.method !== "POST") return j({ fehler: "methode" }, 405);
  const { data: u } = await sb.auth.getUser((req.headers.get("Authorization") ?? "").replace(/^Bearer /, ""));
  const uid = u?.user?.id;
  if (!uid) return j({ fehler: "anmelden" }, 401);
  const ok = await sb.rpc("fokus_zugang_ok", { p_uid: uid });
  if (ok.error) { console.error("zugang", ok.error.message); return j({ fehler: "server" }, 500); }
  if (ok.data !== true) return j({ fehler: "zugang" }, 403);
  const b = await req.json().catch(() => ({})) as { was?: string; url?: string; id?: string; tz?: string };
  const tz = typeof b.tz === "string" && b.tz.length < 60 ? b.tz : "Europe/Berlin";
  try {
    if (b.was === "neu") {
      // Erst lesen, dann merken: So landet nur ein Link in der Liste, der auch klappt
      const url = sauber(String(b.url ?? "").slice(0, 3000), HOST), text = await hole(url, netz);
      const { error } = await sb.from("fokus_cal_in").insert({ uid, url, name: kalenderName(text) || new URL(url).hostname.replace(/^www\./, "").slice(0, 60) });
      if (error && error.code !== "23505") { if (/too_many/.test(error.message)) throw new Fehler("zuviele"); throw error; }
    } else if (b.was === "weg") {
      if (!/^[0-9a-f-]{36}$/.test(b.id ?? "")) return j({ fehler: "anfrage" }, 400);
      const { error } = await sb.from("fokus_cal_in").delete().eq("uid", uid).eq("id", b.id!);
      if (error) throw error;
    } else if (b.was !== "termine") return j({ fehler: "anfrage" }, 400);

    const { data, error } = await sb.from("fokus_cal_in").select("id,url,name").eq("uid", uid).order("created_at");
    if (error) throw error;
    // Klemmt ein Kalender, kommen die anderen trotzdem. fehler sagt der App, welcher hängt.
    const l = await Promise.all((data as Zeile[]).map(async (k) => {
      try { return { id: k.id, name: k.name, termine: lies(await hole(sauber(k.url, HOST), netz), tz) }; }
      catch (e) { return { id: k.id, name: k.name, termine: [] as Termin[], fehler: e instanceof Fehler ? e.code : "erreichbar" }; }
    }));
    return j({ kalender: l });
  } catch (e) {
    if (e instanceof Fehler) return j({ fehler: e.code }, 422);
    console.error("termine", (e as { message?: string })?.message);
    return j({ fehler: "server" }, 500);
  }
});
