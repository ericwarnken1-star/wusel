// Natürliche Stimmen über ElevenLabs, hält den Schlüssel geheim. Nur Konten mit KI, die dem extra zugestimmt haben (fokus_stimme.sql), mit Tageslimit.
import { createClient } from "jsr:@supabase/supabase-js@2";
const STIMMEN: Record<string, string> = {
  lucy: "KXxZd16DiBqt82nbarJx", hannah: "zvyy63RNSf5TkjmNRMDJ", pauli: "S87WJpstXs0Ge2ukRiXJ", jonas: "GpMEuRGYD0oLjmn4ptQZ", lennart: "GoXyzBapJk3AoCJoMQl9",
};
const ZEICHEN_PRO_TAG = 5000, MAX = 1500;
const CORS = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type", "Access-Control-Allow-Methods": "POST, OPTIONS" };
const j = (o: unknown, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { ...CORS, "Content-Type": "application/json" } });

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  if (req.method !== "POST") return j({ code: "method" }, 405);
  const key = Deno.env.get("ELEVENLABS_API_KEY");
  if (!key) return j({ code: "no_key" }, 503);
  const admin = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
  const { data: u } = await admin.auth.getUser((req.headers.get("Authorization") ?? "").replace(/^Bearer /, ""));
  const uid = u?.user?.id;
  if (!uid) return j({ code: "anmelden" }, 401);
  const body = await req.json().catch(() => null);
  const text = typeof body?.text === "string" ? body.text.trim().slice(0, MAX) : "";
  const stimme = Object.hasOwn(STIMMEN, body?.voice) ? STIMMEN[body.voice] : null;
  if (!text || !stimme) return j({ code: "eingabe" }, 400);
  const { data: ok, error } = await admin.rpc("fokus_stimme_nehmen", { p_uid: uid, p_zeichen: text.length, p_limit: ZEICHEN_PRO_TAG });
  if (error) { console.error("fokus-stimme zugang", error.message); return j({ code: "error" }, 500); }
  if (ok !== "ok") return j({ code: ok }, ok === "limit" ? 429 : 403);
  const r = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${stimme}?output_format=mp3_44100_64`, {
    method: "POST",
    headers: { "xi-api-key": key, "content-type": "application/json" },
    body: JSON.stringify({ text, model_id: "eleven_flash_v2_5", language_code: "de" }),
  });
  // Nur Status und Fehlerkennung loggen, nie den vorgelesenen Text
  if (!r.ok) {
    const d = (await r.json().catch(() => null))?.detail;
    console.error("fokus-stimme elevenlabs", r.status, d?.status ?? d?.code ?? "", d?.status === "quota_exceeded" ? d.message : "");
    return j({ code: "upstream" }, 502);
  }
  return new Response(r.body, { headers: { ...CORS, "Content-Type": "audio/mpeg", "Cache-Control": "no-store" } });
});
