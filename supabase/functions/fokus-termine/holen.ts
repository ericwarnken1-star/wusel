// Holt einen Kalender-Link. Die Adresse kommt von außen, deshalb: nur https, nur öffentliche Rechner, auch nach jeder Weiterleitung.
export class Fehler extends Error { code: string; constructor(code: string) { super(code); this.code = code; } }
const MAX = 8e6, ZEIT = 15000;

/** Räumt auf, was Leute einfügen. Wirft „adresse“, „google“ (falscher Google-Link) oder „eigen“ (Fluselos eigener Link). */
export function sauber(roh: string, eigenerHost = ""): string {
  let s = String(roh || "").trim().replace(/^<|>$/g, "").replace(/^(webcals?|http|feed):\/\//i, "https://");
  if (!/^https:\/\//i.test(s) && /^[\w-]+(\.[\w-]+)+\//.test(s)) s = "https://" + s;
  let u: URL;
  try { u = new URL(s); } catch { throw new Fehler("adresse"); }
  if (u.protocol !== "https:" || u.username || u.password || (u.port && u.port !== "443") || s.length > 2000) throw new Fehler("adresse");
  const h = u.hostname.toLowerCase();
  if (h === eigenerHost && /\/fokus-cal\//.test(u.pathname)) throw new Fehler("eigen");
  if (h === "calendar.google.com" && !/^\/calendar\/ical\/.+\.ics$/.test(u.pathname)) throw new Fehler("google");
  // Outlook zeigt zwei Links nebeneinander, HTML und ICS
  if (/^outlook\.(live|office365|office)\.com$/.test(h)) u.pathname = u.pathname.replace(/\.html$/i, ".ics");
  // Zahlen-Adressen und Namen ohne Punkt gehören nie zu einem Kalender-Anbieter
  if (!/^[a-z0-9.-]+\.[a-z][a-z0-9-]*$/.test(h) || /\.(local|localhost|internal|intranet|lan|home|corp|arpa|test|invalid)$/.test(h)) throw new Fehler("adresse");
  u.hash = "";
  return u.href;
}
/** true: Adresse gehört nicht ins öffentliche Netz */
export function privat(ip: string): boolean {
  const a = ip.toLowerCase();
  const v4 = /(?:^|:)(\d+)\.(\d+)\.(\d+)\.(\d+)$/.exec(a);
  if (v4) { const [x, y, z] = v4.slice(1).map(Number); return x === 0 || x === 10 || x === 127 || x >= 224 || (x === 100 && y >= 64 && y < 128) || (x === 169 && y === 254) || (x === 172 && y >= 16 && y < 32) || (x === 192 && y === 168) || (x === 192 && y === 0 && z === 0) || (x === 198 && (y === 18 || y === 19)); }
  return !/^[23]/.test(a); // öffentliches IPv6 beginnt mit 2 oder 3
}
type Netz = { fetch: typeof fetch; dns: (h: string) => Promise<string[]> };

export async function hole(url: string, netz: Netz): Promise<string> {
  const stopp = AbortSignal.timeout(ZEIT);
  try {
    for (let i = 0; i < 5; i++) {
      const ips = await netz.dns(new URL(url).hostname);
      if (!ips.length) throw new Fehler("erreichbar");
      if (ips.some(privat)) throw new Fehler("adresse");
      const r = await netz.fetch(url, { redirect: "manual", signal: stopp, headers: { Accept: "text/calendar, */*;q=0.5", "User-Agent": "Mozilla/5.0 (compatible; Kalender-Abo)" } });
      if (r.status >= 300 && r.status < 400) {
        const l = r.headers.get("location");
        await r.body?.cancel();
        if (!l) throw new Fehler("erreichbar");
        url = sauber(new URL(l, url).href);
        continue;
      }
      if (!r.ok || !r.body) { await r.body?.cancel(); throw new Fehler([401, 403, 404, 410].includes(r.status) ? "zu" : "erreichbar"); }
      const teile: Uint8Array[] = [], lese = r.body.getReader();
      let n = 0;
      for (;;) {
        const { done, value } = await lese.read();
        if (done) break;
        n += value.length;
        if (n > MAX) { await lese.cancel(); throw new Fehler("gross"); }
        teile.push(value);
      }
      const alles = new Uint8Array(n);
      n = 0;
      for (const t of teile) { alles.set(t, n); n += t.length; }
      const text = new TextDecoder().decode(alles).replace(/^\uFEFF/, "");
      if (!/^\s*BEGIN:VCALENDAR/i.test(text)) throw new Fehler("kein_kalender");
      return text;
    }
    throw new Fehler("erreichbar");
  } catch (e) { throw e instanceof Fehler ? e : new Fehler("erreichbar"); }
}
