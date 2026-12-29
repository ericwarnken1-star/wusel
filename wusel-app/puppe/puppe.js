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
async function wuselPuppe(cv, wer, start, bild) { // bild: nur ein Standbild, dann ohne Stufenbilder, das spart Zeit beim Start der App
  const F = await wuselFigur(wer), M = F.M, S = M.s, W = M.w, H = M.h, CX = 463, KN = M.kinn, HS = (M.kinn - M.scheitel) / 230, I = M.i;
  const opt = { premultipliedAlpha: true, alpha: true, antialias: true }, gl2 = cv.getContext('webgl2', opt), gl = gl2 || cv.getContext('webgl', opt);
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
  const TW = 1152, TH = 2040, tex = mk(TW, TH), tx = tex.getContext('2d'), tail = mk(TW, TH), tt = tail.getContext('2d'), bod = mk(TW, TH), bx = bod.getContext('2d'), beinB = mk(TW, TH), bb = beinB.getContext('2d'), huelB = mk(TW, TH), hb = huelB.getContext('2d'), ob = mk(TW, TH), ox_ = ob.getContext('2d');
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
  // Nur die Beine, ohne alles, was darüber fällt. So lässt sich das Bein in der Hüfte beugen, ohne den Pulli mitzureißen
  function nurBeine(c) {
    c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = 'source-over'; c.clearRect(0, 0, TW, TH); const u = L.unten.t, frei = !u || WEIT[u] || L.oben.t == 'kleid';
    c.save(); c.beginPath(); if (frei) { c.rect((CX - M.hw - 4) * S, (SR - 120) * S, (M.hw * 2 + 8) * S, 270 * S); c.rect(0, (SR + 148) * S, TW, TH); } else c.rect(0, (FY - 130) * S, TW, TH); c.clip(); c.drawImage(bod, 0, 0); c.restore();
    if (L.schuhe.t) put(c, L.schuhe.t, wear(L.schuhe.t, L.schuhe));
    if (u && L.oben.t != 'kleid') { if (u == 'rock') put(c, 'bein', skin('bein')); else { if (u == 'shorts') put(c, 'bein2', skin('bein2')); put(c, u, wear(u, L.unten)); } }
    // Unter Kleid und Rock sieht man im Sitzen den Stoff von innen, nicht die Unterwäsche
    if (L.oben.t == 'kleid' || u == 'rock') { c.save(); c.beginPath(); c.rect(0, 0, TW, (SR + 150) * S); c.clip(); c.globalCompositeOperation = 'source-atop'; if (L.oben.t == 'kleid') c.drawImage(ob, 0, 0); else put(c, 'rock', wear('rock', L.unten)); c.fillStyle = 'rgba(40,20,20,.28)'; c.fillRect(0, 0, TW, TH); c.restore(); }
  }
  // Was über die Hüfte fällt: Rock, Kleid, langer Pulli, Jacke
  function nurHuelle(c) {
    c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, TW, TH); c.save(); c.beginPath(); c.rect(0, (SR - 130) * S, TW, TH); c.clip();
    if (L.unten.t == 'rock' && L.oben.t != 'kleid') put(c, 'rock', wear('rock', L.unten)); c.drawImage(ob, 0, 0); if (L.jacke.t) put(c, L.jacke.t, wear(L.jacke.t, L.jacke)); c.restore();
  }
  /* Welche Bilder braucht ein Aussehen? */
  const GRUND = ['body', 'lid', 'mund0', 'mund1', 'augeL', 'augeR', 'irisL', 'irisR', 'haar_x'];
  const namen = n => { const o = [...GRUND, n.haar.t + '_v', n.haar.t + '_h', n.haar.t + '_s']; for (const k of ['oben', 'jacke', 'unten', 'schuhe']) if (n[k].t) o.push(n[k].t, n[k].t + '_x', n[k].t + '_o', n[k].t + '_h'); if (n.unten.t == 'rock') o.push('bein'); if (n.unten.t == 'shorts') o.push('bein2'); return o; };

  /* ---------- Masken: Rumpf, Arme, Beine einzeln beweglich ---------- */
  const GAP = M.gap, SR = M.schritt;
  let huelleAn = false;
  const mask = mk(TW / 2, TH / 2), mx = mask.getContext('2d', { willReadFrequently: true });
  function masks() {
    const a = M.arme[L.jacke.t || L.oben.t] || M.arme[L.oben.t] || M.arme.eng, eng = a == M.arme.eng || L.oben.t == 'tee' && !L.jacke.t, q = S / 2, w = mask.width, h = mask.height, out = mx.createImageData(w, h), arm = [0, 1].map(s => {
      const c = mk(w, h), x = c.getContext('2d', { willReadFrequently: true }); x.beginPath(); const f = p => [p[0] * q, p[1] * q]; x.moveTo(s ? w : 0, a[s][0][1] * q); a[s].forEach(p => x.lineTo(...f(p))); x.lineTo(s ? w : 0, a[s][a[s].length - 1][1] * q); x.fill(); x.lineWidth = 7; x.stroke(); return x.getImageData(0, 0, w, h).data;
    }), halb = c0 => { const c = mk(w, h), x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(c0, 0, 0, w, h); return x.getImageData(0, 0, w, h).data; }, hue = halb(huelB);
    // Was von Hose oder Rock ist (und nicht vom Oberteil verdeckt), gehört nie zum Arm
    const hose = (() => { const c = mk(w, h), x = c.getContext('2d', { willReadFrequently: true }), z = n => { const b = M.l[n]; if (b && img[n]) x.drawImage(img[n], b[0] / 2, b[1] / 2, b[2] / 2, b[3] / 2); }; const kl = L.oben.t == 'kleid'; if (kl) { z('kleid'); x.clearRect(0, 0, w, 600 * q); } else if (L.unten.t) z(L.unten.t); x.globalCompositeOperation = 'destination-out'; if (L.oben.t && !kl) z(L.oben.t); if (L.jacke.t) z(L.jacke.t); return x.getImageData(0, 0, w, h).data; })();
    const HB = Math.abs(curve(LEG[0], SR) - 460) + 70, bein0 = SR - 104; huelleAn = false; for (let i = (((SR - 78) * q | 0) * w) * 4 + 3; i < hue.length; i += 4) if (hue[i] > 128) { huelleAn = true; break; }
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4, u = x / q, v = y / q, r0 = hue[i + 3]; const ho = hose[i + 3] > 14 || hose[i - 1] > 14 || hose[i + 7] > 14; let al = ho ? 0 : arm[0][i + 3], ar = ho ? 0 : arm[1][i + 3]; const r = !ho && (al > 128 || ar > 128) ? 0 : r0;
      let leg = 0; if (v > bein0) leg = v > bein0 + 20 ? 255 : 255 * (v - bein0) / 20; const sd = u > CX ? 1 : 0, g = ARM[sd], ot = (g.s[0] - u) * (sd ? -1 : 1), sh_ = eng ? 0 : 9 * q * ss(400, 480, v), inA = !ho && v < 920 && (arm[0][(y * w + Math.min(w - 1, x + (sh_ | 0))) * 4 + 3] > 128 && sd == 0 || arm[1][(y * w + Math.max(0, x - (sh_ | 0))) * 4 + 3] > 128 && sd == 1) && (u - g.s[0]) * g.u[0] + (v - g.s[1]) * g.u[1] + ot * .55 > 52;
      const gap = curve(GAP, v); out.data[i] = inA ? 0 : v < bein0 + 24 ? 255 : v >= SR - 4 ? r : Math.max(r, 255 * clamp(1.5 - (Math.abs(u - gap) - lerp(HB, 20, (v - bein0 - 24) / (SR - 4 - bein0 - 24))) / 14)); // Rumpf samt Rock
      out.data[i + 1] = al; out.data[i + 2] = ar; out.data[i + 3] = 255; out.data[i + 3] = 128 + (u < gap ? 127 : -128) * leg / 255;
    }
    return out;
  }

  /* ---------- Netz ---------- */
  const GX = 60, GY = 112, X0 = 130, X1 = 796, Y0 = 6, Y1 = 1590, N = (GX + 1) * (GY + 1), rest = new Float32Array(N * 2), uv = new Float32Array(N * 2);
  for (let j = 0, k = 0; j <= GY; j++) for (let i = 0; i <= GX; i++, k++) { rest[k * 2] = lerp(X0, X1, i / GX); rest[k * 2 + 1] = lerp(Y0, Y1, j / GY); uv[k * 2] = rest[k * 2] * S / TW; uv[k * 2 + 1] = rest[k * 2 + 1] * S / TH; }
  const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw gl.getShaderInfoLog(o); return o; };
  const pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, 'attribute vec2 p,t;varying vec2 v;uniform vec2 r;void main(){v=t;vec2 q=p/r*2.-1.;gl_Position=vec4(q.x,-q.y,0,1);}'));
  gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, 'precision mediump float;varying vec2 v;uniform sampler2D a,b;uniform float k,h;void main(){vec4 c=texture2D(a,v),m=texture2D(b,v);float w=1.;if(k==1.)w=smoothstep(.3,.7,m.r);else if(k==2.)w=smoothstep(.3,.7,m.g);else if(k==3.)w=smoothstep(.3,.7,m.b);else if(k>=4.){float g=(m.a-.502)*2.;w=smoothstep(.03,.3,k<4.5?g:-g);}if(k==1.&&v.y<.47)c.rgb*=mix(.35,1.,smoothstep(.55,.98,m.r));c.rgb*=h;gl_FragColor=c*w;}'));
  gl.linkProgram(pr); gl.useProgram(pr); const loc = n => gl.getUniformLocation(pr, n), uR = loc('r'), uK = loc('k'), uH = loc('h'); gl.uniform1i(loc('a'), 0); gl.uniform1i(loc('b'), 1);
  const at = (n, d) => { const b = gl.createBuffer(), l = gl.getAttribLocation(pr, n); gl.bindBuffer(gl.ARRAY_BUFFER, b); if (d) gl.bufferData(gl.ARRAY_BUFFER, d, gl.STATIC_DRAW); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 2, gl.FLOAT, false, 0, 0); return b; };
  const tb = at('t', uv), pb = at('p'), lt = gl.getAttribLocation(pr, 't'), lp = gl.getAttribLocation(pr, 'p'), qb = gl.createBuffer(), qt = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, qt); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  const T = u => { const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + u); gl.bindTexture(gl.TEXTURE_2D, t); for (const [a, b] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, a, b); return t; };
  const tM = T(1), tC = T(0), tT = T(0), tB = T(0), tH = T(0); 
  // Verkleinert ohne Treppchen: Stufenbilder (geht mit krummen Größen erst ab WebGL 2)
  const stufen = t => { if (!gl2 || bild) return; gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.generateMipmap(gl.TEXTURE_2D); };
  const up = (t, u, src, pm) => { gl.activeTexture(gl.TEXTURE0 + u); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, pm); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src); stufen(); };
  const parts = [0, 1, 2, 3, 4, 5].map(() => ({ ib: gl.createBuffer(), n: 0, vs: [], pos: new Float32Array(N * 2) }));
  function cells() { // nur Netzfelder mit Bildinhalt rechnen
    const c = mk(GX, GY), x = c.getContext('2d', { willReadFrequently: true }), rd = t => { x.clearRect(0, 0, GX, GY); x.imageSmoothingQuality = 'high'; x.drawImage(t, X0 * S, Y0 * S, (X1 - X0) * S, (Y1 - Y0) * S, 0, 0, GX, GY); return x.getImageData(0, 0, GX, GY).data; }, A = rd(tex), B = rd(tail), C = rd(beinB), md = lastMask.data, mw = lastMask.width;
    parts.forEach((p, k) => {
      const on = new Uint8Array(GX * GY), idx = [], used = new Uint8Array(N);
      for (let j = 0; j < GY; j++) for (let i = 0; i < GX; i++) { const q = j * GX + i; let a = (k == 0 ? B : k > 3 ? C : A)[q * 4 + 3] > 0; if (a && k) { a = false; for (let s = 0; s < 9 && !a; s++) { const u = lerp(X0, X1, (i + (s % 3) / 2) / GX), v = lerp(Y0, Y1, (j + (s / 3 | 0) / 2) / GY), m = ((v * S / 2 | 0) * mw + (u * S / 2 | 0)) * 4; a = k == 1 ? md[m] > 60 : k == 2 ? md[m + 1] > 60 : k == 3 ? md[m + 2] > 60 : (k == 4 ? md[m + 3] > 134 : md[m + 3] < 122); } } on[q] = a; }
      for (let j = 0; j < GY; j++) for (let i = 0; i < GX; i++) { let a = 0; for (let y = -1; y < 2; y++) for (let z = -1; z < 2; z++) { const jj = j + y, ii = i + z; if (jj >= 0 && ii >= 0 && jj < GY && ii < GX && on[jj * GX + ii]) a = 1; } if (a) { const v = j * (GX + 1) + i, w = v + GX + 1; idx.push(v, v + 1, w, v + 1, w + 1, w); used[v] = used[v + 1] = used[w] = used[w + 1] = 1; } }
      p.vs = []; for (let i = 0; i < N; i++) if (used[i]) p.vs.push(i); p.n = idx.length; gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, p.ib); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(idx), gl.STATIC_DRAW);
    });
  }
  let lastMask;
  function rebuild() {
    bodyOnce(); tx.clearRect(0, 0, TW, TH); stack(tx); tt.clearRect(0, 0, TW, TH); put(tt, L.haar.t + '_h', hair(L.haar.t + '_h'));
    nurBeine(bb); nurHuelle(hb); lastMask = masks(); up(tB, 0, beinB, true); if (huelleAn) up(tH, 0, huelB, true); up(tC, 0, tex, true); up(tT, 0, tail, true); up(tM, 1, lastMask, false); cells(); faceKey = '';
  }
  let faceKey = ''; const fc = mk(FR[2], FR[3]), fx = fc.getContext('2d');
  function face() {
    const k = [E.auf.toFixed(1), E.mund, E.gx.toFixed(1), E.gy.toFixed(1), E.freude > .5, E.rot.toFixed(1), E.zwinker].join(); if (k == faceKey) return; faceKey = k;
    fx.setTransform(1, 0, 0, 1, 0, 0); fx.clearRect(0, 0, FR[2], FR[3]); fx.translate(-FR[0], -FR[1]); stack(fx);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tC); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); gl.texSubImage2D(gl.TEXTURE_2D, 0, FR[0], FR[1], gl.RGBA, gl.UNSIGNED_BYTE, fc); stufen();
  }

  /* ---------- Körperbau ---------- */
  const B0 = { groesse: 1, kopf: 1, hals: 1, schultern: 1, brust: 1, taille: 1, huefte: 1, armlang: 1, armdick: 1, hand: 1, beinlang: 1, beindick: 1, wade: 1, fuss: 1 };
  let B = { ...B0, ...start.koerper };
  const SP = M.sprung, LEG = M.bein, FY = M.FY, BO = M.boden, WK = M.wk;
  let wk; function shapeKeys() { wk = [[WK[0], 1], [WK[1], lerp(1, B.schultern, .5)], [WK[2], B.schultern], [WK[3], B.brust], [WK[4], B.taille], [WK[5], B.taille], [WK[6], B.huefte]]; }
  const out = [0, 0];
  const legY = y => y <= SP ? y : SP + (Math.min(y, FY) - SP) * B.beinlang + (y > FY ? (y - FY) * lerp(1, B.fuss, .7) : 0);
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

  /* ---------- Haltung ----------
     Becken und Rücken sind eine biegsame Kette, jedes Bein hat Hüfte, Knie und Knöchel, jeder Arm Schulter, Ellbogen und Hand.
     Füße und Hände bekommen Ziele, die Gelenke ergeben sich daraus. Winkel wie im Canvas: plus dreht im Uhrzeigersinn. */
  const P = { x: 0, y: 0, k: 1, lean: 0, kopf: 0, dreh: 0, nick: 0, a: [[0, 0, 0], [0, 0, 0]], atem: 0, q: 1, zopf: 0, straehne: 0, schwung: 1 };
  /* Alle Kanäle liegen flach hintereinander, damit jeder Wechsel weich überblendet werden kann */
  const K = ['px', 'py', 'psi', 'b1', 'b2', 'lang', 'seite', 'x0', 'y0', 'r0', 'k0', 'x1', 'y1', 'r1', 'k1', 'ob', 'a00', 'a01', 'a02', 'a10', 'a11', 'a12', 'l0', 'l1', 'sch', 'kopf'], Z = {}, R = {}, OFF = {};
  const null_ = o => { for (const k of K) o[k] = 0; o.ob = o.l0 = o.l1 = 1; return o; }; null_(Z); null_(R); null_(OFF); OFF.ob = OFF.l0 = OFF.l1 = 0;
  let BOT = 0, zoom = 0, zoomT = 0, RX = 1000, RY = 1700, BASE = 1;
  const HY = SR - 26, KNIE = lerp(HY, FY, .47);
  /* Tabelle: Mittellinie und Drehung je Höhe */
  const NT = 40, tabR = new Float32Array((NT + 1) * 3), NB = 64, tabB = [new Float32Array((NB + 1) * 5), new Float32Array((NB + 1) * 5)];
  let Yh = 0, Yk = 0, Ya = 0, Yb = 0, Ys = 0, gr = 0, schmal = 1; const bein = [{}, {}];
  function masse() { shapeKeys(); gr = legY(BO); Yh = legY(HY); Yk = legY(KNIE); Ya = legY(FY); Yb = gr + 40; Ys = legY(SR - 100); }
  function rumpfTab(R) {
    schmal = 1 - .13 * R.seite; const h = Yh / NT; let x = CX + R.px, y = Yh + R.py;
    for (let i = 0; i <= NT; i++) { const Y = Yh - i * h, a = R.psi + R.b1 * (1 - ss(540, 700, Y)) + R.b2 * (1 - ss(KN + 90, 545, Y)); if (i) { x += Math.sin(a) * h * (1 + R.lang); y -= Math.cos(a) * h * (1 + R.lang); } tabR[i * 3] = x; tabR[i * 3 + 1] = y; tabR[i * 3 + 2] = a; }
  }
  const TR = [0, 0, 0];
  function rumpfAn(Y) { const f = clamp((Yh - Y) / Yh, 0, 1) * NT, i = Math.min(NT - 1, f | 0), t = f - i, o = i * 3; for (let j = 0; j < 3; j++) TR[j] = lerp(tabR[o + j], tabR[o + 3 + j], t); if (Y > Yh) { TR[0] -= Math.sin(TR[2]) * (Y - Yh); TR[1] += Math.cos(TR[2]) * (Y - Yh); } }
  const rumpf = (p, Y) => { rumpfAn(Y); const c = Math.cos(TR[2]), s = Math.sin(TR[2]), x = p[0] - CX, y = p[1] - Y; p[0] = TR[0] + x * c - y * s; p[1] = TR[1] + x * s + y * c; };
  const schm = (x, y) => CX + (x - CX) * lerp(1, schmal, ss(KN + 20, KN + 110, y));
  function beinTab(l, w) { // w: Oberschenkel, Unterschenkel, Fuß als Drehung, dazu Längen
    const b = bein[l], t = tabB[l], h = (Yb - Ys) / NB, u = Math.sin(b.f0), v = Math.cos(b.f0), p = [schm(b.Xs, 999), Ys]; rumpf(p, Ys); let [x, y] = p, a0 = R.psi;
    for (let i = 0; i <= NB; i++) {
      const Y = Ys + i * h, h1 = ss(Yh - 72, Yh + 58, Y), h2 = ss(Yk - 62, Yk + 62, Y), h3 = ss(Ya - 26, Ya + 6, Y), a = lerp(lerp(lerp(R.psi, w[0], h1), w[1], h2), w[2], h3), st = Y > Ya ? 1 : lerp(lerp(1, w[3], h1), w[4], h2);
      if (i) { x += (u * Math.cos(a) - v * Math.sin(a)) * h * st; y += (u * Math.sin(a) + v * Math.cos(a)) * h * st; }
      const o = i * 5, zu = b.schub * h1; t[o] = x + zu * Math.cos(R.psi); t[o + 1] = y + zu * Math.sin(R.psi) - l * 24 * R.seite * h1; t[o + 2] = a; t[o + 3] = i ? (a - a0) / h : 0; t[o + 4] = st; a0 = a;
    }
  }
  const TB = [0, 0, 0, 0, 0];
  const beinAn = (l, Y) => { const t = tabB[l], f = clamp((Y - Ys) / (Yb - Ys), 0, 1) * NB, i = Math.min(NB - 1, f | 0), q = f - i, o = i * 5; for (let j = 0; j < 5; j++) TB[j] = lerp(t[o + j], t[o + 5 + j], q); };
  function beinLoes(l) {
    const b = bein[l], m = l ? 1 : -1; body(curve(LEG[l], HY), HY, l); const Xh = out[0]; body(curve(LEG[l], FY), FY, l); const Xa = out[0]; b.Xh = Xh; b.Xa = Xa; b.f0 = Math.atan2(Xa - Xh, Ya - Yh); b.Xs = Xh + (Xa - Xh) * (Ys - Yh) / (Ya - Yh); b.schub = (CX + m * 16 - schm(Xh, 999)) * .8 * R.seite;
    const p = [schm(Xh, 999), Yh]; rumpf(p, Yh); const Hx = p[0] + b.schub, Hy = p[1] - l * 24 * R.seite, L1 = (Yk - Yh) * R.ob, L2 = Ya - Yk, Tx = lerp(Xa, CX + m * 14, R.seite) + R['x' + l], Ty = gr - (gr - Ya) * (1 - .42 * R.seite) + R['y' + l] - l * 11 * R.seite, kn = clamp(R['k' + l], -1, 1), r3 = R['r' + l];
    let ex = 0, ey = 0;
    for (let n = 0; n < 4; n++) {
      const tx = Tx + ex, ty = Ty + ey, d = Math.max(30, Math.hypot(tx - Hx, ty - Hy)), fd = Math.atan2(tx - Hx, ty - Hy), A = d >= L1 + L2 ? 0 : Math.acos(clamp((L1 * L1 + d * d - L2 * L2) / (2 * L1 * d), -1, 1)), g = Math.sign(kn) * A, w = Math.abs(kn), q = L1 / (L1 + L2);
      const kx = lerp(lerp(Hx, tx, q), Hx + Math.sin(fd + g) * L1, w), ky = lerp(lerp(Hy, ty, q), Hy + Math.cos(fd + g) * L1, w);
      let f1 = Math.atan2(kx - Hx, ky - Hy), f2 = Math.atan2(tx - kx, ty - ky); if (f1 < -2) f1 += 2 * Math.PI; if (f2 < -2.4) f2 += 2 * Math.PI;
      beinTab(l, [b.f0 - f1, b.f0 - f2, r3, clamp(Math.hypot(kx - Hx, ky - Hy) / (Yk - Yh), .12, 1.12), clamp(Math.hypot(tx - kx, ty - ky) / L2, .12, 1.12)]);
      beinAn(l, Ya); ex += Tx - TB[0]; ey += Ty - TB[1];
    }
  }
  function beinPunkt(l, p) { // p liegt schon in der Körperform
    const b = bein[l]; let Y = p[1], d = p[0] - (Y < Ya ? b.Xh + (b.Xa - b.Xh) * (Y - Yh) / (Ya - Yh) : b.Xa);
    if (Y > Ya) { beinAn(l, Ya + 7); const c = Math.cos(R['r' + l]), s = Math.sin(R['r' + l]), q = R.seite, y = (Y - Ya) * (1 - .42 * q), x = d * (1 + .3 * q) + y * .62 * q; beinAn(l, Ya); p[0] = TB[0] + x * c - y * s; p[1] = TB[1] + x * s + y * c; return; }
    if (Y < Ys) { p[0] = schm(p[0], Y); rumpf(p, Y); return; }
    d *= lerp(schmal, 1, ss(Ys, Yk, Y));
    beinAn(l, Y); const k = TB[3] / TB[4], g = Math.abs(k) > 1e-5 ? .82 / Math.abs(k) : 1e9; if (k * d < 0) { const e = Math.abs(d), s = Math.sign(d); if (e > g * .6) d = s * (g * .6 + g * .4 * Math.tanh((e - g * .6) / (g * .4))); }
    p[0] = TB[0] + d * Math.cos(TB[2]); p[1] = TB[1] + d * Math.sin(TB[2]);
  }
  /* Arm auf ein Ziel richten (Figur-Einheiten). e: Seite des Ellbogens, f: Verkürzung des Unterarms. Schreibt nach Z */
  const RU = ARM.map(a => Math.atan2(a.u[0], a.u[1])), RF = ARM.map(a => Math.atan2(a.f[0], a.f[1])), winkel = (v, m) => { while (v > m + Math.PI) v -= 2 * Math.PI; while (v < m - Math.PI) v += 2 * Math.PI; return v; };
  function arm(s, f1, f2, h = 0) { const m = s ? -1 : 1; f1 = winkel(f1, s ? .5 : -.5); const w1 = RU[s] - f1, w2 = winkel(RF[s] - f2 - w1, 0); Z['a' + s + 0] = m * w1; Z['a' + s + 1] = m * w2; Z['a' + s + 2] = m * h; }
  function greif(s, x, y, e, f = 1, h = 0) {
    const a = ARM[s]; rumpfTab(Z); body(a.s[0], a.s[1], -1); const sx = schm(out[0], out[1]), sy = out[1]; rumpfAn(sy); const c = Math.cos(TR[2]), q = Math.sin(TR[2]), dx = x - TR[0], dy = y - TR[1], X = CX + dx * c + dy * q - sx, Y = dy * c - dx * q;
    const L1 = a.u[2] * B.armlang, L2 = (a.f[2] * B.armlang + 34) * f, d = clamp(Math.hypot(X, Y), Math.abs(L1 - L2) + 4, L1 + L2 - 1), fd = Math.atan2(X, Y), A = Math.acos(clamp((L1 * L1 + d * d - L2 * L2) / (2 * L1 * d), -1, 1)), f1 = fd + e * A;
    arm(s, f1, Math.atan2(Math.sin(fd) * d - Math.sin(f1) * L1, Math.cos(fd) * d - Math.cos(f1) * L1), h); Z['l' + s] = f;
  }
  const dingT = {}, dingB = {}; let DI = []; // Dinge in diesem Bild: {n, x, y, r, w, e: Ebene, b: am Oberkörper}
  function solve() {
    masse(); const ground = gr, k = BASE * P.k * B.groesse * lerp(1, 2.55, zoom), ox = RX / 2 + P.x, oy = lerp(RY - BOT - 40 * BASE, RY * .54 + (ground - KN + 67) * k, zoom) + P.y;
    rumpfTab(R); beinLoes(0); beinLoes(1);
    const fin = (p, o, i) => { rot(p, CX, ground, P.lean); o[i * 2] = ox + (p[0] - CX) * k * P.q; o[i * 2 + 1] = oy + (p[1] - ground) * k; };
    const atm = (p, y) => { p[1] -= P.atem * 3.2 * (1 - ss(330, 620, y)); };
    const head = (p, x, y) => { const w = 1 - ss(KN - 8, KN + 44, y); if (w <= 0) return; const f = Math.exp(-((x - CX) ** 2 + (y - KN + 70 * HS) ** 2) / (7800 * HS * HS)) * HS; p[0] += P.dreh * 13 * f; p[1] += P.nick * 9 * f; rot(p, CX, M.hals - (B.hals - 1) * 20, P.kopf * w); };
    const p = [0, 0], q = [0, 0];
    parts.forEach((pt, n) => {
      if (!pt.n) return; const o = pt.pos;
      if (n == 2 || n == 3) {
        const s = n - 2, a = ARM[s], g = P.a[s], sg = s ? -1 : 1, heb = ss(.7, 2.5, g[0]) + R.sch; body(a.s[0], a.s[1], -1); const sx = schm(out[0], out[1]) + sg * heb * 12, sy = out[1] - heb * 26, len = B.armlang, lu = len * lerp(1, .97, heb), lf = len * R['l' + s], th = B.armdick; let ex = sx + a.u[0] * a.u[2] * lu, ey = sy + a.u[1] * a.u[2] * lu, wx = ex + a.f[0] * a.f[2] * lf, wy = ey + a.f[1] * a.f[2] * lf;
        const eck = (x, y, o, i) => {
          const dx = x - a.s[0], dy = y - a.s[1], along = dx * a.u[0] + dy * a.u[1], we = ss(-42, 42, (x - a.e[0]) * a.m[0] + (y - a.e[1]) * a.m[1]), wh = ss(-14, 16, (x - a.w[0]) * a.f[0] + (y - a.w[1]) * a.f[1]), out_ = (a.s[0] - x) * sg, ws = ss(-34, 62, along + out_ * .55);
          body(x, y, -1); const bX = schm(out[0], out[1]) + sg * heb * 5, bY = out[1] - heb * 12 * ss(-60, 20, out_); // Rumpf-Form
          let l1 = along, c1 = dx * -a.u[1] + dy * a.u[0]; const fx_ = x - a.e[0], fy_ = y - a.e[1]; let l2 = fx_ * a.f[0] + fy_ * a.f[1], c2 = fx_ * -a.f[1] + fy_ * a.f[0];
          const ux = sx + a.u[0] * l1 * lu - a.u[1] * c1 * th, uy = sy + a.u[1] * l1 * lu + a.u[0] * c1 * th, hx = x - a.w[0], hy = y - a.w[1];
          let gx = ex + a.f[0] * l2 * lf - a.f[1] * c2 * th, gy = ey + a.f[1] * l2 * lf + a.f[0] * c2 * th; gx = lerp(gx, wx + hx * B.hand, wh); gy = lerp(gy, wy + hy * B.hand, wh);
          p[0] = lerp(ux, gx, we); p[1] = lerp(uy, gy, we); rot(p, wx, wy, g[2] * sg * wh); rot(p, ex, ey, g[1] * sg * we); rot(p, sx, sy, g[0] * sg * ws);
          p[0] = lerp(bX, p[0], ws); p[1] = lerp(bY, p[1], ws); const Y = lerp(y, a.s[1], ws); atm(p, Y); if (y < KN + 44) { const w0 = 1 - ws; if (w0 > 0) head(p, x, y); } rumpf(p, Y); fin(p, o, i);
        };
        for (const i of pt.vs) eck(rest[i * 2], rest[i * 2 + 1], o, i); eck(a.w[0] + a.f[0] * 62, a.w[1] + a.f[1] * 62, api.haende[s], 0); eck(a.w[0], a.w[1], api.gelenke[s], 0);
      } else for (const i of pt.vs) {
        const x = rest[i * 2], y = rest[i * 2 + 1]; let lg = n > 3 ? n - 4 : -1;
        if (n == 0) { // Zopf hängt am Kopf und schwingt nach
          const kp = KN - 7, [zx, zy] = L.haar.t == 'pony' ? [410, 150] : [CX, KN - 130], schwer = L.haar.t == 'pony' ? 1 : .35; body(x, Math.min(y, kp), -1); p[0] = out[0]; p[1] = y < kp ? out[1] : kp - (B.hals - 1) * 40 + (y - kp) * B.kopf; if (y >= kp) p[0] = CX + (x - CX) * B.kopf; body(zx, zy, -1); const d = Math.hypot(x - zx, y - zy); rot(p, out[0], out[1], P.zopf * schwer * ss(20, 460, d)); p[0] += Math.sin(P.zopfw - d * .013) * 5 * ss(80, 420, d); p[1] -= P.atem * 3; rot(p, CX, M.hals, P.kopf * (schwer == 1 ? 1 : 1 - .7 * ss(KN, KN + 160, y))); rumpf(p, Math.min(p[1], KN + 60)); fin(p, o, i); continue;
        }
        body(x, y, lg); p[0] = out[0]; p[1] = out[1];
        if (lg >= 0) beinPunkt(lg, p);
        else {
          const br = P.atem * ss(330, 430, y) * (1 - ss(470, 580, y)); p[0] = schm(p[0], y); p[0] += (p[0] - CX) * br * .012; atm(p, y); head(p, x, y);
          if (huelleAn && y > SR - 92) { // Rock, Kleid und Mantel gehen mit beiden Beinen mit
            const w = ss(-90, 90, x - CX), X = p[0], Y = p[1], fl = Math.sin(P.zopfw * .9 + x * .03) * 2.2 * P.schwung * ss(SP + 40, SP + 300, y); p[0] = X; beinPunkt(0, p); q[0] = X; q[1] = Y; beinPunkt(1, q); p[0] = lerp(p[0], q[0], w) + fl; p[1] = lerp(p[1], q[1], w);
          } else rumpf(p, p[1]);
        }
        fin(p, o, i);
      }
    });
    const ort = (f, Y) => { const p = [CX, Y], o = [0, 0]; if (f) f(p); else rumpf(p, Y); fin(p, o, 0); return o; }, ky = KN - 77 * HS;
    api.kopfOrt = ort(p => { body(CX, ky, -1); p[0] = out[0]; p[1] = out[1]; head(p, CX, ky); rumpf(p, p[1]); });
    const bo = (l, Y) => ort(p => { beinAn(l, Y); p[0] = TB[0]; p[1] = TB[1]; });
    api.orte = { bauch: ort(0, 640), brust: ort(0, 480), zopf: ort(p => { p[0] = CX - 130; p[1] = 420; rumpf(p, 420); }), fuss: [bo(0, Ya + 40), bo(1, Ya + 40)], bein: [bo(0, Yk), bo(1, Yk), bo(0, (Yk + Ya) / 2), bo(1, (Yk + Ya) / 2), bo(0, (Yh + Yk) / 2)] };
    for (const d of DI) { const t = dingT[d.n]; if (!t) continue; const w = d.w / 2, h = w * t.q, c = Math.cos(d.r || 0), s = Math.sin(d.r || 0), o = d.o || (d.o = new Float32Array(8)), e = [0, 0]; [[-w, -h], [w, -h], [-w, h], [w, h]].forEach(([x, y], i) => { if (d.sp) x = -x; e[0] = d.x + x * c - y * s; e[1] = d.y + x * s + y * c; if (d.b) rumpf(e, e[1]); fin(e, o, i); }); }
    api.unten = oy; api.mass = k;
  }
  function draw() {
    face(); solve(); gl.viewport(0, 0, cv.width, cv.height); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.uniform2f(uR, RX, RY); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, tM); gl.activeTexture(gl.TEXTURE0);
    const teil = (n, tx = n > 3 ? tB : n ? tC : tT) => { const p = parts[n]; if (!p.n) return; gl.bindTexture(gl.TEXTURE_2D, tx); gl.uniform1f(uK, n); gl.uniform1f(uH, n == 5 ? 1 - .2 * R.seite : n == 3 ? 1 - .06 * R.seite : 1); gl.bindBuffer(gl.ARRAY_BUFFER, pb); gl.bufferData(gl.ARRAY_BUFFER, p.pos, gl.DYNAMIC_DRAW); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, p.ib); gl.drawElements(gl.TRIANGLES, p.n, gl.UNSIGNED_SHORT, 0); };
    const dinge = e => { for (const d of DI) { if (d.e !== e || !dingT[d.n]) continue; gl.bindTexture(gl.TEXTURE_2D, dingT[d.n].t); gl.uniform1f(uK, 0); gl.uniform1f(uH, 1); gl.bindBuffer(gl.ARRAY_BUFFER, qt); gl.vertexAttribPointer(lt, 2, gl.FLOAT, false, 0, 0); gl.bindBuffer(gl.ARRAY_BUFFER, qb); gl.bufferData(gl.ARRAY_BUFFER, d.o, gl.DYNAMIC_DRAW); gl.vertexAttribPointer(lp, 2, gl.FLOAT, false, 0, 0); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); gl.bindBuffer(gl.ARRAY_BUFFER, tb); gl.vertexAttribPointer(lt, 2, gl.FLOAT, false, 0, 0); gl.bindBuffer(gl.ARRAY_BUFFER, pb); gl.vertexAttribPointer(lp, 2, gl.FLOAT, false, 0, 0); } };
    const quer = R.seite > .4; dinge(0); teil(0); teil(5); if (quer) { teil(1); teil(4); if (huelleAn) teil(1, tH); } else { teil(4); teil(1); } dinge(1); if (quer) { teil(3); dinge(2); teil(2); } else { teil(2); dinge(2); teil(3); } dinge(3);
  }

  /* ---------- Leben ---------- */
  const T0 = { act: '', t: 0 }; let now = 0, blink = 2, look = [0, 0], lookT = [0, 0], zv = 0, talk = 0, joy = 0, blush = 0, wink = 0, calm = false, halt = '', haltO = {}, haltT = 0, mim = null, geh = null, gehV = 675, gehP = 0, seit = 1, seitT = 1, dehnP = -1, modus = '', modT = 9, modD = .5;
  const DUR = { winken: 2.9, jubeln: 2.6, tanzen: 5.8, laufen: 4.6, kichern: 1.5, streicheln: 1.6, hopp: .95, high5: 1.5 };
  const ez = (t, d, a = .3, b = .35) => Math.min(ss(0, a, t), 1 - ss(d - b, d, t)), sin = Math.sin, cos = Math.cos, PI = Math.PI;
  /* Arme aus der Grundhaltung heraus mischen: k = 0 bleibt, k = 1 ganz im Ziel */
  const misch = (k, f) => { const alt = [0, 1].map(s => [0, 1, 2].map(j => Z['a' + s + j])); f(); for (const s of [0, 1]) for (const j of [0, 1, 2]) Z['a' + s + j] = lerp(alt[s][j], Z['a' + s + j], k); };
  /* Ein Schritt: Ferse auf, Fuß steht fest am Boden, Abdrücken, Durchschwingen. S = Schrittlänge */
  function schritt(l, ph, S, hoch) {
    const p = ((ph % 1) + 1) % 1; let x, y, r;
    if (p < .6) { const u = p / .6, ab = ss(.6, 1, u); x = S * (.5 - u) + ab * 16; y = -62 * ab; r = .62 * ab - .3 * (1 - ss(0, .2, u)); }
    else { const w = (p - .6) / .4, e = w * w * (3 - 2 * w); x = lerp(-S / 2 + 16, S / 2, e); y = -62 * (1 - e) - sin(w * PI) * hoch; r = lerp(.62, -.3, ss(.1, .9, w)); }
    Z['x' + l] = x; Z['y' + l] = y; Z['r' + l] = r;
  }
  /* Sitzen, Blick nach rechts. hoch: Sitzhöhe, vor: Füße nach vorn, a: Oberkörper. Kurze Beine baumeln, statt vom Sitz zu rutschen */
  function sitz(hoch, vor, a) { const frei = Math.max(0, hoch + 18 - gr + Yk); vor *= clamp((Ya - Yh) / 618, .7, 1.1); Z.seite = 1; Z.k0 = Z.k1 = 1; Z.ob = .9; Z.py = gr - Yh - hoch - 58; Z.x0 = vor; Z.x1 = vor + 46; Z.y0 = Z.y1 = -frei; Z.r0 = Z.r1 = Math.min(.25, frei * .004); Z.psi = a; }
  const huefte = () => [CX + Z.px, Yh + Z.py]; // Ziele relativ zur Hüfte
  function step(dt) {
    now += dt; modT += dt; haltT += dt; zoom = lerp(zoom, zoomT, 1 - Math.exp(-dt * 6)); if (T0.act) { T0.t += dt; if (T0.t > DUR[T0.act]) { T0.act = ''; } }
    const a = T0.act, t = T0.t, i = calm ? 0 : 1, sw = sin(now * 1.15); masse(); null_(Z); DI = []; dehnP = -1; let stand = false, dauer = .5, mo = a || (geh !== null ? 'gehen' : halt);
    P.x = P.y = 0; P.k = 1; P.lean = 0; P.schwung = i * .6; P.atem = i * (.5 + .5 * sin(now * 1.9));
    let fr = 0, m = 'laecheln', ny = 0, zu = false;
    // Stehen: das Gewicht wandert langsam von einem Bein aufs andere, die Füße bleiben, wo sie sind
    const ge = i * sin(now * .42 + .5 * sin(now * .23)); Z.px = ge * 13; Z.py = 3 + Math.abs(ge) * 3; Z.psi = -ge * .022; Z.b1 = ge * .03 + i * sw * .006; Z.b2 = ge * .012; Z.kopf = i * sin(now * .8) * .02 + look[0] * .055 * Math.sign(seit);
    Z.a00 = i * (.02 + sw * .014) + ge * .02; Z.a01 = .03 * sw * i - .05; Z.a02 = .05 * sw * i; Z.a10 = i * (.02 - sw * .014) - ge * .02; Z.a11 = -.03 * sw * i - .05; Z.a12 = -.05 * sw * i;
    const SY = ARM[0].s[1], MX = CX; // Schulterhöhe, Mitte
    if (a == 'winken') { const k = ez(t, DUR.winken), w = sin(t * 9.5); misch(k, () => { arm(1, 1.9 + w * .05, PI - .25 + w * .34, 0); Z.a12 = .1 + sin(t * 9.5 - .9) * .24; }); Z.kopf += k * .08; Z.b1 += -k * .035; Z.b2 -= k * .02; Z.px -= k * 8; m = t < 1.7 ? 'froh' : m; }
    if (a == 'high5') { const k = ez(t, DUR.high5, .22, .3), h = ss(.18, .34, t) * (1 - ss(.34, .62, t)); misch(k, () => arm(1, 2.05, PI - .2, 0)); Z.py += -h * 26 * k; Z.y0 = Z.y1 = -h * 10; Z.b1 -= .05 * k; fr = t > .3 && t < 1.2 ? 1 : 0; m = 'froh'; }
    if (a == 'jubeln') { // in die Knie, abspringen, weich landen, zweimal
      const k = ez(t, DUR.jubeln, .2, .35), z = (t % 1.15) / 1.15, flug = clamp((z - .24) / .42), auf = t < 2.3 ? 4 * flug * (1 - flug) : 0, tief = t < 2.3 ? ss(0, .2, z) * (1 - ss(.2, .3, z)) + ss(.62, .72, z) * (1 - ss(.74, .98, z)) : 0; P.y = -auf * 95 * BASE; Z.py += tief * 62 * k; Z.k0 = -.75; Z.k1 = .75; Z.y0 = Z.y1 = -auf * 34; Z.r0 = auf * .22; Z.r1 = -auf * .22;
      misch(k, () => { const h = .3 + auf * .5 - tief * .5, w = sin(t * 12) * .06; arm(0, -PI + .5 - h * .2 + w, -PI + .15 + tief * .4 + w); arm(1, PI - .5 + h * .2 + w, PI - .15 - tief * .4 + w); }); Z.b1 += .03 * sin(t * 5.4) * k; fr = 1; m = 'froh'; P.schwung = 3; }
    if (a == 'tanzen') { const k = ez(t, DUR.tanzen, .4, .5), b = t * 5.8, s = sin(b), d = Math.abs(cos(b)), teil = t < 2.9 ? 0 : 1; Z.px += s * 34 * k; Z.py += (10 + 26 * d) * k; Z.psi -= s * .07 * k; Z.b1 += s * .1 * k; Z.b2 += s * .05 * k; Z.kopf += -s * .09 * k; Z.k0 = -.7; Z.k1 = .7; Z.x0 = -26 * k; Z.x1 = 26 * k; const h = Math.max(0, s) * k, g = Math.max(0, -s) * k; Z.y0 = -h * 40; Z.r0 = h * .4; Z.y1 = -g * 40; Z.r1 = -g * .4;
      misch(k, () => { if (!teil) { arm(0, -.75 + s * .3, .75 + s * .55); arm(1, .75 + s * .3, -.75 + s * .55); } else { arm(0, -2.0 - s * .28, -PI + .35 + s * .3); arm(1, 2.0 - s * .28, PI - .35 + s * .3); } }); fr = sin(t * 1.3) > .4 ? 1 : 0; m = 'froh'; P.schwung = 3; }
    if (a == 'laufen') { // auf uns zu
      const d = DUR.laufen - .5, k = clamp(t / d), b = t * 7.2, f = 1 - ss(d - .3, d + .4, t); P.k = lerp(.42, 1, k * k * .55 + k * .45); P.y = -(1 - P.k) * RY * .36; P.x = sin((1 - k) * 2.5) * RX * .3 * (1 - k * .3); const s = sin(b), c = cos(b); Z.py += (12 + Math.abs(c) * 10) * f; Z.px += -s * 16 * f; Z.psi += s * .035 * f; Z.b1 -= s * .05 * f; Z.y0 = -Math.max(0, s) * 105 * f; Z.y1 = -Math.max(0, -s) * 105 * f; Z.x0 = Math.max(0, s) * 14 * f; Z.x1 = -Math.max(0, -s) * 14 * f; Z.k0 = -.18 * f; Z.k1 = .18 * f; misch(f, () => { arm(0, -.12 + s * .07, .05 + Math.max(0, -s) * .3); arm(1, .12 + s * .07, -.05 - Math.max(0, s) * .3); }); Z.l0 = 1 - Math.max(0, -s) * .22 * f; Z.l1 = 1 - Math.max(0, s) * .22 * f; P.schwung = 2.5; zv += cos(b) * .02 * f; }
    if (a == 'kichern') { const k = ez(t, DUR.kichern, .15, .3), z = sin(t * 17); Z.py += (12 + Math.abs(z) * 7) * k; Z.sch = (.35 + z * .25) * k; Z.b1 += .05 * k + z * .01 * k; Z.b2 += .05 * k; Z.kopf += -.12 * k; misch(k, () => { greif(0, MX + 26, 600, -1, .8); greif(1, MX - 26, 640, 1, .8); }); Z.l0 = Z.l1 = lerp(1, .8, k); Z.k0 = -.4; Z.k1 = .4; fr = 1; m = 'froh'; blush = 1; }
    if (a == 'streicheln') { const k = ez(t, DUR.streicheln, .2, .4); Z.kopf += sin(t * 3.4) * .07 * k; Z.sch = .25 * k; Z.b2 += sin(t * 3.4) * .02 * k; ny = .5 * k; fr = 1; m = 'zu'; blush = 1; }
    if (a == 'hopp') { const z = t / DUR.hopp, fl = clamp((z - .28) / .4), auf = 4 * fl * (1 - fl), tief = ss(0, .22, z) * (1 - ss(.22, .34, z)) + ss(.64, .74, z) * (1 - ss(.76, 1, z)); P.y = -auf * 62 * BASE; Z.py += tief * 50; Z.y0 = Z.y1 = -auf * 24; Z.k0 = -.6; Z.k1 = .6; Z.a00 += auf * .45 - tief * .1; Z.a10 += auf * .45 - tief * .1; Z.a01 += tief * .3; Z.a11 += tief * .3; m = auf > .1 ? 'o' : 'froh'; }
    if (geh !== null && !a) { // Gehen: Schrittlänge und Takt kommen aus dem echten Tempo, darum rutscht nichts
      const q = Math.abs(geh), S = clamp(gehV * .62, 130, 430); gehP += dt * gehV * .6 / S; const c = cos(2 * PI * gehP), s = sin(2 * PI * gehP); schritt(0, gehP, S * q, 46 + (1 - q) * 30); schritt(1, gehP + .5, S * q, 46 + (1 - q) * 30); if (q < .9) { Z.r0 *= q; Z.r1 *= q; }
      Z.seite = ss(.15, .75, q); Z.k0 = Z.k1 = Z.seite; if (Z.seite < .5) { Z.k0 -= .15; Z.k1 += .15; } Z.py = 26 - 11 * cos(4 * PI * (gehP - .3)); Z.px = (1 - q) * -s * 16; Z.psi = .02 * q + (1 - q) * s * .03; Z.b1 = .035 * q - (1 - q) * s * .04; Z.b2 = .02 * q; Z.kopf = -.04 * q;
      const v = c * .4 * lerp(.4, 1, q), h = u => .16 + Math.max(0, u) * .34; arm(0, lerp(-.12, .02, q) - v, lerp(-.02, .1, q) - v + h(-c) * q); arm(1, lerp(.12, .06, q) + v, lerp(.02, .14, q) + v + h(c) * q); P.schwung = 2.2; dauer = .26; }
    // Haltungen bleiben, bis eine andere kommt (Sachen im Zuhause benutzen)
    if (halt && !a && geh === null) { const w = sin(now * 2.2), v = sin(now * 9), h = haltO.hoch || 0, o = haltO, T = haltT; dauer = .7;
      const platz = o.platz || 'boden', setz = () => { if (platz == 'stuhl') sitz(h || 400, 300, -.02 + w * .004); else if (platz == 'sack') { sitz(h || 150, 372, -.3); Z.b1 = .14; Z.b2 = .12; Z.kopf = .1; } else { sitz(h || 6, 366, -.16); Z.b1 = .16; Z.b2 = .1; } if (platz != 'stuhl') { Z.r0 = -.08; Z.r1 = -.05; } };
      if (halt == 'sitzen') { setz(); const [hx, hy] = huefte(), sp = platz == 'stuhl'; Z.x1 += sp ? 0 : 30; if (sp) { const b = ss(.2, .8, sin(now * .5)); Z.x1 += 70 * b; Z.r1 = -.35 * b + b * .12 * sin(now * 4); } Z.kopf += sin(now * .7) * .03; if (sp) { greif(0, hx + 165, hy - 78, -1, .95); greif(1, hx + 215, hy - 74, -1, .95); } else { greif(0, hx + 60, hy - 70, -1, .8); greif(1, hx + 120, hy - 95, 1, .8); } }
      if (halt == 'schlafen') { zu = true; Z.px = Z.psi = Z.b1 = Z.b2 = 0; Z.kopf = .12 + sin(now * .9) * .012; Z.y0 = Z.y1 = -(haltO.kurz || 430); Z.x0 = 50; Z.x1 = -75 - Math.max(0, (haltO.kurz || 0) - 430) * .45; Z.k0 = Z.k1 = 0; Z.sch = .12; arm(0, -.05, .2); greif(1, MX + 82, KN + 66, 1, .62, .3); m = 'zu'; P.atem = .5 + .5 * sin(now * 1.1); }
      if (halt == 'lesen') { setz(); const [hx, hy] = huefte(), x = hx + (platz == 'sack' ? 128 : 172), y = hy - (platz == 'sack' ? 205 : platz == 'stuhl' ? 190 : 215), um = ss(5.4, 5.7, T % 6) * (1 - ss(5.7, 6, T % 6)); DI.push({ n: 'buch', x, y, r: .1, w: 230, e: 2 }); greif(1, x + 62, y + 26, -1, .9); greif(0, x - 70 + um * 110, y + 34 - um * 40, -1, .85); Z.kopf += .13; ny = .75; Z.b2 += .05; }
      if (halt == 'halten') { const tr = o.ding == 'katze', x = MX + (tr ? 6 : 4), y = 545 + sin(now * 1.5) * 3, st = tr ? sin(now * 1.7) : 0; Z.psi += sin(now * .9) * .015; Z.b1 += sin(now * .9) * .025; Z.px += sin(now * .9) * 9; DI.push({ n: o.ding, x, y: y + (tr ? -34 : -10), w: tr ? 300 : 165, r: sin(now * .9) * .03, e: tr ? 1 : 2, b: 1 }); if (tr) { greif(0, x + 74, y + 62, -1, .88); greif(1, x + 66 - st * 34, y - 62 + Math.abs(st) * 8, 1, .7); } else { greif(0, x + 34, y + 42, -1, .84); greif(1, x - 26, y + 2, 1, .82); } Z.kopf += tr ? -.07 : .1; ny = .5; fr = sin(now * .6) > .1 ? 1 : 0; }
      if (halt == 'gitarre') { setz(); const [hx, hy] = huefte(), x = hx + 78, y = hy - 128, r = -.3, an = sin(now * 7.4), nk = 286 + 34 * Math.round(1.2 * sin(now * .9)); DI.push({ n: 'gitarre', x: x + cos(r) * 178, y: y + sin(r) * 178, w: 640, r, e: 2 }); greif(1, x + cos(r) * nk, y + sin(r) * nk + 10, -1, .95); greif(0, x + 34 + an * 7, y - 6 + an * 34, -1, .92, an * .16); Z.kopf += .05 + sin(now * 3.7) * .045; Z.b1 += sin(now * 1.85) * .02; ny = .2; m = sin(now * .7) > .2 ? 'froh' : m; fr = sin(now * .45) > .75 ? 1 : 0; Z.r1 = -.16 * Math.max(0, sin(now * 7.4)); }
      if (halt == 'zocken') { setz(); const [hx, hy] = huefte(), eif = Math.max(0, sin(now * .8)), x = hx + 178, y = hy - (platz == 'stuhl' ? 150 : 205) + v * 1.5; Z.b1 += .08 * eif + sin(now * 1.4) * .03; DI.push({ n: 'pad', x, y, w: 190, r: sin(now * 1.4) * .12, e: 2 }); greif(1, x + 74, y + 16 + v * 2, -1, .85); greif(0, x - 70, y + 20 - v * 2, -1, .85); Z.kopf += .05 + sin(now * 1.4) * .06; ny = .3; m = eif > .8 ? 'o' : m; }
      if (halt == 'bauen') { setz(); const [hx] = huefte(), z = T % 2.4, st = Math.floor(T / 2.4) % 6, bx = hx + 420, h1 = 62, u = ss(.2, 1.1, z) * (1 - ss(1.5, 2.3, z)), da = z < 1.3, tY = gr - 34 - st * h1, sx = hx + 300, sy = gr - 60; Z.b1 += .12 + .1 * u; Z.psi += .1; const x = lerp(sx, bx, u), y = lerp(sy, tY - 12, u) - sin(u * PI) * 70; for (let j = 0; j < st; j++) DI.push({ n: ['steinr', 'steing', 'steinb'][j % 3], x: bx + (j % 2 ? 9 : -7), y: gr - 34 - j * h1, w: 118, e: 0 }); if (da) DI.push({ n: ['steinr', 'steing', 'steinb'][st % 3], x: lerp(x, bx + (st % 2 ? 9 : -7), ss(.95, 1.25, z)), y: lerp(y + 26, tY, ss(.95, 1.25, z)), w: 118, e: 1 }); else DI.push({ n: ['steinr', 'steing', 'steinb'][st % 3], x: bx + (st % 2 ? 9 : -7), y: tY, w: 118, e: 0 }); greif(1, x, y - 26, -1); greif(0, hx + 200, hy_() - 40, -1, .9); Z.kopf += .12; ny = .7; m = st == 5 && z > 1.3 ? 'froh' : m; }
      if (halt == 'fidget') { const x = MX + 4, y = 612; DI.push({ n: 'fidget', x, y: y + 2, w: 74, r: Math.round(now * 1.2) * PI / 2 + ss(.6, 1, (now * 1.2 + .5) % 1) * PI / 2 - PI / 2, e: 1 }); greif(0, x - 34 + v * 2, y + 20, -1, .78, .25); greif(1, x + 34 + v * 2, y + 20 - v * 3, 1, .78, .25); Z.kopf += .05; ny = .6; }
      if (halt == 'dehnen') dehnen(T);
      if (halt == 'giessen') { Z.seite = .55; Z.k0 = Z.k1 = .5; Z.x0 = -34; Z.x1 = 52; const g = ss(.6, 1.5, T % 5) * (1 - ss(3.9, 4.6, T % 5)); Z.psi = .06 + g * .05; Z.b1 = .1 + g * .06; const x = MX + 285, y = 690 - g * 26; DI.push({ n: 'kanne', x: x + 62, y: y + 52, w: 250, r: .1 + g * .55, e: 2 }); greif(1, x - 6, y, -1, .97); arm(0, -.2, .12); if (g > .8) for (let j = 0; j < 7; j++) { const u = (now * 1.5 + j / 7) % 1; DI.push({ n: 'tropfen', x: x + 196 + u * 26 + (j % 3) * 5, y: y + 150 + u * u * 330, w: 17, e: 3 }); } Z.kopf += .08; ny = .55; }
      if (halt == 'tippen') { setz(); const [hx, hy] = huefte(), x = o.tx || hx + 300, y = o.ty || hy - 190, z = sin(now * 13), y2 = sin(now * 10.3 + 1), denk = ss(.86, .95, sin(now * .55)); Z.psi = .07 - denk * .08; Z.b1 = .1; Z.b2 = .04; greif(1, x + 26 + y2 * 7, y - 8 - Math.max(0, z) * 9, -1, .95, -.1); if (denk > .3) greif(0, hx + 78, KN + 88 + Z.py, -1, .8, 0); else greif(0, x - 20 + z * 7, y - 2 - Math.max(0, y2) * 9, -1, .95, -.1); Z.kopf += .03 + denk * .05; ny = .28 - denk * .3; dauer = .55; }
      if (halt == 'ball') { // Hochhalten: der Fuß trifft den Ball genau dann, wenn er unten ist
        const TT = 1.06, z = (T % TT) / TT, treff = Math.pow(Math.max(0, cos(z * 2 * PI)), 2.2), bx = MX + 150, by = gr - 262 - 4 * z * (1 - z) * 420; Z.seite = .8; Z.k0 = Z.k1 = .9; Z.x1 = -26; Z.x0 = lerp(20, 132, treff); Z.y0 = lerp(-26, -150, treff); Z.r0 = lerp(.1, -.32, treff); Z.py = 16; Z.px = -20; Z.psi = -.05; Z.b1 = .04; Z.b2 = .06; arm(0, -.75 - treff * .25, -.4 - treff * .2); arm(1, .8 + treff * .25, 1.05 + treff * .2); DI.push({ n: 'ball', x: bx + sin(T * .9) * 10, y: by, w: 112, r: T * 2.6, e: 3 }); ny = .35 - z * (1 - z) * 3.2; m = treff > .5 ? 'froh' : m; dauer = .4; }
      if (halt == 'skaten') { const b = 74, sch = o.schub || 0, w2 = sin(now * 1.7); DI.push({ n: 'skate', x: MX + 8, y: gr - 37, w: 590, e: 0 }); Z.seite = .85; Z.py = 112 - b + sch * 24 + 5 * sin(now * 5); Z.k0 = Z.k1 = .9; Z.y1 = -b; Z.x1 = 150; Z.y0 = -b * (1 - sch); Z.x0 = -130 - sch * 90; Z.r0 = sch * .4; Z.psi = .06 + sch * .1; Z.b1 = .06 + w2 * .03; Z.b2 = -.02; arm(0, -.95 + w2 * .15, -1.2 + w2 * .2); arm(1, 1.05 + w2 * .15, 1.4 + w2 * .2); m = 'froh'; P.schwung = 3; }
    }
    function hy_() { return Yh + Z.py; }
    if (talk > 0) { talk -= dt; const s = sin(now * 19) + sin(now * 11.3); if (m != 'froh') m = s > .9 ? 'a' : s > .1 ? 'e' : s > -.7 ? 'm' : 'o'; ny += sin(now * 3.1) * .18; if (!a && !halt && geh === null) { const g = ss(0, .4, talk) * .9; mo = 'reden'; misch(g, () => { greif(1, MX + 128 + sin(now * 2.3) * 22, 545 + sin(now * 3.7) * 34, 1, .82, sin(now * 3.1) * .2); }); Z.l1 = lerp(1, .82, g); } }
    if (mim) { if (mim.froh) { m = 'froh'; fr = mim.froh > .75 ? 1 : fr; } if (mim.staunen) m = 'o'; if (mim.neigung) Z.kopf += mim.neigung; }
    // Wechsel: der Abstand zur neuen Bewegung klingt weich aus, die Bewegung selbst bleibt genau
    if (dehnP >= 0) { mo += dehnP; dauer = 1.1; } if (mo !== modus) { for (const k of K) OFF[k] = R[k] - Z[k]; modus = mo; modT = 0; modD = a ? .25 : dauer; }
    const re = 1 - ss(0, modD, modT); for (const k of K) R[k] = Z[k] + OFF[k] * re;
    for (const s of [0, 1]) for (const j of [0, 1, 2]) P.a[s][j] = R['a' + s + j];
    // Umdrehen: kurz schmal, dann in die andere Richtung
    if (!a && geh === null && !halt) seitT = 1; if (calm) seit = seitT; else seit = clamp(seit + Math.sign(seitT - seit) * dt * 9, -1, 1); if (Math.abs(seit - seitT) < .001) seit = seitT; P.q = Math.sign(seit || 1) * Math.max(.16, sin(Math.abs(seit) * PI / 2));
    const f = 1 - Math.exp(-dt * 14), g = 1 - Math.exp(-dt * 7);
    look[0] = lerp(look[0], lookT[0], g); look[1] = lerp(look[1], lookT[1], g); const pk = P.kopf, tl = R.psi + R.b1 + R.b2; P.kopf = lerp(P.kopf, R.kopf, f); P.dreh = look[0] * (geh === null && P.q < 0 ? -1 : 1); P.nick = look[1] + ny;
    const tgt = -tl * .9 + (P.kopf - pk) * -3 + (P.x - (step.x || 0)) * -.002 + (geh !== null ? -.12 * Math.abs(geh) : 0) + sin(now * 1.3) * .018 * i + sin(now * 7) * .02 * (P.schwung > 2 ? 1 : 0); step.x = P.x; zv += (tgt - P.zopf) * dt * 46; zv *= Math.exp(-dt * 3.2); P.zopf = clamp(P.zopf + zv * dt, -.6, .6); P.zopfw = now * 2.2;
    if (!calm) { blink -= dt; if (blink < -.18) blink = 2 + Math.random() * 3.5; } const runter = 1 - .38 * ss(.22, .7, ny); E.auf = zu ? 0 : blink < 0 ? Math.min(runter, Math.abs(blink + .09) / .09) : runter; E.freude = Math.max(fr, joy > 0 ? 1 : 0); joy -= dt; wink -= dt; E.zwinker = wink > 0; E.rot = lerp(E.rot, blush, g); if (!a) blush = Math.max(0, blush - dt * .5); E.mund = m; E.gx = P.dreh; E.gy = look[1] + ny * 1.1;
    /* ---------- Dehnen: fünf echte Übungen im Wechsel, jede links und rechts ---------- */
    function dehnen(T) {
      const D = 8, n = dehnP = Math.floor(T / D) % 5, z = T % D, s = z < D / 2 ? 0 : 1, u = (z % (D / 2)) / (D / 2), hal = ss(.05, .38, u) * (1 - ss(.82, 1, u)), g = s ? -1 : 1, at = sin(now * 1.9) * .012; Z.px = Z.psi = Z.b1 = Z.b2 = 0; Z.py = 3; Z.kopf = 0;
      if (n == 0) { const h = ss(.04, .3, z / D) * (1 - ss(.88, 1, z / D)), ze = ss(.35, .5, z / D) * (1 - ss(.72, .85, z / D)); Z.lang = .02 * h + .02 * ze; Z.py = 3 - ze * 42; Z.y0 = Z.y1 = -ze * 42; Z.r0 = ze * .1; Z.r1 = -ze * .1; Z.sch = .5 * ze; misch(h, () => { arm(0, -PI + .22 - at, -PI - .2 - at); arm(1, PI - .22 + at, PI + .2 + at); }); ny = -.5 * h; zu = ze > .5; }
      if (n == 1) { Z.x0 = -40; Z.x1 = 40; Z.px = -g * 34 * hal; Z.psi = g * .05 * hal; Z.b1 = g * (.24 + at) * hal; Z.b2 = g * .15 * hal; Z.kopf = g * .1 * hal; const o = s, v = 1 - s; misch(ss(0, .2, z / D) * (1 - ss(.92, 1, z / D)), () => { arm(o, (o ? 1 : -1) * lerp(.3, PI - .12, hal), (o ? 1 : -1) * lerp(.3, PI + .5, hal)); greif(v, CX + (v ? 1 : -1) * 92 + Z.px, 668, v ? 1 : -1, .9); }); zu = hal > .8; }
      if (n == 2) { const b = z * 1.9, x = cos(b), y = sin(b), k = ss(0, .12, z / D) * (1 - ss(.9, 1, z / D)); Z.sch = (.4 + .5 * y) * k; misch(k, () => { arm(0, -1.15 - y * .42, 1.9 - y * .5); arm(1, 1.15 + y * .42, -1.9 + y * .5); }); Z.l0 = Z.l1 = lerp(1, .82 + .1 * x, k); Z.kopf = x * .03 * k; zu = u > .3 && u < .8; }
      if (n == 3) { const k = ss(0, .12, z / D) * (1 - ss(.9, 1, z / D)), h = hal, w = L.oben.t == 'kleid' || L.unten.t == 'rock' ? .45 : 1; Z.x0 = -150 * k * w; Z.x1 = 150 * k * w; Z.px = -g * 128 * h * w; Z.py = 3 + (24 * k + 118 * h) * w; Z.k0 = -1; Z.k1 = 1; Z.r0 = 0; Z.b1 = -g * .03 * h; Z.psi = -g * .02 * h; const bx = s ? 1 : -1; misch(k, () => { greif(0, CX + Z.px - 70 - (s ? 0 : 46) * h, Yh + Z.py + lerp(-40, 40, h), -1, .9); greif(1, CX + Z.px + 70 + (s ? 46 : 0) * h, Yh + Z.py + lerp(-40, 40, h), 1, .9); }); Z.kopf = bx * -.04 * h; }
      if (n == 4) { const o = s, v = 1 - s, r = o ? -1 : 1, k = ss(0, .2, u) * (1 - ss(.86, 1, u)); Z.b1 = r * .05 * k; Z.b2 = r * .05 * k; misch(k, () => { arm(o, r * 1.32, r * 1.5); greif(v, CX + r * 58, SY + 62, v ? 1 : -1, .72); }); Z['l' + v] = lerp(1, .72, k); Z.kopf = -r * .1 * k; zu = k > .9 && u > .5; }
    }
  }

  let lauf = 0, tot = false;
  const api = {
    M, haende: [[0, 0], [0, 0]], gelenke: [[0, 0], [0, 0]], weg() { tot = true; const e = gl.getExtension('WEBGL_lose_context'); if (e) e.loseContext(); },
haltung(n, o) { n = n || ''; if (n !== halt) haltT = 0; halt = n; haltO = o || {}; }, get grund() { return masse(), gr; }, get haltungIst() { return halt; }, mimik(m) { mim = m; }, gang(v, tempo) { if (v == null) { geh = null; lookT = [0, 0]; return; } if (geh === null) gehP = .3; geh = clamp(v, -1, 1); gehV = (tempo || .45) * 1500; if (Math.abs(geh) > .25) seitT = geh < 0 ? -1 : 1; lookT = [Math.abs(geh) * .8, .05]; }, richtung(v) { seitT = v < 0 ? -1 : 1; }, phase() { return dehnP; },
    // Ding zum Anfassen: wird mitgezeichnet, zwischen Körper und Armen
    ding(n, url, br, ho) { return dingB[n] || (dingB[n] = new Promise(ok => { const i = new Image; i.onload = () => { if (tot) return ok(); const c = mk(256, Math.max(8, Math.round(256 * ho / br))); c.getContext('2d').drawImage(i, 0, 0, c.width, c.height); const t = T(0); up(t, 0, c, true); dingT[n] = { t, q: ho / br }; ok(); }; i.onerror = () => ok(); i.src = url; })); },
    wach() { blink = 2; },
    async look(n) { const k = ++lauf; await F.hol(namen(n)); if (k != lauf || tot) return; L = n; B = { ...B0, ...n.koerper }; rebuild(); }, body(k) { B = { ...B0, ...k }; }, act(n) { T0.act = n; T0.t = 0; if (n == 'laufen') { P.zopf = .1; } }, get acting() { return T0.act; }, talk(s) { talk = s; }, nah(v) { zoomT = v ? 1 : 0; }, get zoom() { return zoom; }, wink() { wink = .7; },
    blick(x, y) { lookT = [clamp(x, -1, 1), clamp(y, -1, 1)]; }, schubs(v) { zv += clamp(v, -3, 3); }, calm(v) { calm = v; }, size(w, h, base, bot = 0) { BOT = bot; if (cv.width !== w) cv.width = w; if (cv.height !== h) cv.height = h; RX = w; RY = h; BASE = base; }, step, draw, hoehe() { shapeKeys(); return (legY(BO) - KN + (KN - M.scheitel) * B.kopf + (B.hals - 1) * 40) * B.groesse; }, P, muster: Object.keys(PAT),
    probe(n, f, f2, g = 72) { const mitte = ['herz', 'blitz', 'mond', 'wusel'].includes(n), c = mk(g, g), x = c.getContext('2d'), k = g / 150; x.fillStyle = f || '#8b8f9c'; x.fillRect(0, 0, g, g); const m = mk(150, 150), y = m.getContext('2d'); if (mitte) y.translate(75 - CX * S, 75 - BR * S); PAT[n](y, 150, 150, [0, 0, 150, 150]); y.setTransform(1, 0, 0, 1, 0, 0); y.globalCompositeOperation = 'source-in'; y.fillStyle = f2 || '#ff6b5e'; y.fillRect(0, 0, 150, 150); x.scale(k, k); x.drawImage(m, 0, 0); return c.toDataURL(); }, B0,
    treffer(x, y) {
      const k = api.mass, o = api.orte, d = p => Math.hypot(p[0] - x, p[1] - y) / k; if (!o) return '';
      if (Math.min(...api.haende.map(d)) < 62) return 'hand'; if (d(api.kopfOrt) < 128 * HS) return 'kopf'; if (L.haar.t == 'pony' && d(o.zopf) < 110) return 'zopf';
      if (Math.min(d(o.fuss[0]), d(o.fuss[1])) < 95) return 'fuss'; if (Math.min(...o.bein.map(d)) < 100) return 'bein'; return Math.min(d(o.bauch), d(o.brust)) < 150 ? 'bauch' : '';
    }
  };
  await F.hol(namen(L)); rebuild(); return api;
}
