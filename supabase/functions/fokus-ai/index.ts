// Fokus KI-Proxy: hält den Anthropic-Schlüssel geheim. Admins, Konten mit einem gültigen Paket, das KI enthält, und (wenn eingeschaltet) alle mit der Gratis-KI,
// immer nach Zustimmung und mit Tageslimit (fokus_ki_nehmen, supabase/fokus_ki_frei.sql).
import { createClient } from "jsr:@supabase/supabase-js@2";
const MODELS: Record<string, string> = { quick: "claude-haiku-5-5", default: "claude-sonnet-5-5", complex: "claude-sonnet-5-5" };
// Gratis-KI: immer das kleine Modell. Nur in einer ernsten Lage ("complex", siehe coachSend in index.html) antwortet das große.
const FREI: Record<string, string> = { complex: MODELS.complex };
// Preise in Dollar je Million Tokens [rein, raus] (platform.claude.com/docs/en/about-claude/pricing, 28.12.2026). Bei einem neuen Modell hier nachtragen.
const PREIS: Record<string, [number, number]> = { "claude-haiku-5-5": [0.1, 0.5], "claude-sonnet-5-5": [2, 10] };
const CORS = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type", "Access-Control-Allow-Methods": "POST, OPTIONS" };
const j = (o: unknown, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { ...CORS, "Content-Type": "application/json" } });

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  if (req.method !== "POST") return j({ error: "method" }, 405);
  const key = Deno.env.get("ANTHROPIC_API_KEY");
  if (!key) return j({ code: "no_key", message: "ANTHROPIC_API_KEY fehlt in den Edge-Function-Secrets." }, 500);
  const admin = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
  const token = (req.headers.get("Authorization") ?? "").replace(/^Bearer /, "");
  const { data: u } = await admin.auth.getUser(token);
  const uid = u?.user?.id;
  if (!uid) return j({ code: "not_granted", message: "Bitte anmelden." }, 401);
  let body: any;
  try { body = await req.json(); } catch { return j({ error: "bad json" }, 400); }
  const turns = Array.isArray(body.messages) ? body.messages : [];
  if (!turns.length || turns.length > 60) return j({ error: "messages" }, 400);
  let size = 0;
  const messages = turns.map((m: any, i: number) => {
    const role = m.role === "assistant" ? "assistant" : "user";
    const text = String(m.content ?? "").slice(0, 60000); size += text.length;
    const content: any[] = [];
    if (i === turns.length - 1 && role === "user" && Array.isArray(body.images)) {
      for (const im of body.images.slice(0, 3)) {
        if (typeof im?.data === "string" && im.data.length < 7_000_000 && /^image\/(jpeg|png|webp|gif)$/.test(im.type))
          content.push({ type: "image", source: { type: "base64", media_type: im.type, data: im.data } });
      }
    }
    content.push({ type: "text", text: text || "…" });
    return { role, content };
  });
  if (size > 120000) return j({ error: "too long" }, 413);
  // Zugang prüfen und zählen in einem Schritt (supabase/fokus_ki_frei.sql), sonst kämen gleichzeitige Anfragen am Tageslimit vorbei
  const { data: st, error: stErr } = await admin.rpc("fokus_ki_nehmen", { p_uid: uid });
  if (stErr) { console.error("fokus-ai zugang", stErr.message); return j({ code: "error", message: "Fehler" }, 500); }
  if (st === "limit") return j({ code: "rate_limited", grund: "tag", message: "Tageslimit für KI erreicht." }, 429);
  if (st === "pause") return j({ code: "rate_limited", grund: "monat", message: "Die kostenlose KI macht bis zum nächsten Monat Pause." }, 429);
  const frei = st === "frei";
  if (st !== "ok" && !frei) return j({ code: "not_granted", message: st === "zustimmung" ? "Bitte stimme der KI-Nutzung zuerst zu." : "KI ist für dieses Konto nicht freigeschaltet." }, 403);
  // Sehr langer Text geht gratis nie an das große Modell, sonst ließe sich das Budget schnell leeren
  const model = frei ? (size < 20000 && FREI[body.tier] || MODELS.quick) : (MODELS[body.tier] ?? MODELS.default);
  const fertig = async (rein: number, raus: number, geklappt: boolean) => {
    const [pr, pa] = PREIS[model] ?? [10, 50];
    const { error } = await admin.rpc("fokus_ki_fertig", { p_uid: uid, p_art: frei ? "frei" : "paket", p_modell: model, p_rein: rein, p_raus: raus, p_mikro: Math.ceil(rein * pr + raus * pa), p_geklappt: geklappt });
    if (error) console.error("fokus-ai kosten", error.message);
  };
  let r: Response;
  try {
    r = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "x-api-key": key, "anthropic-version": "2023-06-01", "content-type": "application/json" },
      // Nachdenken zählt als Ausgabe mit. Die Obergrenze lässt deshalb Platz für beides, sonst käme die Antwort abgeschnitten oder leer an.
      // Wie lang die Antwort wird, steht im Auftrag. Gratis und bei kleinen Aufgaben reicht wenig Nachdenken.
      body: JSON.stringify({ model, max_tokens: frei ? 3000 : 6000, output_config: { effort: frei || model === MODELS.quick ? "low" : "medium" }, messages }),
    });
  } catch { await fertig(0, 0, false); return j({ code: "upstream", message: "Fehler" }, 502); }
  const out = await r.json().catch(() => ({}));
  if (!r.ok) { await fertig(0, 0, false); return j({ code: r.status === 429 ? "rate_limited" : "upstream", message: out?.error?.message ?? "Fehler" }, r.status === 429 ? 429 : 502); }
  await fertig(Number(out.usage?.input_tokens) || 0, Number(out.usage?.output_tokens) || 0, true);
  const text = (out.content ?? []).filter((c: any) => c.type === "text").map((c: any) => c.text).join("");
  return j({ text, truncated: out.stop_reason === "max_tokens" });
});
