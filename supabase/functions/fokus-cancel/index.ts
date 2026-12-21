// Kündigung per Knopf: beendet das Stripe-Abo zum Ende der bezahlten Zeit. Klappt das bei Stripe nicht, wird es gemeldet und in der Verwaltung vermerkt.
import Stripe from "npm:stripe@17.4.0";
import { createClient } from "jsr:@supabase/supabase-js@2";
const CORS = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type", "Access-Control-Allow-Methods": "POST, OPTIONS" };
const j = (o: unknown, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { ...CORS, "Content-Type": "application/json" } });
Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
  const { data: u } = await db.auth.getUser((req.headers.get("Authorization") ?? "").replace(/^Bearer /, ""));
  const uid = u?.user?.id; if (!uid) return j({ message: "Bitte anmelden." }, 401);
  const { data: acc } = await db.from("fokus_access").select("stripe_subscription,valid_until,status,note").eq("uid", uid).maybeSingle();
  const now = new Date().toISOString();
  let until = acc?.valid_until ?? null;
  // stripe: true = Abo bei Stripe zum Periodenende gekündigt, false = hat nicht geklappt, null = kein Stripe-Abo
  let stripeOk: boolean | null = null;
  if (acc?.stripe_subscription) {
    const key = Deno.env.get("STRIPE_SECRET_KEY");
    if (key) {
      try {
        const stripe = new Stripe(key, { httpClient: Stripe.createFetchHttpClient() });
        const s = await stripe.subscriptions.update(acc.stripe_subscription, { cancel_at_period_end: true });
        stripeOk = !!s.cancel_at_period_end;
        const end = (s as any).current_period_end ?? (s as any).items?.data?.[0]?.current_period_end;
        if (end) until = new Date(end * 1000).toISOString();
      } catch (e) { console.error("fokus-cancel stripe", e); stripeOk = false; }
    } else { console.error("fokus-cancel: STRIPE_SECRET_KEY fehlt"); stripeOk = false; }
  }
  // Die Kündigung ist eingegangen, auch wenn Stripe sie nicht annimmt. Dann sieht die Verwaltung es in der Notiz.
  const upd: Record<string, unknown> = { cancel_requested_at: now, updated_at: now };
  if (stripeOk === false) upd.note = `${acc?.note ? acc.note + " · " : ""}Kündigung ${now.slice(0, 10)}: bei Stripe NICHT beendet, bitte von Hand kündigen`.slice(0, 500);
  const { error } = await db.from("fokus_access").update(upd).eq("uid", uid);
  if (error) { console.error("fokus-cancel db", error); return j({ message: "Speichern fehlgeschlagen." }, 500); }
  return j({ ok: true, stripe: stripeOk, at: now, until: stripeOk === false ? null : until, email: u.user.email });
});
