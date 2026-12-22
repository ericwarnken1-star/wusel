// Prüft die vier Apple-Werte, bevor der lange Bau losgeht, und schreibt den Schlüssel sauber in eine Datei.
// Aufruf: node apple-schluessel.mjs [Zieldatei]. Gibt nie einen der Werte aus.
import { createPrivateKey, sign } from 'node:crypto';
import { writeFileSync } from 'node:fs';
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
export function token(pem, keyId, issuer, jetzt = Math.floor(Date.now() / 1000)) {
  const b = o => Buffer.from(JSON.stringify(o)).toString('base64url');
  const kopf = `${b({ alg: 'ES256', kid: keyId, typ: 'JWT' })}.${b({ ...(issuer ? { iss: issuer } : { sub: 'user' }), iat: jetzt, exp: jetzt + 600, aud: 'appstoreconnect-v1' })}`;
  return `${kopf}.${sign('sha256', Buffer.from(kopf), { key: pem, dsaEncoding: 'ieee-p1363' }).toString('base64url')}`;
}

async function los() {
  const stopp = l => { l.forEach(t => console.log(`::error::${t}`)); process.exit(1); };
  const form = pruefeForm(process.env); if (form.length) stopp(form);
  const pem = sauber(process.env.P8), t = token(pem, process.env.KEY_ID.trim(), process.env.ISSUER.trim());
  const frag = async (pfad, tk = t) => {
    const r = await fetch(`https://api.appstoreconnect.apple.com/v1/${pfad}`, { headers: { authorization: `Bearer ${tk}` } });
    return { status: r.status, daten: (await r.json().catch(() => ({}))).data || [] };
  };
  const app = await frag(`apps?filter[bundleId]=${APP}`);
  if (app.status === 401) {
    const person = await frag('apps?limit=1', token(pem, process.env.KEY_ID.trim()));
    if (person.status !== 401) stopp(['Das ist ein persönlicher Schlüssel (Individual Key). Gebraucht wird ein Team-Schlüssel mit der Rolle Admin']);
    stopp(['Apple lehnt den Schlüssel ab. ASC_KEY_ID, ASC_ISSUER_ID und ASC_KEY_P8 müssen zum selben Team-Schlüssel gehören']);
  }
  if (app.status !== 200) stopp([`Apple antwortet bei der App mit ${app.status}`]);
  const ids = await frag(`bundleIds?filter[identifier]=${APP}`), zert = await frag('certificates?limit=1'), f = [];
  if (!app.daten.some(a => a.attributes.bundleId === APP)) f.push(`In App Store Connect gibt es noch keine App mit der ID ${APP}`);
  if (zert.status !== 200) f.push(`Der Schlüssel darf keine Zertifikate verwalten (${zert.status}), er braucht die Rolle Admin`);
  const id = ids.daten.find(i => i.attributes.identifier === APP);
  if (!id) f.push(`Die App-ID ${APP} ist bei Apple nicht angelegt`);
  else if (id.attributes.seedId && id.attributes.seedId !== process.env.TEAM.trim()) f.push('APPLE_TEAM_ID passt nicht zu dem Konto, in dem die App-ID liegt');
  if (f.length) stopp(f);
  if (process.argv[2]) writeFileSync(process.argv[2], pem, { mode: 0o600 });
  console.log('Apple-Werte passen: Schlüssel gültig, App und App-ID gefunden.');
}
if (import.meta.url === pathToFileURL(process.argv[1] || '').href) await los();
