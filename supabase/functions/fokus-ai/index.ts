// Fokus KI-Proxy: hält den Anthropic-Schlüssel geheim. Nur Admins und Konten mit einem gültigen Paket, das KI enthält (fokus_ki_ok), mit Tageslimit je Paket.
import { createClient } from "jsr:@supabase/supabase-js@2";
const MODELS: Record<string, string> = { quick: "claude-haiku-5-5", default: "claude-sonnet-5-5", complex: "claude-sonnet-5-5" };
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
  const { data: isAdmin } = await admin.from("fokus_admins").select("uid").eq("uid", uid).maybeSingle();
  const { data: acc } = await admin.from("fokus_access").select("fokus_plans(ai_per_day)").eq("uid", uid).maybeSingle();
  const { data: kiOk, error: kiErr } = await admin.rpc("fokus_ki_ok", { p_uid: uid });
  if (kiErr) { console.error("fokus-ai zugang", kiErr.message); return j({ code: "error", message: "Fehler" }, 500); }
  if (kiOk !== true) return j({ code: "not_granted", message: "KI ist für dieses Konto nicht freigeschaltet." }, 403);
  const day = new Date().toISOString().slice(0, 10);
  const { data: use } = await admin.from("fokus_usage").select("ai_calls").eq("uid", uid).eq("day", day).maybeSingle();
  const lim = (acc as any)?.fokus_plans?.ai_per_day;
  if (!isAdmin && lim != null && (use?.ai_calls ?? 0) >= lim) return j({ code: "rate_limited", message: "Tageslimit für KI erreicht." }, 429);
  await admin.from("fokus_usage").upsert({ uid, day, ai_calls: (use?.ai_calls ?? 0) + 1 });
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
  const r = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "x-api-key": key, "anthropic-version": "2023-06-01", "content-type": "application/json" },
    body: JSON.stringify({ model: MODELS[body.tier] ?? MODELS.default, max_tokens: Math.min(Number(body.max_tokens) || 1500, 3000), messages }),
  });
  const out = await r.json().catch(() => ({}));
  if (!r.ok) return j({ code: r.status === 429 ? "rate_limited" : "upstream", message: out?.error?.message ?? "Fehler" }, r.status === 429 ? 429 : 502);
  const text = (out.content ?? []).filter((c: any) => c.type === "text").map((c: any) => c.text).join("");
  return j({ text, truncated: out.stop_reason === "max_tokens" });
});
