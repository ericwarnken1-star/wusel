// Prüft die vier Apple-Werte, bevor der lange Bau losgeht, und schreibt den Schlüssel sauber in eine Datei.
// Aufruf: node apple-schluessel.mjs [Zieldatei]. Gibt nie einen der Werte aus.
import { createPrivateKey, sign } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { connect } from 'node:http2';
import { pathToFileURL } from 'node:url';

export const APP = 'de.fluselo.app';

// Beim Kopieren gehen oft die BEGIN/END-Zeilen oder die Umbrüche verloren, der Inhalt selbst reicht aber.
export function sauber(text) {
  const inhalt = (text || '').replace(/\\n/g, '\n').replace(/-+\s*(BEGIN|END)[A-Z ]*-+/g, '').replace(/[\s"'\uFEFF]/g, '');
  if (!/^[A-Za-z0-9+/]{100,}={0,2}$/.test(inhalt)) return null;
  const pem = `-----BEGIN PRIVATE KEY-----\n${inhalt.match(/.{1,64}/g).join('\n')}\n-----END PRIVATE KEY-----\n`;
  try { return createPrivateKey(pem).asymmetricKeyDetails?.namedCurve === 'prime256v1' ? pem : null; } catch { return null; }
}

export function pruefeForm({ KEY_ID = '', ISSUER = '', P8 = '', TEAM = '' }) {
  const f = [];
  if (!/^[A-Z0-9]{8,14}$/.test(KEY_ID.trim())) f.push('ASC_KEY_ID ist keine Schlüssel-ID (etwa 10 Großbuchstaben und Ziffern)');
  if (!/^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(ISSUER.trim())) f.push('ASC_ISSUER_ID ist keine Issuer-ID (lange Nummer mit vier Bindestrichen)');
  if (!/^[A-Z0-9]{10}$/.test(TEAM.trim())) f.push('APPLE_TEAM_ID ist keine Team-ID (10 Großbuchstaben und Ziffern)');
  if (KEY_ID.trim() && KEY_ID.trim() === TEAM.trim()) f.push('ASC_KEY_ID und APPLE_TEAM_ID sind gleich, eine davon ist falsch');
  if (!sauber(P8)) f.push(`ASC_KEY_P8 ist kein Apple-Schlüssel (${P8.trim().length} Zeichen, ${/BEGIN/.test(P8) ? 'mit' : 'ohne'} BEGIN-Zeile, erwartet sind etwa 257 Zeichen)`);
  return f;
}

// Ohne Issuer-ID entsteht ein Token für einen persönlichen Schlüssel.
export function token(pem, keyId, issuer, mehr = {}) {
  const b = o => Buffer.from(JSON.stringify(o)).toString('base64url'), jetzt = Math.floor(Date.now() / 1000);
  const kopf = `${b({ alg: 'ES256', kid: keyId, typ: 'JWT' })}.${b({ ...(issuer ? { iss: issuer } : { sub: 'user' }), iat: jetzt, exp: jetzt + 600, aud: 'appstoreconnect-v1', ...mehr })}`;
  return `${kopf}.${sign('sha256', Buffer.from(kopf), { key: pem, dsaEncoding: 'ieee-p1363' }).toString('base64url')}`;
}

// Was beim Start von Hand mitgegeben wurde. Steht so nicht im öffentlichen Protokoll, anders als über env.
export const eingabe = name => (process.env.GITHUB_EVENT_PATH ? JSON.parse(readFileSync(process.env.GITHUB_EVENT_PATH, 'utf8')).inputs?.[name] || '' : '').trim();

// Fragt den Push-Dienst mit einer erfundenen Geräte-Nummer. Es kommt nirgends etwas an, die Antwort verrät nur, ob der Schlüssel dort gilt.
const push = t => new Promise(ok => {
  const c = connect('https://api.push.apple.com'), ende = g => { c.destroy(); ok(g); };
  c.on('error', () => ende('')); setTimeout(() => ende(''), 8000).unref();
  const r = c.request({ ':method': 'POST', ':path': `/3/device/${'0'.repeat(64)}`, authorization: `bearer ${t}`, 'apns-topic': APP, 'apns-push-type': 'alert' });
  let text = ''; r.setEncoding('utf8'); r.on('data', d => text += d); r.on('error', () => ende('')); r.on('end', () => ende(text)); r.end('{"aps":{}}');
});

// Apple sagt nur „401“. Deshalb die üblichen Verwechslungen der Reihe nach durchprobieren.
async function warum(frag, pem, KEY, ISS, TEAM) {
  const gilt = async t => (await frag('apps?limit=1', t)).status !== 401;
  // Beim Start von Hand lassen sich „Issuer-ID,Schlüssel-ID,Schlüssel-ID …“ mitgeben. Ins Protokoll kommt nur die Nummer in der Liste.
  const [iss, ...ids] = eingabe('vergleich').split(',').map(x => x.trim()).filter(Boolean);
  if (ids.length) {
    console.log(`Issuer-ID ${iss === ISS ? 'stimmt' : 'ist falsch'}, Schlüssel-ID ist ${ids.includes(KEY) ? `Nummer ${ids.indexOf(KEY) + 1}` : 'nicht in der Liste'}`);
    for (const [n, id] of ids.entries()) if (await gilt(token(pem, id, iss))) return `Die Schlüssel-Datei gehört zu Nummer ${n + 1} der Liste, ASC_KEY_ID oder ASC_ISSUER_ID anpassen`;
    return 'Die Schlüssel-Datei in ASC_KEY_P8 gehört zu keinem Schlüssel der Liste';
  }
  if (await gilt(token(pem, TEAM, ISS))) return 'ASC_KEY_ID und APPLE_TEAM_ID sind vertauscht';
  if (await gilt(token(pem, KEY))) return 'Das ist ein persönlicher Schlüssel, gebraucht wird ein Team-Schlüssel mit der Rolle Admin';
  for (const [k, t] of [[KEY, TEAM], [TEAM, KEY]]) {
    const a = await push(token(pem, k, t, { aud: undefined, exp: undefined }));
    console.log(`Push-Dienst: ${(a.match(/"reason":"(\w+)"/) || [])[1] || 'keine Antwort'}`);
    if (/BadDeviceToken|TopicDisallowed|DeviceTokenNotForTopic/.test(a)) return 'Das ist ein Schlüssel von developer.apple.com (für Push). Gebraucht wird einer aus App Store Connect';
  }
  const kauf = await fetch('https://api.storekit-sandbox.itunes.apple.com/inApps/v1/subscriptions/1', { headers: { authorization: `Bearer ${token(pem, KEY, ISS, { bid: APP })}` } });
  console.log(`Kauf-Dienst: ${kauf.status}`);
  if (kauf.status !== 401 && kauf.status < 500) return 'Das ist ein Schlüssel für In-App-Käufe. Gebraucht wird ein Team-Schlüssel für die App Store Connect API';
  return 'Apple lehnt den Schlüssel ab. ASC_KEY_ID, ASC_ISSUER_ID und ASC_KEY_P8 gehören nicht zusammen';
}

async function los() {
  const stopp = l => { l.forEach(t => console.log(`::error::${t}`)); process.exit(1); };
  const eigene = eingabe('schluessel_id'); if (eigene) { console.log(`::add-mask::${eigene}`); process.env.KEY_ID = eigene; }
  const form = pruefeForm(process.env); if (form.length) stopp(form);
  const pem = sauber(process.env.P8), t = token(pem, process.env.KEY_ID.trim(), process.env.ISSUER.trim());
  const frag = async (pfad, tk = t) => {
    const r = await fetch(`https://api.appstoreconnect.apple.com/v1/${pfad}`, { headers: { authorization: `Bearer ${tk}` } });
    return { status: r.status, daten: (await r.json().catch(() => ({}))).data || [] };
  };
  const app = await frag(`apps?filter[bundleId]=${APP}`);
  if (app.status === 401) stopp([await warum(frag, pem, process.env.KEY_ID.trim(), process.env.ISSUER.trim(), process.env.TEAM.trim())]);
  if (app.status !== 200) stopp([`Apple antwortet bei der App mit ${app.status}`]);
  const ids = await frag(`bundleIds?filter[identifier]=${APP}`), zert = await frag('certificates?limit=1'), f = [];
  if (!app.daten.some(a => a.attributes.bundleId === APP)) f.push(`In App Store Connect gibt es noch keine App mit der ID ${APP}`);
  if (zert.status !== 200) f.push(`Der Schlüssel darf keine Zertifikate verwalten (${zert.status}), er braucht die Rolle Admin`);
  const id = ids.daten.find(i => i.attributes.identifier === APP);
  if (!id) f.push(`Die App-ID ${APP} ist bei Apple nicht angelegt`);
  else if (id.attributes.seedId && id.attributes.seedId !== process.env.TEAM.trim()) f.push('APPLE_TEAM_ID passt nicht zu dem Konto, in dem die App-ID liegt');
  if (f.length) stopp(f);
  if (process.argv[2]) { writeFileSync(process.argv[2], pem, { mode: 0o600 }); writeFileSync(`${process.argv[2]}.id`, process.env.KEY_ID.trim()); }
  console.log('Apple-Werte passen: Schlüssel gültig, App und App-ID gefunden.');
}
if (import.meta.url === pathToFileURL(process.argv[1] || '').href) await los();
