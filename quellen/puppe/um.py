import subprocess
s=open('/tmp/puppe/web/puppe.js').read()
def r(a,b,n=1):
  global s
  c=s.count(a)
  if c<1:print('FEHLT: '+a[:110]);return
  s=s.replace(a,b) if n==0 else s.replace(a,b,n)
def ab(a,b,neu):
  global s
  i=s.find(a);j=s.find(b,i+1) if i>=0 else -1
  if j<0:print('FEHLT-BEREICH: '+a[:60]+' | '+b[:60]);return
  s=s[:i]+neu+s[j:]
r("Masse in Figur-Einheiten (922 x 1632), Bilder liegen in M.s-facher Auflösung. */\nfunction wuselPuppe(cv, D, start) {\n  const M = D.meta, S = M.s, W = M.w, H = M.h, CX = 463;",
"""Masse in Figur-Einheiten (922 x 1632), Bilder liegen in M.s-facher Auflösung.
   Jede Figur (mia, ben, robin) hat einen Ordner mit figur.json und ihren Schichten, geladen wird nur, was sie gerade trägt. */
const wuselPuppeOrt = (document.currentScript && document.currentScript.src || 'puppe/puppe.js').replace(/[^/]*$/, ''), wuselPuppeLager = {};
function wuselFigur(wer) {
  return wuselPuppeLager[wer] || (wuselPuppeLager[wer] = fetch(wuselPuppeOrt + wer + '/figur.json').then(r => { if (!r.ok) throw r.status; return r.json(); }).then(M => {
    const da = {};
    return { M, img: {}, raw: {}, cache: {}, order: [], hol(ns) { return Promise.all(ns.filter(n => M.l[n]).map(n => da[n] || (da[n] = new Promise((ok, no) => { const i = new Image; i.onload = () => { this.img[n] = i; ok(); }; i.onerror = () => { delete da[n]; no(n); }; i.src = wuselPuppeOrt + wer + '/' + n + '.webp'; })))); } };
  }).catch(e => { delete wuselPuppeLager[wer]; throw e; }));
}
async function wuselPuppe(cv, wer, start) {
  const F = await wuselFigur(wer), M = F.M, S = M.s, W = M.w, H = M.h, CX = 463, KN = M.kinn, HS = (M.kinn - M.scheitel) / 230, I = M.i;""")
r("const img = {}, raw = {};","const { img, raw, cache, order } = F;")
r("  const cache = {}, order = [];\n","")
r("    herz(c, w, h, b) { const x = CX * S, y = 432 * S,","""    wellen(c, w, h) { c.lineWidth = 9; for (let y = 10, r = 0; y < h; y += 40, r++) { c.beginPath(); for (let x = 0; x <= w; x += 6) c.lineTo(x, y + Math.sin(x / 15 + r * 1.6) * 8); c.stroke(); } },
    blueten(c, w, h) { let s = 11; const R = () => (s = s * 16807 % 2147483647) / 2147483647; for (let y = 20, r = 0; y < h; y += 74, r++) for (let x = r % 2 * 42; x < w; x += 84) { const a = R() * 6, q = 13 + R() * 7; for (let i = 0; i < 5; i++) { const t = a + i * 1.2566; c.beginPath(); c.ellipse(x + Math.cos(t) * q, y + Math.sin(t) * q, q * .82, q * .52, t, 0, 7); c.fill(); } c.save(); c.globalCompositeOperation = 'destination-out'; c.beginPath(); c.arc(x, y, q * .3, 0, 7); c.fill(); c.restore(); } },
    zickzack(c, w, h) { c.lineWidth = 11; for (let y = 0; y < h; y += 46) { c.beginPath(); for (let x = 0, k = 0; x <= w; x += 20, k++) c.lineTo(x, y + k % 2 * 18); c.stroke(); } },
    block(c, w, h, b) { c.fillRect(0, b[1] + b[3] * .3, w, b[3] * .24); },
    herz(c, w, h, b) { const x = CX * S, y = BR * S,""")
r("const x = CX * S, y = 432 * S; c.beginPath();[[8","const x = CX * S, y = BR * S; c.beginPath();[[8")
r("const x = CX * S, y = 432 * S; c.beginPath(); c.arc(","const x = CX * S, y = BR * S; c.beginPath(); c.arc(")
r("CX * S, 446 * S)","CX * S, (BR + 14) * S)")
r("  /* ---------- Muster ---------- */","  /* ---------- Muster ---------- */\n  const BR = KN + 140; // Brustmitte")
ab("  const REF = {","  function shade(","")
ab("  function wear(n, g)","  function skin(n) {","""  function wear(n, g) { // g: {f:Farbe,f2:zweite Farbe,m:Muster}
    if (!img[n] || !g.f && !g.f2 && !g.m) return img[n];
    const q = I[n], [m, ga] = q.ref, own = q.own, t = g.f && hex(g.f), t2 = hex(g.f2 || '#ff6b5e'), P = g.m && PAT[g.m], m2 = q.ref2 || 200;
    return paint(n, [g.f, g.f2, g.m].join(), (r, gg, b, pat) => {
      const L = lum(r, gg, b), sat = Math.max(r, gg, b) - Math.min(r, gg, b);
      if (q.art == 'weiss' && sat < 27 && L > 145) return g.f2 && !P ? shade(t2, L, m2, 1) : null;
      if (q.art == 'akzent' && sat > 58) return g.f2 && !P ? shade(t2, L, m2, 1) : null;
      if (P && pat > .01) { const a = shade(t || own, L, m, ga), c = shade(t2, L, m, ga); return [lerp(a[0], c[0], pat), lerp(a[1], c[1], pat), lerp(a[2], c[2], pat)]; }
      return t && shade(t, L, m, ga);
    }, P && (b => { const c = mk(TW, TH), x = c.getContext('2d', { willReadFrequently: true }); P(x, TW, TH, b); return x.getImageData(b[0], b[1], b[2], b[3]).data; }));
  }
  function hair(n) {
    const f = L.haar.f, f2 = L.haar.f2; if (!img[n] || !f && !f2) return img[n]; const [m, g] = I[n].ref, a = f ? hex(f) : I[n].own, z = f2 && hex(f2), b = M.l[n], hinten = M.l[L.haar.t + '_h'];
    const y0 = (hinten ? hinten[1] + hinten[3] * .25 : b[1] + b[3] * .5), y1 = hinten ? hinten[1] + hinten[3] * .85 : b[1] + b[3] * .92;
    return paint(n, f + ',' + f2, (r, gg, b, _, y) => { const k = z ? ss(y0, y1, y) : 0; return shade(z ? [lerp(a[0], z[0], k), lerp(a[1], z[1], k), lerp(a[2], z[2], k)] : a, lum(r, gg, b), m, g); });
  }
""")
r("const f = L.haut, bs = n == 'body' ? L.basis : ''; if (!f && !bs) return img[n]; const t = f ? hex(f) : [251, 213, 186], q = [t[0] / 251, t[1] / 213, t[2] / 186],",
  "const f = L.haut, bs = n == 'body' ? L.basis : ''; if (!img[n] || !f && !bs) return img[n]; const R0 = HAUT[wer] || HAUT.mia, t = f ? hex(f) : R0, q = [t[0] / R0[0], t[1] / R0[1], t[2] / R0[2]],")
r("  function skin(n) {","  const HAUT = { mia: [251, 213, 186], ben: [241, 190, 150], robin: [247, 217, 202] };\n  function skin(n) {")
r("if (mx - mn < 26 || g > 190) return null; return shade(t, lum(r, g, b), 118, .9);","if (mx - mn < 22 || mn > 205) return null; return shade(t, lum(r, g, b), wer == 'ben' ? 150 : 118, .9);")
r("  M.w0 = TW; M.h0 = TH;\n  const FR = [462, 200, 240, 178]; // Gesichtsfeld in Bildpunkten","  const FR = M.FR; // Gesichtsfeld in Bildpunkten")
r("const put = (c, n, im) => { const b = M.l[n]; c.drawImage(im || img[n], b[0], b[1]); };","const put = (c, n, im) => { const b = M.l[n]; if (b && (im || img[n])) c.drawImage(im || img[n], b[0], b[1]); };")
ab("    if (L.oben.t) put(bx, L.oben.t + '_x');","  function eye(c, s, dir)","""    for (const k of ['oben', 'jacke', 'unten', 'schuhe']) if (L[k].t) put(bx, L[k].t + '_x');
    bx.globalCompositeOperation = 'source-over';
    // Oberteil unter der Jacke: nur zeigen, was nicht seitlich herausschauen würde
    ob.width = TW; if (L.oben.t) { put(ox_, L.oben.t, wear(L.oben.t, L.oben)); if (L.jacke.t) { ox_.globalCompositeOperation = 'destination-out'; put(ox_, L.jacke.t + '_o'); ox_.globalCompositeOperation = 'source-over'; } }
  }
""")
r("bod = mk(TW, TH), bx = bod.getContext('2d');","bod = mk(TW, TH), bx = bod.getContext('2d'), ob = mk(TW, TH), ox_ = ob.getContext('2d');")
r("by = Math.max(...ys) - 3, g = L.gesicht.gr || 1;","q0 = M.aq, by = Math.max(...ys) - 3 * q0, g = L.gesicht.gr || 1;")
r("c.save(); c.translate(cx, by - 8); c.scale(g, g); c.translate(-cx, -by + 8);","c.save(); c.translate(cx, by - 8 * q0); c.scale(g, g); c.translate(-cx, -by + 8 * q0);")
r("i[0] + E.gx * 5, i[1] + E.gy * 3)","i[0] + E.gx * 5 * q0, i[1] + E.gy * 3 * q0)")
r("c.createLinearGradient(0, by - 27, 0, by - 14)","c.createLinearGradient(0, by - 27 * q0, 0, by - 14 * q0)")
r("const y = by - 5, w = 21, up = E.freude > .5 ? -1 : 1;","const q1 = Math.max(.72, q0), y = by - 5 * q0, w = 21, up = E.freude > .5 ? -1 : 1; c.translate(cx, y); c.scale(q1, q1); c.translate(-cx, -y);")
r("const m = E.mund, x = 583.5, y = 327;","const m = E.mund, [x, y, mw, ms] = M.mund;")
r("c.rotate(-.09); c.lineJoin","c.rotate(mw); c.scale(ms, ms); c.lineJoin")
r("const lip = L.gesicht.lippe || '#e8837a';","const lip = L.gesicht.lippe || (wer == 'ben' ? '#c9785e' : '#e8837a');")
r("c.drawImage(bod, 0, 0); put(c, 'lid'","if (L.jacke.t) put(c, L.jacke.t + '_h', wear(L.jacke.t + '_h', { f: L.jacke.f && dunkel(L.jacke.f) })); c.drawImage(bod, 0, 0); put(c, L.haar.t + '_s', skin(L.haar.t + '_s')); put(c, 'lid'")
r("  function stack(c) {","  const dunkel = h => '#' + hex(h).map(v => Math.round(v * .5).toString(16).padStart(2, '0')).join('');\n  function stack(c) {")
r("for (const x of [547, 622]) { const g = c.createRadialGradient(x, 296, 1, x, 296, 24);","for (const [x, y] of M.rouge) { const g = c.createRadialGradient(x, y, 1, x, y, 24);")
r("c.fillRect(x - 25, 270, 50, 50);","c.fillRect(x - 25, y - 26, 50, 50);")
r("{ c.beginPath(); c.arc(x, y, 1.35, 0, 7); c.fill(); } }","{ c.beginPath(); c.arc(M.spr[0] + (x - 583.5) * M.spr[2], M.spr[1] + (y - 298) * M.spr[2], 1.35, 0, 7); c.fill(); } }")
ab("    if (L.schuhe.t) put(c, L.schuhe.t, wear(","  /* ---------- Masken:","""    if (L.schuhe.t) put(c, L.schuhe.t, wear(L.schuhe.t, L.schuhe));
    const u = L.unten.t; if (u && !(L.oben.t == 'kleid' && WEIT[u])) { if (u == 'rock') put(c, 'bein', skin('bein')); if (u == 'shorts') put(c, 'bein2', skin('bein2')); put(c, u, wear(u, L.unten)); }
    c.drawImage(ob, 0, 0); if (L.jacke.t) put(c, L.jacke.t, wear(L.jacke.t, L.jacke));
    if (L.haar.t) put(c, L.haar.t + '_v', hair(L.haar.t + '_v'));
  }
  const WEIT = { rock: 1, shorts: 1, badeshorts: 1 };
  /* Welche Bilder braucht ein Aussehen? */
  const GRUND = ['body', 'lid', 'mund0', 'mund1', 'augeL', 'augeR', 'irisL', 'irisR', 'haar_x'];
  const namen = n => { const o = [...GRUND, n.haar.t + '_v', n.haar.t + '_h', n.haar.t + '_s']; for (const k of ['oben', 'jacke', 'unten', 'schuhe']) if (n[k].t) o.push(n[k].t, n[k].t + '_x', n[k].t + '_o', n[k].t + '_h'); if (n.unten.t == 'rock') o.push('bein'); if (n.unten.t == 'shorts') o.push('bein2'); return o; };

""")
ab("  const GAP = [[","  const mask = mk(","  const GAP = M.gap, SR = M.schritt;\n")
r("const a = AR[L.jacke.t || (L.oben.t == 'pulli' ? 'pulli' : 'eng')] || AR.eng, q = S / 2,","const a = M.arme[L.jacke.t || L.oben.t] || M.arme[L.oben.t] || M.arme.eng, eng = a == M.arme.eng || L.oben.t == 'tee' && !L.jacke.t, q = S / 2,")
r("const f = p => [(s ? 2 * CX - p[0] : p[0]) * q, p[1] * q]; x.moveTo(s ? w : 0, 300 * q); a.forEach(p","const f = p => [p[0] * q, p[1] * q]; x.moveTo(s ? w : 0, a[s][0][1] * q); a[s].forEach(p")
r("x.lineTo(s ? w : 0, 920 * q)","x.lineTo(s ? w : 0, a[s][a[s].length - 1][1] * q)")
r("rk = L.unten.t == 'rock' && (() => { const c = mk(w, h), x = c.getContext('2d', { willReadFrequently: true }), b = M.l.rock; x.drawImage(img.rock, b[0] / 2, b[1] / 2, b[2] / 2, b[3] / 2); return x.getImageData(0, 0, w, h).data; })();",
"huelle = [L.unten.t == 'rock' && L.oben.t != 'kleid' && 'rock', L.oben.t == 'kleid' && 'kleid', L.jacke.t == 'mantel' && 'mantel'].filter(Boolean), nurRock = huelle.length == 1 && huelle[0] == 'rock', rk = huelle.length && (() => { const c = mk(w, h), x = c.getContext('2d', { willReadFrequently: true }); for (const n of huelle) { const b = M.l[n]; x.drawImage(img[n], b[0] / 2, b[1] / 2, b[2] / 2, b[3] / 2); } return x.getImageData(0, 0, w, h).data; })();")
r("r = rk ? rk[i + 3] : 0; let al = arm[0][i + 3], ar = arm[1][i + 3]; if (r > 20 && v > 770) al = ar = 0;","r0 = rk ? rk[i + 3] : 0; let al = arm[0][i + 3], ar = arm[1][i + 3], r = r0; if (nurRock) { if (r > 20 && v > SR - 20) al = ar = 0; } else if (al > 128 || ar > 128) r = 0;")
r("if (v > 760) leg = v > 772 ? 255 : 255 * (v - 760) / 12;","if (v > SR - 30) leg = v > SR - 18 ? 255 : 255 * (v - SR + 30) / 12;")
r("sh_ = a === AR.eng ? 0 :","sh_ = eng ? 0 :")
r("v < (rk ? 800 : 784) ? 255 : r;","v < (rk ? SR + 10 : SR - 6) ? 255 : r;")
r("if (rk && r > 40 && v < 905) leg = 0;","if (rk && r > 40 && v < SR + 115) leg = 0;")
r("X0 = 140, X1 = 786, Y0 = 34, Y1 = 1604","X0 = 130, X1 = 796, Y0 = 6, Y1 = 1590")
r("if (L.haar.t == 'pony') put(tt, 'pony_h', hair('pony_h'));","put(tt, L.haar.t + '_h', hair(L.haar.t + '_h'));")
ab("  const LEG = [[[620","  const out = [0, 0];","""  const SP = M.sprung, LEG = M.bein, FY = M.FY, BO = M.boden, WK = M.wk;
  let wk; function shapeKeys() { wk = [[WK[0], 1], [WK[1], lerp(1, B.schultern, .5)], [WK[2], B.schultern], [WK[3], B.brust], [WK[4], B.taille], [WK[5], B.taille], [WK[6], B.huefte]]; }
""")
r("const legY = y => y <= 620 ? y : 620 + (Math.min(y, FY) - 620) * B.beinlang +","// Im Sitzen zeigen die Oberschenkel nach vorn, deshalb werden sie gestaucht\n  const sitzY = y => { const a = SR - 20, k = SR + 265, z = P.sitz; return !z ? y : y <= a ? y : y < k ? a + (y - a) * lerp(1, .42, z) : y - (k - a) * .58 * z; };\n  const legY = y => (y = sitzY(y)) <= SP ? y : SP + (Math.min(y, sitzY(FY)) - SP) * B.beinlang +")
r("(y > FY ? (y - FY) * lerp(1, B.fuss, .7) : 0);","(y > sitzY(FY) ? (y - sitzY(FY)) * lerp(1, B.fuss, .7) : 0);")
r("const k = ss(700, 860, y), c = curve(LEG[leg], y)","const k = ss(SR - 90, SR + 70, y), c = curve(LEG[leg], y)")
r("curve([[760, B.beindick], [1000, B.beindick], [1180, B.wade]], y)","curve([[SR - 30, B.beindick], [SR + 210, B.beindick], [SR + 390, B.wade]], y)")
r("if (y < 322) { const k = 1 - ss(292, 322, y),","if (y < KN + 30) { const k = 1 - ss(KN, KN + 30, y),")
r("clamp((312 - y) / 30)), k); Y = y < 292 ? 292 + (y - 292) * B.kopf - nk","clamp((KN + 20 - y) / 30)), k); Y = y < KN ? KN + (y - KN) * B.kopf - nk")
r("  const ARM = [{ s: [340, 362], e: [318, 566], w: [240, 752] }, { s: [588, 362], e: [608, 566], w: [686, 752] }];","  const ARM = M.arm.map(a => ({ s: a[0], e: a[1], w: a[2] }));")
r("zopf: 0, straehne: 0, huefte: 0 };","zopf: 0, straehne: 0, huefte: 0, sitz: 0 };")
s=s.replace("legY(1556)","legY(BO)")
r("(ground - 225) * k","(ground - KN + 67) * k")
r("const w = 1 - ss(284, 336, y); if (w <= 0) return; const f = Math.exp(-((x - CX) ** 2 + (y - 222) ** 2) / 7800);","const w = 1 - ss(KN - 8, KN + 44, y); if (w <= 0) return; const f = Math.exp(-((x - CX) ** 2 + (y - KN + 70 * HS) ** 2) / (7800 * HS * HS)) * HS;")
r("rot(p, CX, 306 - (B.hals - 1) * 20, P.kopf * w)","rot(p, CX, M.hals - (B.hals - 1) * 20, P.kopf * w)")
r("        for (const i of pt.vs) {\n          const x = rest[i * 2], y = rest[i * 2 + 1], dx","        const eck = (x, y, o, i) => {\n          const dx")
r("if (y < 336) { const w0 = 1 - ws; if (w0 > 0) head(p, x, y); } fin(p, o, i);\n        }","if (y < KN + 44) { const w0 = 1 - ws; if (w0 > 0) head(p, x, y); } fin(p, o, i);\n        };\n        for (const i of pt.vs) eck(rest[i * 2], rest[i * 2 + 1], o, i); eck(a.w[0] + a.f[0] * 62, a.w[1] + a.f[1] * 62, api.haende[s], 0);")
ab("          body(x, Math.min(y, 285), -1);","fin(p, o, i); continue;","""          const kp = KN - 7, [zx, zy] = L.haar.t == 'pony' ? [410, 150] : [CX, KN - 130], schwer = L.haar.t == 'pony' ? 1 : .35; body(x, Math.min(y, kp), -1); p[0] = out[0]; p[1] = y < kp ? out[1] : kp - (B.hals - 1) * 40 + (y - kp) * B.kopf; if (y >= kp) p[0] = CX + (x - CX) * B.kopf; body(zx, zy, -1); const d = Math.hypot(x - zx, y - zy); rot(p, out[0], out[1], P.zopf * schwer * ss(20, 460, d)); p[0] += Math.sin(P.zopfw - d * .013) * 5 * ss(80, 420, d); p[1] -= P.atem * 3; rot(p, CX, M.hals, P.kopf * (schwer == 1 ? 1 : 1 - .7 * ss(KN, KN + 160, y))); if (P.tilt) rot(p, CX, 650, P.tilt); """)
r("u = ss(640, 1400, y)","u = ss(SP + 20, 1400, y)")
r("if (L.unten.t == 'rock' && y > 640) { p[0] += Math.sin(P.zopfw * .9 + x * .03) * 2.2 * P.schwung * ss(660, 920, y); }","if (y > SP + 20 && (L.unten.t == 'rock' || L.oben.t == 'kleid' || L.jacke.t == 'mantel')) p[0] += Math.sin(P.zopfw * .9 + x * .03) * 2.2 * P.schwung * ss(SP + 40, SP + 300, y);")
r("p[0] = CX; p[1] = 215; body(CX, 215, -1); p[0] = out[0]; p[1] = out[1]; top(p, 215); head(p, CX, 215);","const ky = KN - 77 * HS; body(CX, ky, -1); p[0] = out[0]; p[1] = out[1]; top(p, ky); head(p, CX, ky);")
r("',' + .42 * E.rot + ')'","',' + .3 * E.rot + ')'")
# Haltungen fürs Zuhause
r("    if (talk > 0) { talk -= dt;","""    // Haltungen bleiben, bis eine andere kommt (Sachen im Zuhause benutzen)
    let zu = false, sitz = 0; if (halt && !a) { const w = Math.sin(now * 2.2), v = Math.sin(now * 9);
      if (halt == 'sitzen') { sitz = 1; A[0] = [.02, -.5, 0]; A[1] = [.02, -.5, 0]; }
      if (halt == 'schlafen') { zu = true; kopf = .1 + Math.sin(now * .9) * .015; m = 'zu'; P.huefte = 0; }
      if (halt == 'lesen') { sitz = L.sitzt === false ? 0 : 1; A[0] = [.05, -1.75 + w * .02, 0]; A[1] = [.05, -1.75 + w * .02, 0]; ny = .55; }
      if (halt == 'gitarre') { sitz = 1; A[0] = [.12, -1.2 + v * .13, v * .2]; A[1] = [.5, .95 + Math.sin(now * 1.7) * .1, 0]; kopf += w * .05; ny = .15; m = Math.sin(now * .7) > .2 ? 'froh' : m; }
      if (halt == 'zocken') { sitz = 1; A[0] = [.02, -1.28 + v * .03, v * .05]; A[1] = [.02, -1.28 - v * .03, -v * .05]; ny = .2; kopf += Math.sin(now * 1.4) * .05; }
      if (halt == 'dehnen') { const k = .5 + .5 * Math.sin(now * .9); A[0] = [1.2 + k * 1.35, .5 - k * .2, 0]; A[1] = [1.2 + k * 1.35, .5 - k * .2, 0]; P.tilt = Math.sin(now * .45) * .09; ny = -.3 * k; zu = k > .8; }
      if (halt == 'giessen') { A[1] = [.75, .5 + w * .05, -.35]; kopf += .06; ny = .25; }
      if (halt == 'tippen') { sitz = 1; A[0] = [.05, -1.05 + v * .05, 0]; A[1] = [.05, -1.05 - v * .05, 0]; ny = .3; }
      if (halt == 'ball') { const k = Math.max(0, Math.sin(now * 4.4)); P.bein = [0, k * .75]; A[0] = [.5, .3, 0]; A[1] = [.5, .3, 0]; P.y = -k * 6 * BASE; ny = .4; m = k > .6 ? 'froh' : m; }
      if (halt == 'skaten') { P.huefte = w * 9; P.tilt = -w * .04; A[0] = [.85 + w * .2, .2, 0]; A[1] = [.85 - w * .2, .2, 0]; P.bein = [.12, .12]; m = 'froh'; P.schwung = 3; }
    }
    P.sitz = lerp(P.sitz, sitz, 1 - Math.exp(-dt * 7)); if (P.sitz < .004) P.sitz = 0;
    if (mim) { if (mim.froh) { m = 'froh'; fr = mim.froh > .75 ? 1 : fr; } if (mim.staunen) m = 'o'; if (mim.neigung) kopf += mim.neigung; }
    if (talk > 0) { talk -= dt;""")
r("if (!a) { const g = Math.min(1, talk * 2) * .8; A[1]","if (!a && !halt) { const g = Math.min(1, talk * 2) * .8; A[1]")
r("E.auf = blink < 0 ? Math.abs(blink + .09) / .09 : 1;","E.auf = zu ? 0 : blink < 0 ? Math.abs(blink + .09) / .09 : 1;")
r("wink = 0, idle = 0, calm = false;","wink = 0, idle = 0, calm = false, halt = '', mim = null;")
r("look(n) { L = n; B = { ...B0, ...n.koerper }; rebuild(); },","async look(n) { const k = ++lauf; await F.hol(namen(n)); if (k != lauf || tot) return; L = n; B = { ...B0, ...n.koerper }; rebuild(); },")
r("  const api = {","  let lauf = 0, tot = false;\n  const api = {\n    M, haende: [[0, 0], [0, 0]], weg() { tot = true; const e = gl.getExtension('WEBGL_lose_context'); if (e) e.loseContext(); },\n    haltung(n) { halt = n || ''; }, get haltungIst() { return halt; }, mimik(m) { mim = m; }, wach() { blink = 2; },")
r("return (legY(BO) - 292 + (292 - 62) * B.kopf + (B.hals - 1) * 40) * B.groesse;","return (legY(BO) - KN + (KN - M.scheitel) * B.kopf + (B.hals - 1) * 40) * B.groesse;")
i=s.index("if (Y < 300) return Math.abs(X - CX) < 135")
s=s[:i]+"""if (Y < KN + 8) return Math.abs(X - CX) < 135 * HS ? 'kopf' : X < CX && L.haar.t == 'pony' ? 'zopf' : ''; if (Y > 650 && Math.abs(X - CX) > M.hw - 6 && Y < 940) return 'hand'; if (X < 330 && Y < 560 && X > 240 && L.haar.t == 'pony') return 'zopf'; if (Math.abs(X - CX) > 230) return ''; return Y < SP + 20 ? 'bauch' : Y < FY - 50 ? 'bein' : 'fuss'; }
  };
  await F.hol(namen(L)); rebuild(); return api;
}
"""
open('/home/user/wusel/wusel-app/puppe/puppe.js','w').write(s)
print(subprocess.run(['node','--check','/home/user/wusel/wusel-app/puppe/puppe.js'],capture_output=True,text=True).stderr[:600])
