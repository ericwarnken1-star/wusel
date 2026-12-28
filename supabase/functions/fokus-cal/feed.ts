// Baut aus den Fluselo-Aufgaben einen Kalender (ICS). Reine Logik ohne Datenbank, damit sie sich testen lässt.
export type Task = {
  kind?: string; title?: string; slot?: string; plan?: string; due?: string; dueSlot?: string; mins?: number;
  done?: boolean; doneAt?: number; repeat?: string; repDay?: number; repEvery?: number; repStart?: string; repTag?: number; frist?: boolean; lastReset?: string; example?: boolean; kal?: string;
};
export const DAYS = 60; // so weit reichen Routinen voraus
const pad = (n: number) => String(n).padStart(2, "0");
const toMin = (s?: string) => { const m = /^(\d{1,2}):(\d{2})$/.exec(s || ""); return m && +m[1] < 24 && +m[2] < 60 ? +m[1] * 60 + +m[2] : null; };

function wall(ms: number, tz: string) {
  const p = Object.fromEntries(new Intl.DateTimeFormat("en-US", { timeZone: tz, hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit" })
    .formatToParts(new Date(ms)).map((x) => [x.type, x.value]));
  return Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour, +p.minute, +p.second);
}
/** Ortszeit (Tag + Minuten) in echte Zeit, Sommerzeit inklusive */
export function localToUtc(day: string, min: number, tz: string) {
  const [y, m, d] = day.split("-").map(Number), want = Date.UTC(y, m - 1, d, 0, min);
  let t = want - (wall(want, tz) - want);
  t += want - wall(t, tz);
  return t;
}
const keyOf = (wallMs: number) => { const d = new Date(wallMs); return `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}`; };
const addDays = (k: string, n: number) => { const [y, m, d] = k.split("-").map(Number); return keyOf(Date.UTC(y, m - 1, d + n)); };
const weekday = (k: string) => new Date(k + "T00:00:00Z").getUTCDay();
/** „Alle 2 Wochen“: Abstand in Wochen, gezählt ab repStart (wie taktDran in index.html) */
const dayNo = (k: string) => Date.parse(k + "T00:00:00Z") / 864e5;
const inTurn = (t: Task, k: string) => !(t.repEvery! > 1) || !/^\d{4}-\d{2}-\d{2}$/.test(t.repStart || "") || Math.floor((dayNo(k) - dayNo(t.repStart!)) / 7) % t.repEvery! === 0;
const isDue = (t: Task, k: string) => { const w = weekday(k); return t.repeat === "daily" || (t.repeat === "weekdays" && w >= 1 && w <= 5) || (t.repeat === "weekly" && w === (t.repDay ?? 1) && inTurn(t, k)) || (t.repeat === "monthly" && +k.slice(8) === Math.min(t.repTag || 1, new Date(Date.UTC(+k.slice(0, 4), +k.slice(5, 7), 0)).getUTCDate())); };

type Ev = { uid: string; title: string; day: string; min: number | null; mins: number };
/** dayStart: Uhrzeit, ab der in Fluselo der neue Tag zählt. ohneZeit: auch Aufgaben und Routinen ohne Uhrzeit, ganztägig */
export function events(items: { id: string; data: Task }[], now: number, tz: string, dayStart = 0, ohneZeit = false): Ev[] {
  const today = keyOf(wall(now, tz) - dayStart * 36e5), out: Ev[] = [];
  for (const { id, data: t } of items) {
    if (!t || t.kind !== "task" || t.example || !t.title) continue;
    if (t.kal) continue; // kam aus dem eigenen Kalender und steht dort schon
    const mins = Math.min(600, Math.max(5, Number(t.mins) || 15));
    const add = (day: string, min: number | null, done = false) => out.push({ uid: `${id}-${day}`, title: (done ? "✓ " : "") + t.title, day, min, mins });
    const slot = toMin(t.slot);
    // Eine Frist steht immer an ihrem letzten Tag, auch wenn die Aufgabe schon auf „Heute“ liegt
    if (t.frist && !t.repeat && !t.done && /^\d{4}-\d{2}-\d{2}$/.test(t.due || "") && t.due! >= today)
      out.push({ uid: `${id}-frist-${t.due}`, title: "Frist: " + t.title, day: t.due!, min: toMin(t.dueSlot), mins });
    if (t.repeat) {
      if (slot === null && !ohneZeit) continue;
      if (t.lastReset === today ? t.plan === "today" : isDue(t, today)) add(today, slot, t.lastReset === today && !!t.done);
      for (let i = 1; i <= DAYS; i++) { const k = addDays(today, i); if (isDue(t, k)) add(k, slot); }
    } else if (t.plan === "today") {
      if (slot === null && !ohneZeit) continue;
      if (!t.done) add(today, slot);
      else if (t.doneAt && keyOf(wall(t.doneAt, tz) - dayStart * 36e5) === today) add(today, slot, true);
    } else if (!t.done && !t.frist && /^\d{4}-\d{2}-\d{2}$/.test(t.due || "") && t.due! >= today) add(t.due!, toMin(t.dueSlot));
  }
  return out;
}
const enc = new TextEncoder();
function fold(l: string) {
  let out = "", n = 0;
  for (const c of l) { const b = enc.encode(c).length; if (n + b > 74) { out += "\r\n "; n = 1; } out += c; n += b; }
  return out;
}
const text = (s: string) => s.replace(/[\u0000-\u0008\u000b-\u001f]/g, "").replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\n/g, "\\n");
const utc = (ms: number) => new Date(ms).toISOString().replace(/[-:]|\.\d+/g, "");

export function ics(evs: Ev[], now: number, tz: string, neutral: boolean) {
  const L = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Fluselo//Kalender//DE", "CALSCALE:GREGORIAN", "METHOD:PUBLISH", "X-WR-CALNAME:Fluselo", "X-WR-TIMEZONE:" + tz,
    "REFRESH-INTERVAL;VALUE=DURATION:PT1H", "X-PUBLISHED-TTL:PT1H"];
  for (const e of evs) {
    L.push("BEGIN:VEVENT", `UID:${e.uid}@wusel`, "DTSTAMP:" + utc(now));
    if (e.min === null) L.push("DTSTART;VALUE=DATE:" + e.day.replace(/-/g, ""), "DTEND;VALUE=DATE:" + addDays(e.day, 1).replace(/-/g, ""), "TRANSP:TRANSPARENT");
    else { const s = localToUtc(e.day, e.min, tz); L.push("DTSTART:" + utc(s), "DTEND:" + utc(s + e.mins * 6e4)); }
    L.push("SUMMARY:" + (neutral ? "Fluselo-Zeit" : text(e.title)), "END:VEVENT");
  }
  L.push("END:VCALENDAR");
  return L.map(fold).join("\r\n") + "\r\n";
}
