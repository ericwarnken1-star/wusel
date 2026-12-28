// Fluselo: Hinweis per E-Mail bei Support-Tickets. Wird von der Datenbank aufgerufen (fokus_ticket_mail in fokus_support.sql), geschützt durch x-hook-secret.
// Jede Nacht löscht sie außerdem Bilder und Videos, die zu keinem Ticket mehr gehören.
// In der Mail steht nie, was jemand geschrieben hat, nur dass etwas da ist. Gelesen und geantwortet wird in der Verwaltung und in der App.
// Versand über die Secrets SMTP_USER und SMTP_PASS (Gmail mit App-Passwort), dieselben wie bei DigiFit. Fehlen sie, gibt es keine Mail, das Ticket ist trotzdem da.
import { createClient } from "npm:@supabase/supabase-js@2";
import nodemailer from "npm:nodemailer@6";

const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });
const WEB = "https://fluselo.pages.dev";
const THEMA: Record<string, string> = { fehler: "Etwas klappt nicht", konto: "Konto und Anmelden", erinnerung: "Erinnerungen", partner: "Partner-Modus", idee: "Idee oder Wunsch", anderes: "Etwas anderes" };
const mailVon = async (uid: string) => (await db.auth.admin.getUserById(uid)).data.user?.email ?? "";

Deno.serve(async (req: Request) => {
  if (req.method !== "POST") return new Response("nope", { status: 405 });
  const { data: s } = await db.from("fokus_intern").select("v").eq("k", "hook_secret").maybeSingle();
  if (!s?.v || req.headers.get("x-hook-secret") !== s.v) return new Response("forbidden", { status: 403 });
  const { ticket, art } = await req.json().catch(() => ({}));
  if (art === "raeumen") {
    const { data: w, error } = await db.rpc("fokus_support_waisen");
    if (error) { console.error("fokus-support raeumen", error.message); return Response.json({ ok: false }, { status: 500 }); }
    const namen = (w ?? []) as string[];
    for (let i = 0; i < namen.length; i += 100) {
      const { error: e } = await db.storage.from("fokus-support").remove(namen.slice(i, i + 100));
      if (e) { console.error("fokus-support raeumen", e.message); return Response.json({ ok: false }, { status: 500 }); }
    }
    return Response.json({ ok: true, weg: namen.length });
  }
  const { data: t } = await db.from("fokus_tickets").select("id,uid,thema").eq("id", Number(ticket) || 0).maybeSingle();
  if (!t) return new Response("weg", { status: 404 });

  let an: string[], betreff: string, text: string;
  if (art === "antwort") {
    an = [await mailVon(t.uid)];
    betreff = "Du hast eine Antwort vom Fluselo-Support";
    text = `Hallo,\n\nauf deine Anfrage Nr. ${t.id} ist eine Antwort da. Du findest sie in Fluselo im Profil unter „Fragen und Support“:\n${WEB}\n\nAntworte bitte dort und nicht auf diese E-Mail.\n\nViele Grüße\nFluselo`;
  } else {
    // Kommt sehr viel auf einmal, reicht ein Hinweis. Sonst sperrt Gmail den Versand.
    const { count } = await db.from("fokus_tickets").select("id", { count: "exact", head: true }).eq("status", "offen").gte("updated_at", new Date(Date.now() - 3600e3).toISOString());
    if ((count ?? 0) > 20) return Response.json({ ok: false, grund: "viele" });
    const { data: a } = await db.from("fokus_admins").select("uid");
    an = await Promise.all((a ?? []).map((x: { uid: string }) => mailVon(x.uid)));
    betreff = `Fluselo-Support: Ticket ${t.id} wartet (${THEMA[t.thema] ?? t.thema})`;
    text = `Im Support wartet Ticket ${t.id}, Thema: ${THEMA[t.thema] ?? t.thema}.\n\nLesen und antworten:\n${WEB}/admin.html#support\n\nWas die Person geschrieben hat, steht aus Datenschutzgründen nur in der Verwaltung.`;
  }
  an = an.filter(Boolean);
  const user = Deno.env.get("SMTP_USER"), pass = Deno.env.get("SMTP_PASS");
  if (!an.length || !user || !pass) { console.error("fokus-support: keine Mail,", an.length ? "SMTP fehlt" : "kein Empfänger"); return Response.json({ ok: false }); }
  try {
    const post = nodemailer.createTransport({ host: Deno.env.get("SMTP_HOST") ?? "smtp.gmail.com", port: 465, secure: true, auth: { user, pass } });
    for (const to of an) await post.sendMail({ from: `Fluselo <${user}>`, to, subject: betreff, text });
    console.log("fokus-support", art === "antwort" ? "antwort" : "neu", t.id);
    return Response.json({ ok: true });
  } catch (e) { console.error("fokus-support mail", String(e).slice(0, 200)); return Response.json({ ok: false }, { status: 502 }); }
});
