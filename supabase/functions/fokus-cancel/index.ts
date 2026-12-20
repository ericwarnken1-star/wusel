// Kündigung per Knopf: beendet das Stripe-Abo zum Ende der bezahlten Zeit und bestätigt sofort.
import Stripe from "npm:stripe@17.4.0";
import { createClient } from "jsr:@supabase/supabase-js@2";
const CORS = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type", "Access-Control-Allow-Methods": "POST, OPTIONS" };
const j = (o: unknown, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { ...CORS, "Content-Type": "application/json" } });
Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
  const { data: u } = await db.auth.getUser((req.headers.get("Authorization") ?? "").replace(/^Bearer /, ""));
  const uid = u?.user?.id; if (!uid) return j({ message: "Bitte anmelden." }, 401);
  const { data: acc } = await db.from("fokus_access").select("stripe_subscription,valid_until,status").eq("uid", uid).maybeSingle();
  let until = acc?.valid_until ?? null;
  if (acc?.stripe_subscription && Deno.env.get("STRIPE_SECRET_KEY")) {
    const stripe = new Stripe(Deno.env.get("STRIPE_SECRET_KEY")!, { httpClient: Stripe.createFetchHttpClient() });
    try { const s = await stripe.subscriptions.update(acc.stripe_subscription, { cancel_at_period_end: true }); until = new Date(s.current_period_end * 1000).toISOString(); }
    catch (e) { console.error(e); }
  }
  const now = new Date().toISOString();
  await db.from("fokus_access").update({ cancel_requested_at: now, updated_at: now }).eq("uid", uid);
  return j({ ok: true, at: now, until, email: u.user.email });
});
