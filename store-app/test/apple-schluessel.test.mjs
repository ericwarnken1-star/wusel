// Prüft das Aufräumen des Apple-Schlüssels mit einem frisch erzeugten Wegwerf-Schlüssel.
import assert from 'node:assert/strict';
import { generateKeyPairSync, verify } from 'node:crypto';
import { sauber, pruefeForm, token } from '../apple-schluessel.mjs';
const { privateKey, publicKey } = generateKeyPairSync('ec', { namedCurve: 'P-256' });
const pem = privateKey.export({ type: 'pkcs8', format: 'pem' });
const kern = pem.split('\n').slice(1, -2);
for (const [name, text] of Object.entries({ normal: pem, windows: pem.replace(/\n/g, '\r\n'), 'ohne BEGIN/END': kern.join('\n'),
  'eine Zeile': pem.replace(/\n/g, ' '), 'mit \\n': pem.replace(/\n/g, '\\n'), 'mit BOM': '\uFEFF' + pem })) assert.equal(sauber(text), pem, name);
for (const falsch of ['', undefined, 'AuthKey_ABC123.p8', 'x'.repeat(200), pem.slice(0, 150)]) assert.equal(sauber(falsch), null);
const gut = { KEY_ID: 'FGHIJ67890', ISSUER: '12345678-1234-1234-1234-123456789abc', P8: pem, TEAM: 'ABCDE12345' };
assert.deepEqual(pruefeForm(gut), []); assert.equal(pruefeForm({}).length, 4);
assert.equal(pruefeForm({ ...gut, KEY_ID: gut.TEAM, TEAM: gut.TEAM }).length, 1);
const [k, i, s] = token(pem, 'K', 'I').split('.');
assert.ok(verify('sha256', Buffer.from(`${k}.${i}`), { key: publicKey, dsaEncoding: 'ieee-p1363' }, Buffer.from(s, 'base64url')));
console.log('Apple-Schlüssel: alles gut');
