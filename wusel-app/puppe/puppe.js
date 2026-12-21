/* Gemalte Anziehpuppe: färbt Schichten im Browser um, legt sie zusammen und bewegt sie über ein Netz mit Gelenken.
   Masse in Figur-Einheiten (922 x 1632), Bilder liegen in M.s-facher Auflösung.
   Jede Figur (mia, ben, robin) hat einen Ordner mit figur.json und ihren Schichten, geladen wird nur, was sie gerade trägt. */
const wuselPuppeOrt = (document.currentScript && document.currentScript.src || 'puppe/puppe.js').replace(/[^/]*$/, ''), wuselPuppeLager = {};
function wuselFigur(wer) {
  return wuselPuppeLager[wer] || (wuselPuppeLager[wer] = fetch(wuselPuppeOrt + wer + '/figur.json').then(r => { if (!r.ok) throw r.status; return r.json(); }).then(M => {
    const da = {};
    return { M, img: {}, raw: {}, cache: {}, order: [], hol(ns) { return Promise.all(ns.filter(n => M.l[n]).map(n => da[n] || (da[n] = new Promise((ok, no) => { const i = new Image; i.onload = () => { this.img[n] = i; ok(); }; i.onerror = () => { delete da[n]; no(n); }; i.src = wuselPuppeOrt + wer + '/' + n + '.webp'; })))); } };
  }).catch(e => { delete wuselPuppeLager[wer]; throw e; }));
}
async function wuselPuppe(cv, wer, start) {
  const F = await wuselFigur(wer), M = F.M, S = M.s, W = M.w, H = M.h, CX = 463, KN = M.kinn, HS = (M.kinn - M.scheitel) / 230, I = M.i;
  const gl = cv.getContext('webgl', { premultipliedAlpha: true, alpha: true, antialias: true });
  if (!gl) return null;
  const mk = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
  const clamp = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v, lerp = (a, b, t) => a + (b - a) * t;
  const ss = (a, b, v) => { v = clamp((v - a) / (b - a)); return v * v * (3 - 2 * v); };
  const hex = h => [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16));
  const curve = (ks, y) => { if (y <= ks[0][0]) return ks[0][1]; for (let i = 1; i < ks.length; i++) if (y < ks[i][0]) { const a = ks[i - 1], b = ks[i]; return lerp(a[1], b[1], ss(a[0], b[0], y)); } return ks[ks.length - 1][1]; };
  const { img, raw, cache, order } = F;

  /* ---------- Muster ---------- */
  const BR = KN + 140; // Brustmitte
  const PAT = {
    streifen(c, w, h) { for (let y = 0; y < h; y += 44) c.fillRect(0, y, w, 20); },
    laengs(c, w, h) { for (let x = 6; x < w; x += 40) c.fillRect(x, 0, 14, h); },
    karo(c, w, h) { c.globalAlpha = .5; for (let y = 0; y < h; y += 56) c.fillRect(0, y, w, 26); for (let x = 0; x < w; x += 56) c.fillRect(x, 0, 26, h); },
    punkte(c, w, h) { for (let y = 0, r = 0; y < h; y += 34, r++) for (let x = r % 2 * 20; x < w; x += 40) { c.beginPath(); c.arc(x, y, 8, 0, 7); c.fill(); } },
    sterne(c, w, h) { for (let y = 10, r = 0; y < h; y += 52, r++) for (let x = r % 2 * 32; x < w; x += 64) star(c, x, y, 15); },
    verlauf(c, w, h, b) { const g = c.createLinearGradient(0, b[1], 0, b[1] + b[3]); g.addColorStop(.1, 'rgba(0,0,0,0)'); g.addColorStop(.95, '#000'); c.fillStyle = g; c.fillRect(0, 0, w, h); },
    batik(c, w, h, b) { const x = b[0] + b[2] / 2, y = b[1] + b[3] * .45; c.lineWidth = 17; c.filter = 'blur(5px)'; for (let r = 14; r < 460; r += 40) { c.beginPath(); for (let a = 0; a <= 6.3; a += .1) { const q = r + Math.sin(a * 7 + r) * 9; c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.stroke(); } c.filter = 'none'; },
    tarn(c, w, h) { let s = 7; const R = () => (s = s * 16807 % 2147483647) / 2147483647; for (let i = 0; i < 330; i++) { c.beginPath(); c.ellipse(R() * w, R() * h, 14 + R() * 34, 9 + R() * 14, R() * 3, 0, 7); c.fill(); } },
    wellen(c, w, h) { c.lineWidth = 9; for (let y = 10, r = 0; y < h; y += 40, r++) { c.beginPath(); for (let x = 0; x <= w; x += 6) c.lineTo(x, y + Math.sin(x / 15 + r * 1.6) * 8); c.stroke(); } },
    blueten(c, w, h) { let s = 11; const R = () => (s = s * 16807 % 2147483647) / 2147483647; for (let y = 20, r = 0; y < h; y += 74, r++) for (let x = r % 2 * 42; x < w; x += 84) { const a = R() * 6, q = 13 + R() * 7; for (let i = 0; i < 5; i++) { const t = a + i * 1.2566; c.beginPath(); c.ellipse(x + Math.cos(t) * q, y + Math.sin(t) * q, q * .82, q * .52, t, 0, 7); c.fill(); } c.save(); c.globalCompositeOperation = 'destination-out'; c.beginPath(); c.arc(x, y, q * .3, 0, 7); c.fill(); c.restore(); } },
    zickzack(c, w, h) { c.lineWidth = 11; for (let y = 0; y < h; y += 46) { c.beginPath(); for (let x = 0, k = 0; x <= w; x += 20, k++) c.lineTo(x, y + k % 2 * 18); c.stroke(); } },
    block(c, w, h, b) { c.fillRect(0, b[1] + b[3] * .3, w, b[3] * .24); },
    herz(c, w, h, b) { const x = CX * S, y = BR * S, r = 34; c.beginPath(); c.moveTo(x, y + r); c.bezierCurveTo(x - r * 2, y - r * .3, x - r, y - r * 1.4, x, y - r * .45); c.bezierCurveTo(x + r, y - r * 1.4, x + r * 2, y - r * .3, x, y + r); c.fill(); },
    blitz(c) { const x = CX * S, y = BR * S; c.beginPath();[[8, -48], [-30, 8], [-4, 8], [-12, 48], [30, -12], [4, -12]].forEach(p => c.lineTo(x + p[0], y + p[1])); c.fill(); },
    mond(c) { const x = CX * S, y = BR * S; c.beginPath(); c.arc(x, y, 38, .5, 5.2); c.arc(x + 19, y - 8, 30, 4.8, .9, true); c.fill(); star(c, x + 26, y - 14, 12); },
    wusel(c) { c.font = '800 40px "Baloo 2",system-ui,sans-serif'; c.textAlign = 'center'; c.fillText('fluselo', CX * S, (BR + 14) * S); }
  };
  function star(c, x, y, r) { c.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * .45 : r; c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.fill(); }

  /* ---------- Umfärben ---------- */
  function shade(t, L, m, g) { if (L <= m) { const r = Math.pow(L / m, g); return [t[0] * r, t[1] * r, t[2] * r]; } const q = Math.min(1, (L - m) / (255 - m)) * .85 * Math.min(1, (255 - m) / 110); return [t[0] + (255 - t[0]) * q, t[1] + (255 - t[1]) * q, t[2] + (255 - t[2]) * q]; }
  function paint(n, key, fn, prep) {
    const k = n + '|' + key; if (cache[k]) return cache[k];
    const b = M.l[n], c = mk(b[2], b[3]), x = c.getContext('2d', { willReadFrequently: true });
    if (!raw[n]) { x.drawImage(img[n], 0, 0); raw[n] = x.getImageData(0, 0, b[2], b[3]); }
    const o = new ImageData(new Uint8ClampedArray(raw[n].data), b[2], b[3]), d = o.data, pd = prep && prep(b);
    for (let i = 0, p = 0; i < d.length; i += 4, p++) { if (d[i + 3] < 3) continue; const r = fn(d[i], d[i + 1], d[i + 2], pd ? pd[i + 3] / 255 : 0, (p / b[2] | 0) + b[1]); if (r) { d[i] = r[0]; d[i + 1] = r[1]; d[i + 2] = r[2]; } }
    x.putImageData(o, 0, 0); cache[k] = c; order.push(k); if (order.length > 90) delete cache[order.shift()]; return c;
  }
  const lum = (r, g, b) => r * .3 + g * .59 + b * .11;
  function wear(n, g) { // g: {f:Farbe,f2:zweite Farbe,m:Muster}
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
  const HAUT = { mia: [251, 213, 186], ben: [241, 190, 150], robin: [247, 217, 202] };
  function skin(n) {
    const f = L.haut, bs = n == 'body' ? L.basis : ''; if (!img[n] || !f && !bs) return img[n]; const R0 = HAUT[wer] || HAUT.mia, t = f ? hex(f) : R0, q = [t[0] / R0[0], t[1] / R0[1], t[2] / R0[2]], bt = bs && hex(bs);
    return paint(n, f + ',' + bs, (r, g, b, _, y) => { const w = clamp((r - b) / (r + 1) * 9 - .5); if (w < .05) return bt && y > 390 && r > 40 ? shade(bt, lum(r, g, b), 192, 1) : null; return [r * lerp(1, q[0], w), g * lerp(1, q[1], w), b * lerp(1, q[2], w)]; });
  }
  function iris(n) { const f = L.gesicht.auge; if (!f) return img[n]; const t = hex(f); return paint(n, f, (r, g, b) => { const mx = Math.max(r, g, b), mn = Math.min(r, g, b); if (mx - mn < 22 || mn > 205) return null; return shade(t, lum(r, g, b), wer == 'ben' ? 150 : 118, .9); }); }

  /* ---------- Zusammenlegen ---------- */
  const TW = 1152, TH = 2040, tex = mk(TW, TH), tx = tex.getContext('2d'), tail = mk(TW, TH), tt = tail.getContext('2d'), bod = mk(TW, TH), bx = bod.getContext('2d'), ob = mk(TW, TH), ox_ = ob.getContext('2d');
  const FR = M.FR; // Gesichtsfeld in Bildpunkten
  let L = start, E = { auf: 1, mund: 'laecheln', gx: 0, gy: 0, freude: 0, rot: 0 };
  const put = (c, n, im) => { const b = M.l[n]; if (b && (im || img[n])) c.drawImage(im || img[n], b[0], b[1]); };
  function bodyOnce() {
    bx.clearRect(0, 0, TW, TH); put(bx, 'body', skin('body')); bx.globalCompositeOperation = 'destination-out'; put(bx, 'haar_x');
    for (const k of ['oben', 'jacke', 'unten', 'schuhe']) if (L[k].t) put(bx, L[k].t + '_x');
    bx.globalCompositeOperation = 'source-over';
    // Oberteil unter der Jacke: nur zeigen, was nicht seitlich herausschauen würde
    ob.width = TW; if (L.oben.t) { put(ox_, L.oben.t, wear(L.oben.t, L.oben)); if (L.jacke.t) { ox_.globalCompositeOperation = 'destination-out'; put(ox_, L.jacke.t + '_o'); ox_.globalCompositeOperation = 'source-over'; } }
  }
  function eye(c, s, dir) {
    const o = M['o' + s], b = M.l['auge' + s], xs = o.map(p => p[0]), ys = o.map(p => p[1]), cx = (Math.min(...xs) + Math.max(...xs)) / 2, q0 = M.aq, by = Math.max(...ys) - 3 * q0, g = L.gesicht.gr || 1;
    const op = s == 'L' && E.zwinker ? 0 : E.freude > .5 ? 0 : E.auf, hc = L.haar.f ? shade(hex(L.haar.f), 14, 60, .8) : [45, 28, 50];
    c.save(); c.translate(cx, by - 8 * q0); c.scale(g, g); c.translate(-cx, -by + 8 * q0);
    if (op > .22) {
      c.translate(0, by); c.scale(1, op); c.translate(0, -by);
      c.save(); c.beginPath(); o.forEach(p => c.lineTo(p[0], p[1])); c.closePath(); c.save(); c.clip();
      c.fillStyle = '#f7f4f8'; c.fillRect(cx - 40, by - 50, 80, 60);
      const i = M.l['iris' + s]; c.drawImage(iris('iris' + s), i[0] + E.gx * 5 * q0, i[1] + E.gy * 3 * q0); 
      const sh = c.createLinearGradient(0, by - 27 * q0, 0, by - 14 * q0); sh.addColorStop(0, 'rgba(60,40,80,.5)'); sh.addColorStop(1, 'rgba(60,40,80,0)'); c.fillStyle = sh; c.fillRect(cx - 40, by - 50, 80, 40);
      c.restore(); c.restore(); c.drawImage(skin('auge' + s), b[0], b[1]);
    } else {
      const q1 = Math.max(.72, q0), y = by - 5 * q0, w = 21, up = E.freude > .5 ? -1 : 1; c.translate(cx, y); c.scale(q1, q1); c.translate(-cx, -y); c.fillStyle = 'rgb(34,22,38)'; c.beginPath(); c.moveTo(cx - w, y - up * -1); c.quadraticCurveTo(cx, y + up * 13 - (up < 0 ? 3 : 0), cx + w, y); c.quadraticCurveTo(cx, y + up * 13 + (up < 0 ? 4 : -4.5) - (up < 0 ? 3 : 0), cx - w, y); c.fill();
      c.strokeStyle = 'rgb(34,22,38)'; c.lineWidth = 1.8; c.lineCap = 'round'; for (const k of [0, 1, 2]) { const x = cx + dir * (w - 1 - k * 5), q = y + (up > 0 ? k * 2.2 : -k * 2.4); c.beginPath(); c.moveTo(x, q); c.lineTo(x + dir * (5 - k), q + (up > 0 ? 3 + k : 2 - k)); c.stroke(); }
    }
    c.restore();
  }
  function mouth(c) {
    const m = E.mund, [x, y, mw, ms] = M.mund; if (m == 'laecheln' && !L.gesicht.lippe) { put(c, 'mund1', skin('mund1')); return; }
    const lip = L.gesicht.lippe || (wer == 'ben' ? '#c9785e' : '#e8837a'); put(c, 'mund0', skin('mund0')); c.save(); c.translate(x, y); c.rotate(mw); c.scale(ms, ms); c.lineJoin = c.lineCap = 'round';
    const line = () => { c.strokeStyle = '#4a2530'; c.lineWidth = 1.9; };
    if (m == 'zu') { line(); c.beginPath(); c.moveTo(-14, -1); c.quadraticCurveTo(0, 7, 14, -1); c.stroke(); c.strokeStyle = lip; c.globalAlpha = .6; c.lineWidth = 2.6; c.beginPath(); c.moveTo(-5, 7.5); c.quadraticCurveTo(0, 9, 5, 7.5); c.stroke(); }
    else {
      const [w, h, u] = { a: [13, 17, -2], e: [15, 9, -1], o: [7.5, 12, -4], m: [10, 4, 0], froh: [18, 19, -1], laecheln: [18, 12, -1] }[m] || [13, 12, 0];
      const p = () => { c.beginPath(); c.moveTo(-w, -4); c.quadraticCurveTo(0, u + (m == 'o' ? -7 : 0), w, -4); c.bezierCurveTo(w * .9, h * .75, w * .35, h, 0, h); c.bezierCurveTo(-w * .35, h, -w * .9, h * .75, -w, -4); c.closePath(); };
      p(); c.fillStyle = '#8f3540'; c.fill(); c.save(); p(); c.clip(); if (m != 'o' && m != 'm') { c.fillStyle = '#fff'; c.fillRect(-w, -8, w * 2, m == 'froh' ? 11 : 9); } c.fillStyle = '#ee8d8d'; c.beginPath(); c.ellipse(0, h + 1, w * .62, h * .45, 0, 0, 7); c.fill(); c.restore();
      p(); c.strokeStyle = lip; c.lineWidth = 3.4; c.globalAlpha = L.gesicht.lippe ? .95 : .7; c.stroke(); c.globalAlpha = 1; line(); c.lineWidth = 1.5; p(); c.stroke();
    }
    c.restore();
  }
  const dunkel = h => '#' + hex(h).map(v => Math.round(v * .5).toString(16).padStart(2, '0')).join('');
  function stack(c) {
    if (L.jacke.t) put(c, L.jacke.t + '_h', wear(L.jacke.t + '_h', { f: L.jacke.f && dunkel(L.jacke.f) })); c.drawImage(bod, 0, 0); put(c, L.haar.t + '_s', skin(L.haar.t + '_s')); put(c, 'lid', skin('lid')); eye(c, 'L', -1); eye(c, 'R', 1); mouth(c);
    if (E.rot > .02) { for (const [x, y] of M.rouge) { const g = c.createRadialGradient(x, y, 1, x, y, 24); g.addColorStop(0, 'rgba(255,80,90,' + .27 * E.rot + ')'); g.addColorStop(1, 'rgba(255,80,90,0)'); c.fillStyle = g; c.fillRect(x - 25, y - 26, 50, 50); } }
    if (L.gesicht.sprossen) { c.fillStyle = 'rgba(150,80,50,.5)'; for (const [x, y] of [[541, 296], [548, 301], [555, 295], [562, 303], [571, 297], [596, 296], [603, 302], [611, 294], [618, 300], [626, 293], [579, 293], [588, 299]]) { c.beginPath(); c.arc(M.spr[0] + (x - 583.5) * M.spr[2], M.spr[1] + (y - 298) * M.spr[2], 1.35, 0, 7); c.fill(); } }
    if (L.schuhe.t) put(c, L.schuhe.t, wear(L.schuhe.t, L.schuhe));
    const u = L.unten.t; if (u && !(L.oben.t == 'kleid' && WEIT[u])) { if (u == 'rock') put(c, 'bein', skin('bein')); if (u == 'shorts') put(c, 'bein2', skin('bein2')); put(c, u, wear(u, L.unten)); }
    c.drawImage(ob, 0, 0); if (L.jacke.t) put(c, L.jacke.t, wear(L.jacke.t, L.jacke));
    if (L.haar.t) put(c, L.haar.t + '_v', hair(L.haar.t + '_v'));
  }
  const WEIT = { rock: 1, shorts: 1, badeshorts: 1 };
  /* Welche Bilder braucht ein Aussehen? */
  const GRUND = ['body', 'lid', 'mund0', 'mund1', 'augeL', 'augeR', 'irisL', 'irisR', 'haar_x'];
  const namen = n => { const o = [...GRUND, n.haar.t + '_v', n.haar.t + '_h', n.haar.t + '_s']; for (const k of ['oben', 'jacke', 'unten', 'schuhe']) if (n[k].t) o.push(n[k].t, n[k].t + '_x', n[k].t + '_o', n[k].t + '_h'); if (n.unten.t == 'rock') o.push('bein'); if (n.unten.t == 'shorts') o.push('bein2'); return o; };

  /* ---------- Masken: Rumpf, Arme, Beine einzeln beweglich ---------- */
  const GAP = M.gap, SR = M.schritt;
  const mask = mk(TW / 2, TH / 2), mx = mask.getContext('2d', { willReadFrequently: true });
  function masks() {
    const a = M.arme[L.jacke.t || L.oben.t] || M.arme[L.oben.t] || M.arme.eng, eng = a == M.arme.eng || L.oben.t == 'tee' && !L.jacke.t, q = S / 2, w = mask.width, h = mask.height, out = mx.createImageData(w, h), arm = [0, 1].map(s => {
      const c = mk(w, h), x = c.getContext('2d', { willReadFrequently: true }); x.beginPath(); const f = p => [p[0] * q, p[1] * q]; x.moveTo(s ? w : 0, a[s][0][1] * q); a[s].forEach(p => x.lineTo(...f(p))); x.lineTo(s ? w : 0, a[s][a[s].length - 1][1] * q); x.fill(); x.lineWidth = 7; x.stroke(); return x.getImageData(0, 0, w, h).data;
    }), huelle = [L.unten.t == 'rock' && L.oben.t != 'kleid' && 'rock', L.oben.t == 'kleid' && 'kleid', L.jacke.t == 'mantel' && 'mantel'].filter(Boolean), nurRock = huelle.length == 1 && huelle[0] == 'rock', rk = huelle.length && (() => { const c = mk(w, h), x = c.getContext('2d', { willReadFrequently: true }); for (const n of huelle) { const b = M.l[n]; x.drawImage(img[n], b[0] / 2, b[1] / 2, b[2] / 2, b[3] / 2); } return x.getImageData(0, 0, w, h).data; })();
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4, u = x / q, v = y / q, r0 = rk ? rk[i + 3] : 0; let al = arm[0][i + 3], ar = arm[1][i + 3], r = r0; if (nurRock) { if (r > 20 && v > SR - 20) al = ar = 0; } else if (al > 128 || ar > 128) r = 0;
      let leg = 0; if (v > SR - 30) leg = v > SR - 18 ? 255 : 255 * (v - SR + 30) / 12; const sd = u > CX ? 1 : 0, g = ARM[sd], ot = (g.s[0] - u) * (sd ? -1 : 1), sh_ = eng ? 0 : 9 * q * ss(400, 480, v), inA = v < 920 && (arm[0][(y * w + Math.min(w - 1, x + (sh_ | 0))) * 4 + 3] > 128 && sd == 0 || arm[1][(y * w + Math.max(0, x - (sh_ | 0))) * 4 + 3] > 128 && sd == 1) && (u - g.s[0]) * g.u[0] + (v - g.s[1]) * g.u[1] + ot * .55 > 52;
      const gap = curve(GAP, v); out.data[i] = inA ? 0 : v < (rk ? SR + 10 : SR - 6) ? 255 : r; // Rumpf samt Rock
      out.data[i + 1] = al; out.data[i + 2] = ar; out.data[i + 3] = 255; leg = inA ? 0 : leg; if (rk && r > 40 && v < SR + 115) leg = 0; out.data[i + 3] = 128 + (u < gap ? 127 : -128) * leg / 255;
    }
    return out;
  }

  /* ---------- Netz ---------- */
  const GX = 60, GY = 112, X0 = 130, X1 = 796, Y0 = 6, Y1 = 1590, N = (GX + 1) * (GY + 1), rest = new Float32Array(N * 2), uv = new Float32Array(N * 2);
  for (let j = 0, k = 0; j <= GY; j++) for (let i = 0; i <= GX; i++, k++) { rest[k * 2] = lerp(X0, X1, i / GX); rest[k * 2 + 1] = lerp(Y0, Y1, j / GY); uv[k * 2] = rest[k * 2] * S / TW; uv[k * 2 + 1] = rest[k * 2 + 1] * S / TH; }
  const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw gl.getShaderInfoLog(o); return o; };
  const pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, 'attribute vec2 p,t;varying vec2 v;uniform vec2 r;void main(){v=t;vec2 q=p/r*2.-1.;gl_Position=vec4(q.x,-q.y,0,1);}'));
  gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, 'precision mediump float;varying vec2 v;uniform sampler2D a,b;uniform float k;void main(){vec4 c=texture2D(a,v),m=texture2D(b,v);float w=1.;if(k==1.)w=smoothstep(.3,.7,m.r);else if(k==2.)w=smoothstep(.3,.7,m.g);else if(k==3.)w=smoothstep(.3,.7,m.b);else if(k>=4.){float g=(m.a-.502)*2.;w=smoothstep(.03,.3,k<4.5?g:-g);}if(k==1.&&v.y<.47)c.rgb*=mix(.35,1.,smoothstep(.55,.98,m.r));gl_FragColor=c*w;}'));
  gl.linkProgram(pr); gl.useProgram(pr); const loc = n => gl.getUniformLocation(pr, n), uR = loc('r'), uK = loc('k'); gl.uniform1i(loc('a'), 0); gl.uniform1i(loc('b'), 1);
  const at = (n, d) => { const b = gl.createBuffer(), l = gl.getAttribLocation(pr, n); gl.bindBuffer(gl.ARRAY_BUFFER, b); if (d) gl.bufferData(gl.ARRAY_BUFFER, d, gl.STATIC_DRAW); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 2, gl.FLOAT, false, 0, 0); return b; };
  at('t', uv); const pb = at('p'); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  const T = u => { const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + u); gl.bindTexture(gl.TEXTURE_2D, t); for (const [a, b] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, a, b); return t; };
  const tM = T(1), tC = T(0), tT = T(0); 
  const up = (t, u, src, pm) => { gl.activeTexture(gl.TEXTURE0 + u); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, pm); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src); };
  const parts = [0, 1, 2, 3, 4, 5].map(() => ({ ib: gl.createBuffer(), n: 0, vs: [], pos: new Float32Array(N * 2) }));
  function cells() { // nur Netzfelder mit Bildinhalt rechnen
    const c = mk(GX, GY), x = c.getContext('2d', { willReadFrequently: true }), rd = t => { x.clearRect(0, 0, GX, GY); x.imageSmoothingQuality = 'high'; x.drawImage(t, X0 * S, Y0 * S, (X1 - X0) * S, (Y1 - Y0) * S, 0, 0, GX, GY); return x.getImageData(0, 0, GX, GY).data; }, A = rd(tex), B = rd(tail), md = lastMask.data, mw = lastMask.width;
    parts.forEach((p, k) => {
      const on = new Uint8Array(GX * GY), idx = [], used = new Uint8Array(N);
      for (let j = 0; j < GY; j++) for (let i = 0; i < GX; i++) { const q = j * GX + i; let a = (k == 0 ? B : A)[q * 4 + 3] > 0; if (a && k) { a = false; for (let s = 0; s < 9 && !a; s++) { const u = lerp(X0, X1, (i + (s % 3) / 2) / GX), v = lerp(Y0, Y1, (j + (s / 3 | 0) / 2) / GY), m = ((v * S / 2 | 0) * mw + (u * S / 2 | 0)) * 4; a = k == 1 ? md[m] > 60 : k == 2 ? md[m + 1] > 60 : k == 3 ? md[m + 2] > 60 : (k == 4 ? md[m + 3] > 134 : md[m + 3] < 122); } } on[q] = a; }
      for (let j = 0; j < GY; j++) for (let i = 0; i < GX; i++) { let a = 0; for (let y = -1; y < 2; y++) for (let z = -1; z < 2; z++) { const jj = j + y, ii = i + z; if (jj >= 0 && ii >= 0 && jj < GY && ii < GX && on[jj * GX + ii]) a = 1; } if (a) { const v = j * (GX + 1) + i, w = v + GX + 1; idx.push(v, v + 1, w, v + 1, w + 1, w); used[v] = used[v + 1] = used[w] = used[w + 1] = 1; } }
      p.vs = []; for (let i = 0; i < N; i++) if (used[i]) p.vs.push(i); p.n = idx.length; gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, p.ib); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(idx), gl.STATIC_DRAW);
    });
  }
  let lastMask;
  function rebuild() {
    bodyOnce(); tx.clearRect(0, 0, TW, TH); stack(tx); tt.clearRect(0, 0, TW, TH); put(tt, L.haar.t + '_h', hair(L.haar.t + '_h'));
    lastMask = masks(); up(tC, 0, tex, true); up(tT, 0, tail, true); up(tM, 1, lastMask, false); cells(); faceKey = '';
  }
  let faceKey = ''; const fc = mk(FR[2], FR[3]), fx = fc.getContext('2d');
  function face() {
    const k = [E.auf.toFixed(1), E.mund, E.gx.toFixed(1), E.gy.toFixed(1), E.freude > .5, E.rot.toFixed(1), E.zwinker].join(); if (k == faceKey) return; faceKey = k;
    fx.setTransform(1, 0, 0, 1, 0, 0); fx.clearRect(0, 0, FR[2], FR[3]); fx.translate(-FR[0], -FR[1]); stack(fx);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tC); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); gl.texSubImage2D(gl.TEXTURE_2D, 0, FR[0], FR[1], gl.RGBA, gl.UNSIGNED_BYTE, fc);
  }

  /* ---------- Körperbau ---------- */
  const B0 = { groesse: 1, kopf: 1, hals: 1, schultern: 1, brust: 1, taille: 1, huefte: 1, armlang: 1, armdick: 1, hand: 1, beinlang: 1, beindick: 1, wade: 1, fuss: 1 };
  let B = { ...B0, ...start.koerper };
  const SP = M.sprung, LEG = M.bein, FY = M.FY, BO = M.boden, WK = M.wk;
  let wk; function shapeKeys() { wk = [[WK[0], 1], [WK[1], lerp(1, B.schultern, .5)], [WK[2], B.schultern], [WK[3], B.brust], [WK[4], B.taille], [WK[5], B.taille], [WK[6], B.huefte]]; }
  const out = [0, 0];
  // Im Sitzen zeigen die Oberschenkel nach vorn, deshalb werden sie gestaucht
  const sitzY = y => { const a = SR - 20, k = SR + 265, z = P.sitz; return !z ? y : y <= a ? y : y < k ? a + (y - a) * lerp(1, .42, z) : y - (k - a) * .58 * z; };
  const legY = y => (y = sitzY(y)) <= SP ? y : SP + (Math.min(y, sitzY(FY)) - SP) * B.beinlang + (y > sitzY(FY) ? (y - sitzY(FY)) * lerp(1, B.fuss, .7) : 0);
  function body(x, y, leg) {
    const w = curve(wk, y); let X = CX + (x - CX) * w, Y = legY(y);
    if (leg >= 0) { const k = ss(SR - 90, SR + 70, y), c = curve(LEG[leg], y), t = y > FY - 12 ? lerp(B.wade, B.fuss, ss(FY - 12, FY + 26, y)) : curve([[SR - 30, B.beindick], [SR + 210, B.beindick], [SR + 390, B.wade]], y); X = lerp(X, CX + (c - CX) * lerp(1, B.huefte, .8) + (x - c) * t, k); }
    if (y < KN + 30) { const k = 1 - ss(KN, KN + 30, y), nk = (B.hals - 1) * 40; X = lerp(X, CX + (x - CX) * lerp(1, B.kopf, clamp((KN + 20 - y) / 30)), k); Y = y < KN ? KN + (y - KN) * B.kopf - nk : Y - nk * k; }
    out[0] = X; out[1] = Y;
  }
  const ARM = M.arm.map(a => ({ s: a[0], e: a[1], w: a[2] }));
  const rot = (p, cx, cy, a) => { if (!a) return; const c = Math.cos(a), s = Math.sin(a), x = p[0] - cx, y = p[1] - cy; p[0] = cx + x * c - y * s; p[1] = cy + x * s + y * c; };
  const norm = (a, b) => { const x = b[0] - a[0], y = b[1] - a[1], l = Math.hypot(x, y); return [x / l, y / l, l]; };
  ARM.forEach(a => { a.u = norm(a.s, a.e); a.f = norm(a.e, a.w); const m = [a.u[0] + a.f[0], a.u[1] + a.f[1]], l = Math.hypot(...m); a.m = [m[0] / l, m[1] / l]; });

  /* ---------- Haltung ---------- */
  const P = { x: 0, y: 0, k: 1, lean: 0, tilt: 0, kopf: 0, dreh: 0, nick: 0, a: [[0, 0, 0], [0, 0, 0]], bein: [0, 0], atem: 0, q: 1, sch: [0, 0], zopf: 0, straehne: 0, huefte: 0, sitz: 0 };
  let BOT = 0, zoom = 0, zoomT = 0, RX = 1000, RY = 1700, BASE = 1;
  function solve() {
    shapeKeys(); const ground = legY(BO), k = BASE * P.k * B.groesse * lerp(1, 2.55, zoom), ox = RX / 2 + P.x, oy = lerp(RY - BOT - 40 * BASE, RY * .54 + (ground - KN + 67) * k, zoom) + P.y;
    const fin = (p, o, i) => { rot(p, CX, ground, P.lean); o[i * 2] = ox + (p[0] - CX) * k * P.q; o[i * 2 + 1] = oy + (p[1] - ground) * k; };
    const top = (p, y) => { const w = 1 - ss(440, 690, y); if (P.tilt) rot(p, CX, 650, P.tilt * w); p[1] -= P.atem * 3.2 * (1 - ss(330, 620, y)); };
    const head = (p, x, y) => { const w = 1 - ss(KN - 8, KN + 44, y); if (w <= 0) return; const f = Math.exp(-((x - CX) ** 2 + (y - KN + 70 * HS) ** 2) / (7800 * HS * HS)) * HS; p[0] += P.dreh * 13 * f; p[1] += P.nick * 9 * f; rot(p, CX, M.hals - (B.hals - 1) * 20, P.kopf * w); };
    const p = [0, 0], q = [0, 0];
    parts.forEach((pt, n) => {
      if (!pt.n) return; const o = pt.pos;
      if (n == 2 || n == 3) {
        const s = n - 2, a = ARM[s], g = P.a[s], sg = s ? -1 : 1; body(a.s[0], a.s[1], -1); const sx = out[0], sy = out[1], len = B.armlang, th = B.armdick; let ex = sx + a.u[0] * a.u[2] * len, ey = sy + a.u[1] * a.u[2] * len, wx = ex + a.f[0] * a.f[2] * len, wy = ey + a.f[1] * a.f[2] * len;
        const eck = (x, y, o, i) => {
          const dx = x - a.s[0], dy = y - a.s[1], along = dx * a.u[0] + dy * a.u[1], we = ss(-42, 42, (x - a.e[0]) * a.m[0] + (y - a.e[1]) * a.m[1]), wh = ss(-14, 16, (x - a.w[0]) * a.f[0] + (y - a.w[1]) * a.f[1]), out_ = (a.s[0] - x) * sg, ws = ss(-34, 62, along + out_ * .55);
          body(x, y, -1); const bX = out[0], bY = out[1]; // Rumpf-Form
          let l1 = along, c1 = dx * -a.u[1] + dy * a.u[0]; const fx_ = x - a.e[0], fy_ = y - a.e[1]; let l2 = fx_ * a.f[0] + fy_ * a.f[1], c2 = fx_ * -a.f[1] + fy_ * a.f[0];
          const ux = sx + a.u[0] * l1 * len - a.u[1] * c1 * th, uy = sy + a.u[1] * l1 * len + a.u[0] * c1 * th, hx = x - a.w[0], hy = y - a.w[1];
          let gx = ex + a.f[0] * l2 * len - a.f[1] * c2 * th, gy = ey + a.f[1] * l2 * len + a.f[0] * c2 * th; gx = lerp(gx, wx + hx * B.hand, wh); gy = lerp(gy, wy + hy * B.hand, wh);
          p[0] = lerp(ux, gx, we); p[1] = lerp(uy, gy, we); rot(p, wx, wy, g[2] * sg * wh); rot(p, ex, ey, g[1] * sg * we); rot(p, sx, sy, g[0] * sg * ws);
          p[0] = lerp(bX, p[0], ws); p[1] = lerp(bY, p[1], ws); top(p, lerp(y, a.s[1], ws)); if (y < KN + 44) { const w0 = 1 - ws; if (w0 > 0) head(p, x, y); } fin(p, o, i);
        };
        for (const i of pt.vs) eck(rest[i * 2], rest[i * 2 + 1], o, i); eck(a.w[0] + a.f[0] * 62, a.w[1] + a.f[1] * 62, api.haende[s], 0);
      } else for (const i of pt.vs) {
        const x = rest[i * 2], y = rest[i * 2 + 1]; let lg = n > 3 ? n - 4 : -1;
        if (n == 0) { // Zopf hängt am Kopf und schwingt nach
          const kp = KN - 7, [zx, zy] = L.haar.t == 'pony' ? [410, 150] : [CX, KN - 130], schwer = L.haar.t == 'pony' ? 1 : .35; body(x, Math.min(y, kp), -1); p[0] = out[0]; p[1] = y < kp ? out[1] : kp - (B.hals - 1) * 40 + (y - kp) * B.kopf; if (y >= kp) p[0] = CX + (x - CX) * B.kopf; body(zx, zy, -1); const d = Math.hypot(x - zx, y - zy); rot(p, out[0], out[1], P.zopf * schwer * ss(20, 460, d)); p[0] += Math.sin(P.zopfw - d * .013) * 5 * ss(80, 420, d); p[1] -= P.atem * 3; rot(p, CX, M.hals, P.kopf * (schwer == 1 ? 1 : 1 - .7 * ss(KN, KN + 160, y))); if (P.tilt) rot(p, CX, 650, P.tilt); fin(p, o, i); continue;
        }
        body(x, y, lg); p[0] = out[0]; p[1] = out[1];
        if (lg >= 0) { const l = P.bein[lg], u = ss(SP + 20, 1400, y); if (l > 0) { p[1] -= l * 88 * u; const c = curve(LEG[lg], y); p[0] += (p[0] - (CX + (c - CX))) * l * .09 * u + (lg ? -1 : 1) * l * 12 * u; } p[0] += P.huefte * ss(1450, 700, y) + P.sch[lg] * ss(SR - 40, FY, y); }
        else { p[0] += P.huefte * ss(300, 700, y); if (y > SP + 20 && (L.unten.t == 'rock' || L.oben.t == 'kleid' || L.jacke.t == 'mantel')) p[0] += Math.sin(P.zopfw * .9 + x * .03) * 2.2 * P.schwung * ss(SP + 40, SP + 300, y); }
        const br = P.atem * ss(330, 430, y) * (1 - ss(470, 580, y)); p[0] += (p[0] - CX) * br * .012;
        top(p, y); head(p, x, y); fin(p, o, i);
      }
    });
    api.kopfOrt = (() => { const ky = KN - 77 * HS; body(CX, ky, -1); p[0] = out[0]; p[1] = out[1]; top(p, ky); head(p, CX, ky); const o = [0, 0]; fin(p, o, 0); return o; })();
    api.unten = oy; api.mass = k;
  }
  function draw() {
    face(); solve(); gl.viewport(0, 0, cv.width, cv.height); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.uniform2f(uR, RX, RY); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, tM); gl.activeTexture(gl.TEXTURE0);
    for (const n of [0, 4, 5, 1, 2, 3]) { const p = parts[n]; if (!p.n) continue; gl.bindTexture(gl.TEXTURE_2D, n ? tC : tT); gl.uniform1f(uK, n); gl.bindBuffer(gl.ARRAY_BUFFER, pb); gl.bufferData(gl.ARRAY_BUFFER, p.pos, gl.DYNAMIC_DRAW); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, p.ib); gl.drawElements(gl.TRIANGLES, p.n, gl.UNSIGNED_SHORT, 0); }
  }

  /* ---------- Leben ---------- */
  const T0 = { act: '', t: 0 }; let now = 0, blink = 2, look = [0, 0], lookT = [0, 0], zv = 0, talk = 0, joy = 0, blush = 0, wink = 0, idle = 0, calm = false, halt = '', mim = null, geh = null;
  const DUR = { winken: 2.9, jubeln: 2.4, tanzen: 5.2, laufen: 4.6, kichern: 1.5, streicheln: 1.6, hopp: .8, high5: 1.5 };
  const ez = (t, d, a = .3, b = .35) => Math.min(ss(0, a, t), 1 - ss(d - b, d, t));
  function step(dt) {
    now += dt; zoom = lerp(zoom, zoomT, 1 - Math.exp(-dt * 6)); if (T0.act) { T0.t += dt; if (T0.t > DUR[T0.act]) { T0.act = ''; } }
    const a = T0.act, t = T0.t, i = calm ? 0 : 1, sw = Math.sin(now * 1.15);
    P.x = P.y = 0; P.k = 1; P.lean = 0; P.schwung = i * .6; P.atem = i * (.5 + .5 * Math.sin(now * 1.9)); P.tilt = i * sw * .008; P.huefte = i * Math.sin(now * .6) * 2.5; P.bein = [0, 0]; P.sch = [0, 0];
    const A = [[i * (.02 + sw * .012), .02 * sw * i, .05 * sw * i], [i * (.02 - sw * .012), -.02 * sw * i, -.05 * sw * i]]; let kopf = i * Math.sin(now * .8) * .02 + look[0] * .055, fr = 0, m = 'laecheln', ny = 0;
    if (a == 'winken') { const k = ez(t, DUR.winken); A[1] = [k * 1.02, k * 1.78 + k * Math.sin(t * 11) * .26, k * (.1 + Math.sin(t * 11 - .8) * .22)]; kopf += k * .07; P.tilt -= k * .025; m = t < 1.7 ? 'froh' : m; }
    if (a == 'high5') { const k = ez(t, DUR.high5, .22, .3); A[1] = [k * 1.15, k * 1.75, k * .1]; fr = t > .3 && t < 1.2 ? 1 : 0; m = 'froh'; P.y -= Math.max(0, Math.sin(t * 6)) * 16 * k * BASE; }
    if (a == 'jubeln') { const k = ez(t, DUR.jubeln, .22, .35), h = Math.abs(Math.sin(t * 5.4)) * k; A[0] = [k * (1.7 + h * .15), k * .85, 0]; A[1] = [k * (1.7 + h * .15), k * .85, 0]; P.y = -h * 70 * BASE; P.bein = [h * .35, h * .2]; fr = 1; m = 'froh'; P.schwung = 3; }
    if (a == 'tanzen') { const k = ez(t, DUR.tanzen, .4, .5), b = t * 6.6; P.huefte = Math.sin(b) * 17 * k; P.tilt = -Math.sin(b) * .05 * k; kopf += Math.sin(b + .5) * .09 * k; A[0] = [k * (.5 + Math.sin(b) * .22), k * (1.55 + Math.sin(b * 2) * .2), 0]; A[1] = [k * (.5 - Math.sin(b) * .22), k * (1.55 - Math.sin(b * 2) * .2), 0]; P.bein = [Math.max(0, Math.sin(b)) * .22 * k, Math.max(0, -Math.sin(b)) * .22 * k]; P.y = -Math.abs(Math.sin(b)) * 9 * k * BASE; fr = Math.sin(t * 1.3) > .4 ? 1 : 0; m = 'froh'; P.schwung = 3; }
    if (a == 'laufen') { const d = DUR.laufen - .5, k = clamp(t / d), b = t * 7.2, f = 1 - ss(d - .3, d + .4, t); P.k = lerp(.42, 1, k * k * .55 + k * .45); P.y = -(1 - P.k) * RY * .36; P.x = Math.sin((1 - k) * 2.5) * RX * .3 * (1 - k * .3); P.bein = [Math.max(0, Math.sin(b)) * f, Math.max(0, -Math.sin(b)) * f]; P.y -= Math.abs(Math.cos(b)) * 11 * f * BASE * P.k; P.huefte = Math.sin(b) * 6 * f; P.tilt = Math.sin(b) * .018 * f; A[0] = [f * (.07 - Math.sin(b) * .12), f * (.12 + Math.max(0, -Math.sin(b)) * -.35), 0]; A[1] = [f * (.07 + Math.sin(b) * .12), f * (.12 + Math.max(0, Math.sin(b)) * -.35), 0]; P.schwung = 2.5; zv += Math.cos(b) * .02 * f; }
    if (a == 'kichern') { const k = ez(t, DUR.kichern, .15, .3); P.y = -Math.abs(Math.sin(t * 17)) * 5 * k * BASE; P.tilt += Math.sin(t * 17) * .012 * k; kopf += -.08 * k; A[0] = [k * -.02, k * -.95, 0]; A[1] = [k * -.02, k * -.95, 0]; fr = 1; m = 'froh'; blush = 1; }
    if (a == 'streicheln') { const k = ez(t, DUR.streicheln, .2, .4); kopf += Math.sin(t * 3.4) * .06 * k; ny = .5 * k; fr = 1; m = 'zu'; blush = 1; }
    if (a == 'hopp') { const k = Math.sin(clamp(t / .5) * Math.PI); P.y = -k * 46 * BASE; P.bein = [k * .3, k * .3]; A[0][0] += k * .35; A[1][0] += k * .35; m = 'o'; }
    // Seitlich gehen (von = -1 bis 1): ein Fuß trägt, der andere schwingt vor
    P.q = lerp(P.q, geh && !a ? 1 - Math.abs(geh) * .2 : 1, 1 - Math.exp(-dt * 8));
    if (geh !== null && !a) { const b = now * 9, s = Math.sin(b), c = Math.cos(b); P.bein = [Math.max(0, s) * .62, Math.max(0, -s) * .62]; P.sch = [-c * 58 * geh, c * 58 * geh]; P.y = -Math.abs(c) * 8 * BASE; P.huefte = s * 5; P.tilt = geh * .025 + s * .01; A[0] = [.06 + c * .2 * (geh || .5), .12, 0]; A[1] = [.06 - c * .2 * (geh || .5), .12, 0]; P.schwung = 2.2; }
    // Haltungen bleiben, bis eine andere kommt (Sachen im Zuhause benutzen)
    let zu = false, sitz = 0; if (halt && !a && geh === null) { const w = Math.sin(now * 2.2), v = Math.sin(now * 9);
      if (halt == 'sitzen') { sitz = 1; A[0] = [.02, -.5, 0]; A[1] = [.02, -.5, 0]; }
      if (halt == 'schlafen') { zu = true; kopf = .1 + Math.sin(now * .9) * .015; m = 'zu'; P.huefte = 0; }
      if (halt == 'lesen' || halt == 'halten') { sitz = halt == 'lesen' ? 1 : 0; A[0] = [.05, -1.75 + w * .02, 0]; A[1] = [.05, -1.75 + w * .02, 0]; ny = .55; }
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
    if (talk > 0) { talk -= dt; const s = Math.sin(now * 19) + Math.sin(now * 11.3); if (m != 'froh') m = s > .9 ? 'a' : s > .1 ? 'e' : s > -.7 ? 'm' : 'o'; ny += Math.sin(now * 3.1) * .18; if (!a && !halt && geh === null) { const g = Math.min(1, talk * 2) * .8; A[1] = [g * (.02 + Math.sin(now * 2.3) * .05), g * (1.5 + Math.sin(now * 3.7) * .16), g * Math.sin(now * 3.1) * .2]; } }
    const f = 1 - Math.exp(-dt * 14), g = 1 - Math.exp(-dt * 7);
    for (const s of [0, 1]) for (const j of [0, 1, 2]) P.a[s][j] = lerp(P.a[s][j], A[s][j], a == 'winken' || a == 'jubeln' || a == 'tanzen' || a == 'high5' ? lerp(f, 1, .45) : f);
    look[0] = lerp(look[0], lookT[0], g); look[1] = lerp(look[1], lookT[1], g); const pk = P.kopf; P.kopf = lerp(P.kopf, kopf, f); P.dreh = look[0]; P.nick = look[1] + ny;
    const tgt = -P.tilt * 2 + (P.kopf - pk) * -3 + (P.x - (step.x || 0)) * -.002 + Math.sin(now * 1.3) * .018 * i + Math.sin(now * 7) * .02 * (P.schwung > 2 ? 1 : 0); step.x = P.x; zv += (tgt - P.zopf) * dt * 46; zv *= Math.exp(-dt * 3.2); P.zopf = clamp(P.zopf + zv * dt, -.5, .5); P.zopfw = now * 2.2;
    if (!calm) { blink -= dt; if (blink < -.18) blink = 2 + Math.random() * 3.5; } E.auf = zu ? 0 : blink < 0 ? Math.abs(blink + .09) / .09 : 1; E.freude = Math.max(fr, joy > 0 ? 1 : 0); joy -= dt; wink -= dt; E.zwinker = wink > 0; E.rot = lerp(E.rot, blush, g); if (!a) blush = Math.max(0, blush - dt * .5); E.mund = m; E.gx = look[0]; E.gy = look[1];
  }

  let lauf = 0, tot = false;
  const api = {
    M, haende: [[0, 0], [0, 0]], weg() { tot = true; const e = gl.getExtension('WEBGL_lose_context'); if (e) e.loseContext(); },
    haltung(n) { halt = n || ''; }, get haltungIst() { return halt; }, mimik(m) { mim = m; }, gang(v) { geh = v == null ? null : clamp(v, -1, 1); if (geh !== null) lookT = [geh * .9, .05]; else lookT = [0, 0]; }, wach() { blink = 2; },
    async look(n) { const k = ++lauf; await F.hol(namen(n)); if (k != lauf || tot) return; L = n; B = { ...B0, ...n.koerper }; rebuild(); }, body(k) { B = { ...B0, ...k }; }, act(n) { T0.act = n; T0.t = 0; if (n == 'laufen') { P.zopf = .1; } }, get acting() { return T0.act; }, talk(s) { talk = s; }, nah(v) { zoomT = v ? 1 : 0; }, get zoom() { return zoom; }, wink() { wink = .7; },
    blick(x, y) { lookT = [clamp(x, -1, 1), clamp(y, -1, 1)]; }, schubs(v) { zv += clamp(v, -3, 3); }, calm(v) { calm = v; }, size(w, h, base, bot = 0) { BOT = bot; cv.width = w; cv.height = h; RX = w; RY = h; BASE = base; }, step, draw, hoehe() { shapeKeys(); return (legY(BO) - KN + (KN - M.scheitel) * B.kopf + (B.hals - 1) * 40) * B.groesse; }, P, muster: Object.keys(PAT),
    probe(n, f, f2, g = 72) { const mitte = ['herz', 'blitz', 'mond', 'wusel'].includes(n), c = mk(g, g), x = c.getContext('2d'), k = g / 150; x.fillStyle = f || '#8b8f9c'; x.fillRect(0, 0, g, g); const m = mk(150, 150), y = m.getContext('2d'); if (mitte) y.translate(75 - CX * S, 75 - BR * S); PAT[n](y, 150, 150, [0, 0, 150, 150]); y.setTransform(1, 0, 0, 1, 0, 0); y.globalCompositeOperation = 'source-in'; y.fillStyle = f2 || '#ff6b5e'; y.fillRect(0, 0, 150, 150); x.scale(k, k); x.drawImage(m, 0, 0); return c.toDataURL(); }, B0,
    treffer(x, y) { const k = api.mass, X = (x - RX / 2 - P.x) / k + CX, Y = (y - api.unten) / k + legY(BO); if (Math.abs(X - CX) > 340 || Y < 20) return ''; if (Y < KN + 8) return Math.abs(X - CX) < 135 * HS ? 'kopf' : X < CX && L.haar.t == 'pony' ? 'zopf' : ''; if (Y > 650 && Math.abs(X - CX) > M.hw - 6 && Y < 940) return 'hand'; if (X < 330 && Y < 560 && X > 240 && L.haar.t == 'pony') return 'zopf'; if (Math.abs(X - CX) > 230) return ''; return Y < SP + 20 ? 'bauch' : Y < FY - 50 ? 'bein' : 'fuss'; }
  };
  await F.hol(namen(L)); rebuild(); return api;
}
