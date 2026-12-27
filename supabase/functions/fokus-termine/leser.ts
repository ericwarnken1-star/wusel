// Liest einen fremden Kalender (ICS) und gibt die Termine eines Zeitraums zurück. Reine Logik ohne Netz und Datenbank, damit sie sich testen lässt.
// ICAL ist das Paket ical.js. Es kommt von außen, weil Deno und Node es unterschiedlich laden.

/** Mit Uhrzeit: start und ende in ms. Ganztägig: tag und bis (erster Tag danach) als JJJJ-MM-TT. frei: blockt keine Zeit. */
export type Termin = { id: string; titel: string; start?: number; ende?: number; tag?: string; bis?: string; frei?: boolean };
// deno-lint-ignore no-explicit-any
type Any = any;
const TAG = 864e5, MAX = 400;
const pad = (n: number) => String(n).padStart(2, "0");
const keyOf = (ms: number) => { const d = new Date(ms); return `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}`; };

/* ---- Zeitzonen ---- */
const FMT = new Map<string, Intl.DateTimeFormat | null>();
function fmt(tz: string) {
  if (!FMT.has(tz)) {
    let f: Intl.DateTimeFormat | null = null;
    try { f = new Intl.DateTimeFormat("en-US", { timeZone: tz, hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit" }); } catch { /* kennt der Server nicht */ }
    FMT.set(tz, f);
  }
  return FMT.get(tz)!;
}
function wall(ms: number, tz: string) {
  const p = Object.fromEntries(fmt(tz).formatToParts(new Date(ms)).map((x) => [x.type, x.value]));
  return Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour, +p.minute, +p.second);
}
/** Ortszeit (als wäre sie UTC) in echte Zeit, Sommerzeit inklusive */
function echt(want: number, tz: string) { let t = want - (wall(want, tz) - want); t += want - wall(t, tz); return t; }
// Outlook schreibt Windows-Namen statt „Europe/Berlin“
const WINDOWS: Record<string, string> = {
  "W. Europe Standard Time": "Europe/Berlin", "Central Europe Standard Time": "Europe/Budapest", "Central European Standard Time": "Europe/Warsaw", "Romance Standard Time": "Europe/Paris",
  "GMT Standard Time": "Europe/London", "Greenwich Standard Time": "Atlantic/Reykjavik", "E. Europe Standard Time": "Europe/Chisinau", "FLE Standard Time": "Europe/Kiev", "GTB Standard Time": "Europe/Bucharest",
  "Turkey Standard Time": "Europe/Istanbul", "Russian Standard Time": "Europe/Moscow", "Eastern Standard Time": "America/New_York", "Central Standard Time": "America/Chicago", "Mountain Standard Time": "America/Denver",
  "Pacific Standard Time": "America/Los_Angeles", "India Standard Time": "Asia/Kolkata", "China Standard Time": "Asia/Shanghai", "Tokyo Standard Time": "Asia/Tokyo", "AUS Eastern Standard Time": "Australia/Sydney",
};
/** Name aus der Datei in einen, den der Server kennt. Manche Programme hängen etwas davor, z. B. „/citadel.org/20210210_1/Europe/Berlin“. */
function zone(id: string) {
  if (!id) return "";
  if (WINDOWS[id]) return WINDOWS[id];
  if (/^(utc|gmt|z)$/i.test(id)) return "UTC";
  for (const n of [id, /[A-Z]\w+\/[A-Z][\w+-]+(?:\/[A-Z][\w+-]+)?$/.exec(id)?.[0]]) if (n && /\//.test(n) && !n.startsWith("/") && fmt(n)) return n;
  return "";
}

/* ---- Vorsortieren: Große Kalender reichen Jahre zurück. Nur was in den Zeitraum fallen kann, wird genau gelesen. ---- */
const ymd = (s?: string) => (s ? Date.UTC(+s.slice(0, 4), +s.slice(4, 6) - 1, +s.slice(6, 8)) : NaN);
const wert = (b: string, n: string) => new RegExp(`^${n}(?:;[^\\n]*)?:(\\d{8})`, "mi").exec(b)?.[1];
function lohnt(b: string, von: number, bis: number) {
  const nah = (t: number) => t >= von - 2 * TAG && t <= bis + 2 * TAG;
  const s = ymd(wert(b, "DTSTART")), r = ymd(wert(b, "RECURRENCE-ID"));
  if (r) return nah(r) || nah(s); // geänderter Einzeltermin einer Serie
  if (!(s <= bis + 2 * TAG)) return false;
  const regel = /^RRULE[^\n]*/mi.exec(b)?.[0];
  if (regel) { const u = ymd(/UNTIL=(\d{8})/i.exec(regel)?.[1]); return !(u < von - 40 * TAG); }
  if (/^RDATE/mi.test(b)) return true;
  const e = ymd(wert(b, "DTEND"));
  return (e || s + 40 * TAG) >= von - 2 * TAG;
}

/** Name des Kalenders, oder "" */
export function kalenderName(text: string) {
  const m = /^X-WR-CALNAME(?:;[^:\r\n]*)?:(.*(?:\r?\n[ \t].*)*)/mi.exec(text);
  return m ? m[1].replace(/\r?\n[ \t]/g, "").replace(/\\n/gi, " ").replace(/\\(.)/g, "$1").trim().slice(0, 60) : "";
}

export function termine(ICAL: Any, roh: string, von: number, bis: number, heim: string): Termin[] {
  const text = roh.replace(/\r\n?/g, "\n").replace(/\n[ \t]/g, ""), standard = zone(heim) || "Europe/Berlin";
  const inKal = zone(/^X-WR-TIMEZONE:(.+)$/mi.exec(text)?.[1].trim() || "") || standard;
  const teile = (n: string) => text.match(new RegExp(`^BEGIN:${n}\\n[\\s\\S]*?\\nEND:${n}[ \\t]*$`, "gmi")) || [];
  const lies = (b: string) => { try { return new ICAL.Component(ICAL.parse(b)); } catch { return null; } };
  // Unbekannte Zeitzonen beschreibt die Datei selbst
  const eigene = new Map<string, Any>();
  for (const b of teile("VTIMEZONE")) { const id = /^TZID[^:\n]*:(.+)$/mi.exec(b)?.[1].trim() || ""; if (id && !zone(id)) { const c = lies(b); if (c) try { eigene.set(id, new ICAL.Timezone(c)); } catch { /* dann gilt die Zeitzone des Kalenders */ } } }

  type Zeit = { ms: number; ganz: boolean };
  // t: ICAL.Time, tzid: aus der Datei. Rechnet immer mit der Uhrzeit, die dasteht.
  const zeit = (t: Any, tzid: string): Zeit => {
    const w = Date.UTC(t.year, t.month - 1, t.day, t.hour, t.minute, t.second);
    if (t.isDate) return { ms: w, ganz: true };
    if (t.zone && t.zone.tzid === "UTC") return { ms: w, ganz: false };
    const z = zone(tzid), e = !z && eigene.get(tzid);
    if (e) { const k = t.clone(); k.zone = e; return { ms: w - e.utcOffset(k) * 1000, ganz: false }; }
    return { ms: echt(w, z || inKal), ganz: false };
  };
  const tz = (p: Any) => String(p.getParameter("tzid") || "").trim();
  const erste = (c: Any, n: string) => { const p = c.getFirstProperty(n), v = p && p.getFirstValue(); return v && typeof v.year === "number" ? { p, v, z: zeit(v, tz(p)) } : null; };
  const alle = (c: Any, n: string) => c.getAllProperties(n).flatMap((p: Any) => p.getValues().map((v: Any) => ({ p, v: v && v.start ? v.start : v })).filter((x: Any) => x.v && typeof x.v.year === "number").map((x: Any) => zeit(x.v, tz(p)) as Zeit));

  const out: Termin[] = [];
  const raus = (c: Any, uid: string, s: Zeit, dauer: number) => {
    if (out.length >= MAX * 4 || /^cancelled$/i.test(String(c.getFirstPropertyValue("status") || ""))) return;
    const titel = String(c.getFirstPropertyValue("summary") || "").replace(/\s+/g, " ").trim().slice(0, 140) || "Termin";
    const frei = /^transparent$/i.test(String(c.getFirstPropertyValue("transp") || "")) || /^free$/i.test(String(c.getFirstPropertyValue("x-microsoft-cdo-busystatus") || ""));
    const e = s.ms + dauer;
    if (s.ganz) { const h = Math.max(TAG, Math.round(dauer / TAG) * TAG); if (s.ms + h > von - TAG && s.ms <= bis) out.push({ id: `${uid}|${keyOf(s.ms)}`, titel, tag: keyOf(s.ms), bis: keyOf(s.ms + h), ...(frei ? { frei } : {}) }); }
    else if ((e > von || (e === s.ms && e >= von)) && s.ms < bis) out.push({ id: `${uid}|${s.ms}`, titel, start: s.ms, ende: e, ...(frei ? { frei } : {}) });
  };

  const serien = new Map<string, Any[]>(), einzeln: Any[] = [], ersetzt = new Map<string, Set<number>>();
  for (const b of teile("VEVENT")) {
    if (!lohnt(b, von, bis)) continue;
    // Eigene Einträge aus Fluselo stehen dort schon als Aufgabe
    if (/^UID:.*@wusel[ \t]*$/mi.test(b)) continue;
    const c = lies(b);
    if (!c) continue;
    const uid = String(c.getFirstPropertyValue("uid") || b.length);
    const r = erste(c, "recurrence-id");
    if (r) { ersetzt.set(uid, (ersetzt.get(uid) || new Set()).add(r.z.ms)); einzeln.push([uid, c]); }
    else serien.set(uid, [...(serien.get(uid) || []), c]);
  }
  const dauerVon = (c: Any, s: Zeit) => {
    const e = erste(c, "dtend");
    if (e) return Math.max(0, e.z.ms - s.ms);
    const d = c.getFirstPropertyValue("duration");
    return d && typeof d.toSeconds === "function" ? Math.max(0, d.toSeconds() * 1000) : s.ganz ? TAG : 0;
  };
  for (const [uid, c] of einzeln) { const s = erste(c, "dtstart"); if (s) raus(c, uid, s.z, dauerVon(c, s.z)); }
  for (const [uid, l] of serien) for (const c of l) {
    try {
      const s = erste(c, "dtstart");
      if (!s) continue;
      const dauer = dauerVon(c, s.z), weg = ersetzt.get(uid) || new Set<number>(), aus = alle(c, "exdate"), ausMs = new Set(aus.map((x: Zeit) => x.ms)), ausTag = new Set(aus.filter((x: Zeit) => x.ganz).map((x: Zeit) => keyOf(x.ms)));
      const schon = new Set<number>();
      const nimm = (z: Zeit, w: number) => { if (schon.has(z.ms) || weg.has(z.ms) || ausMs.has(z.ms) || ausTag.has(keyOf(w))) return; schon.add(z.ms); raus(c, uid, z, dauer); };
      const uhr = (t: Any) => Date.UTC(t.year, t.month - 1, t.day, t.hour, t.minute, t.second);
      const regeln = c.getAllProperties("rrule").map((p: Any) => p.getFirstValue());
      if (!regeln.length) nimm(s.z, uhr(s.v));
      for (const regel of regeln) {
        const r = regel.clone(), ende = r.until;
        r.until = null; // selbst vergleichen, sonst zählt UTC gegen Ortszeit
        const u = !ende ? Infinity : ende.isDate ? uhr(ende) + TAG - 1 : null, uz = u === null ? zeit(ende, tz(s.p)).ms : Infinity;
        const an = s.v.clone();
        // Tägliche und wöchentliche Serien laufen oft seit Jahren: in ganzen Schritten bis kurz vor den Zeitraum springen
        const schritt = r.freq === "DAILY" ? r.interval : r.freq === "WEEKLY" ? 7 * r.interval : 0, vor = Math.floor((von - dauer - 3 * TAG - uhr(an)) / TAG / (schritt || 1));
        if (schritt && !r.count && !r.parts.BYSETPOS && vor > 1) an.adjust((vor - 1) * schritt, 0, 0, 0);
        const it = r.iterator(an);
        for (let i = 0; i < 20000; i++) {
          const t = it.next();
          if (!t) break;
          const z = zeit(t, tz(s.p)), w = uhr(t);
          if (z.ms >= bis + TAG || (u !== null && w > u) || z.ms > uz) break;
          if (z.ms + Math.max(dauer, TAG) > von - TAG) nimm(z, w);
        }
      }
      for (const z of alle(c, "rdate")) nimm(z, z.ms);
    } catch { /* ein kaputter Termin soll die anderen nicht aufhalten */ }
  }
  const pos = (t: Termin) => t.start ?? Date.parse(t.tag!);
  return out.sort((a, b) => pos(a) - pos(b)).slice(0, MAX);
}
