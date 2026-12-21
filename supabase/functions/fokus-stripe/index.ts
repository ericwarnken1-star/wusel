// Stripe-Webhook: schaltet Zugänge nach Zahlung frei, verlängert bei Abo-Zahlung, beendet bei Kündigung.
// Signing Secret: fokus_intern.stripe_webhook_secret oder Secret WUSEL_STRIPE_WEBHOOK_SECRET.
// Verarbeitet nur Fluselo-Käufe (metadata.app = wusel), weil DigiFit und andere Apps dasselbe Stripe-Konto nutzen.
// client_reference_id = <uid>__<paket-id> (setzt die App).
import Stripe from "npm:stripe@17.4.0";
import { createClient } from "jsr:@supabase/supabase-js@2";
const stripe = new Stripe(Deno.env.get("STRIPE_SECRET_KEY") ?? "sk_unused", { httpClient: Stripe.createFetchHttpClient() });
const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
const addDays = (d: number) => new Date(Date.now() + d * 864e5).toISOString();

Deno.serve(async (req) => {
  const sig = req.headers.get("stripe-signature");
  if (!sig) return new Response("missing signature", { status: 400 });
  const { data: sec } = await db.from("fokus_intern").select("v").eq("k", "stripe_webhook_secret").maybeSingle();
  const secret = sec?.v ?? Deno.env.get("WUSEL_STRIPE_WEBHOOK_SECRET");
  if (!secret) return new Response("missing secret", { status: 500 });
  let ev: Stripe.Event;
  try { ev = await stripe.webhooks.constructEventAsync(await req.text(), sig, secret, undefined, Stripe.createSubtleCryptoProvider()); }
  catch { return new Response("bad signature", { status: 400 }); }
  const o: any = ev.data.object;
  // Neuere Stripe-Versionen liefern die Abo-ID der Rechnung an anderer Stelle
  const invSub = o.subscription ?? o.parent?.subscription_details?.subscription;
  if (ev.type === "checkout.session.completed") {
    if (o.metadata?.app !== "wusel") return new Response("not wusel", { status: 200 });
    const [uid, plan] = String(o.client_reference_id ?? "").split("__");
    if (!/^[0-9a-f-]{36}$/.test(uid ?? "")) return new Response("no ref", { status: 200 });
    const { data: pl } = await db.from("fokus_plans").select("id,billing,period_days").eq("id", plan).maybeSingle();
    const valid = pl?.billing === "einmalig" ? null : addDays((pl?.period_days ?? 31) + 2);
    await db.from("fokus_access").upsert({ uid, plan_id: pl?.id ?? null, status: "active", valid_until: valid, stripe_customer: o.customer ?? null, stripe_subscription: o.subscription ?? null, updated_at: new Date().toISOString(), note: "Stripe " + (o.id ?? "") });
  } else if (ev.type === "invoice.paid" && invSub) {
    const end = o.lines?.data?.[0]?.period?.end;
    if (end) await db.from("fokus_access").update({ status: "active", valid_until: new Date((end + 2 * 86400) * 1000).toISOString(), updated_at: new Date().toISOString() }).eq("stripe_subscription", invSub);
  } else if (ev.type === "customer.subscription.deleted") {
    await db.from("fokus_access").update({ status: "ended", updated_at: new Date().toISOString() }).eq("stripe_subscription", o.id);
  }
  return new Response("ok", { status: 200 });
});
