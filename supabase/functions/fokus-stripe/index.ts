// Stripe-Webhook: schaltet Zugänge nach Zahlung frei, verlängert bei Abo-Zahlung, beendet bei Kündigung.
// Signing Secret: fokus_intern.stripe_webhook_secret oder Secret WUSEL_STRIPE_WEBHOOK_SECRET.
// Verarbeitet nur Fluselo-Käufe (metadata.app = wusel), weil DigiFit und andere Apps dasselbe Stripe-Konto nutzen.
// client_reference_id = <uid>__<paket-id> (setzt die App). Freigeschaltet wird das Paket, dessen Preis wirklich bezahlt wurde.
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
  const now = new Date().toISOString();
  // Bei einem Fehler in der Datenbank mit 500 antworten, dann schickt Stripe das Ereignis später noch mal
  const fertig = (error: { message: string } | null) => {
    if (error) console.error("fokus-stripe", ev.type, ev.id, error.message);
    return new Response(error ? "db" : "ok", { status: error ? 500 : 200 });
  };
  if (ev.type === "checkout.session.completed" || ev.type === "checkout.session.async_payment_succeeded") {
    if (o.metadata?.app !== "wusel") return new Response("not wusel", { status: 200 });
    // Bei Lastschrift ist der Kauf abgeschlossen, aber noch nicht bezahlt. Dann kommt später async_payment_succeeded.
    if (o.payment_status === "unpaid") return new Response("not paid yet", { status: 200 });
    const [uid, wunsch] = String(o.client_reference_id ?? "").split("__");
    if (!/^[0-9a-f-]{36}$/.test(uid ?? "")) return new Response("no ref", { status: 200 });
    const { data: plaene, error: e1 } = await db.from("fokus_plans").select("id,billing,period_days,price_cents").gt("price_cents", 0).order("price_cents");
    const { data: alt, error: e2 } = await db.from("fokus_access").select("status,stripe_subscription").eq("uid", uid).maybeSingle();
    if (e1 || e2) return fertig(e1 ?? e2);
    // Die Paket-ID steht im Link und lässt sich dort ändern, der bezahlte Betrag nicht. Passt beides nicht zusammen, gilt der Betrag.
    const passt = (plaene ?? []).filter((p) => o.currency === "eur" && p.price_cents === o.amount_subtotal);
    const pl = passt.find((p) => p.id === wunsch) ?? passt[0] ?? plaene?.[0];
    const note = ["Stripe " + (o.id ?? "")];
    if (!passt.length) note.push(`Betrag ${o.amount_subtotal} ${o.currency} passt zu keinem Paket (gewünscht: ${String(wunsch ?? "").slice(0, 40)}), bitte prüfen`);
    if (alt?.stripe_subscription && alt.stripe_subscription !== o.subscription) note.push(`vorheriges Abo ${alt.stripe_subscription}, bitte prüfen`);
    if (alt?.status === "paused") note.push("hat bezahlt, ist aber pausiert");
    const { error } = await db.from("fokus_access").upsert({
      uid, plan_id: pl?.id ?? null, status: alt?.status === "paused" ? "paused" : "active",
      valid_until: pl?.billing === "einmalig" ? null : addDays((pl?.period_days ?? 31) + 2),
      stripe_customer: o.customer ?? null, stripe_subscription: o.subscription ?? null, cancel_requested_at: null, updated_at: now, note: note.join(" · "),
    });
    if (error?.code === "23503") { console.error("fokus-stripe: bezahlt, aber das Konto gibt es nicht mehr", o.id); return new Response("no user", { status: 200 }); }
    return fertig(error);
  }
  // „Pausiert“ setzt nur die Verwaltung, und nur sie hebt es wieder auf
  if (ev.type === "invoice.paid" && invSub) {
    const end = o.lines?.data?.[0]?.period?.end;
    if (!end) return new Response("no period", { status: 200 });
    const { error: e1 } = await db.from("fokus_access").update({ valid_until: new Date((end + 2 * 86400) * 1000).toISOString(), updated_at: now }).eq("stripe_subscription", invSub);
    const { error: e2 } = await db.from("fokus_access").update({ status: "active" }).eq("stripe_subscription", invSub).neq("status", "paused");
    return fertig(e1 ?? e2);
  }
  if (ev.type === "customer.subscription.deleted") {
    // Das Abo gibt es nicht mehr. Bliebe die Nummer stehen, zeigte die App weiter „kündigen“, und die Kündigung schlüge bei Stripe fehl.
    const { data: weg, error: e1 } = await db.from("fokus_access").select("uid,status").eq("stripe_subscription", o.id);
    let error = e1;
    for (const z of weg ?? []) error = (await db.from("fokus_access").update({ status: z.status === "paused" ? "paused" : "ended", stripe_subscription: null, updated_at: now }).eq("uid", z.uid).eq("stripe_subscription", o.id)).error ?? error;
    return fertig(error);
  }
  return new Response("ok", { status: 200 });
});
