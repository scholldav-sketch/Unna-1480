// Oberflächen für die Stadt um 1480. Alle Texturen entstehen per Code, wie im Spiel „Frühschicht in Menden“.
import * as T from 'three';
import { cv, tex, rnd } from './textur.js';
const V2 = (a, b) => new T.Vector2(a, b), kl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
function rausch(n, cells, oct) {
  const out = new Float32Array(n * n); let amp = 1, sum = 0;
  for (let o = 0; o < oct; o++) {
    const c = cells << o, g = new Float32Array(c * c).map(rnd), s = c / n;
    for (let y = 0; y < n; y++) { const fy = y * s, y0 = fy | 0, y1 = (y0 + 1) % c, ty = fy - y0, sy = ty * ty * (3 - 2 * ty);
      for (let x = 0; x < n; x++) { const fx = x * s, x0 = fx | 0, x1 = (x0 + 1) % c, tx = fx - x0, sx = tx * tx * (3 - 2 * tx), a = g[y0 * c + x0], b = g[y0 * c + x1], d = g[y1 * c + x0], e = g[y1 * c + x1];
        out[y * n + x] += amp * (a + (b - a) * sx + (d - a) * sy + (a - b - d + e) * sx * sy); } }
    sum += amp; amp *= .5;
  }
  return out.map(v => v / sum);
}
const bild = (n, f) => cv(n, n, g => { const im = g.createImageData(n, n), d = im.data; for (let i = 0; i < n * n; i++) { const c = f(i, i % n, i / n | 0); d[i * 4] = c[0]; d[i * 4 + 1] = c[1]; d[i * 4 + 2] = c[2]; d[i * 4 + 3] = 255; } g.putImageData(im, 0, 0); });
const normal = (h, n, k) => bild(n, (i, x, y) => { const nx = (h[y * n + (x + n - 1) % n] - h[y * n + (x + 1) % n]) * k, ny = (h[(y + 1) % n * n + x] - h[(y + n - 1) % n * n + x]) * k, q = 1 / Math.hypot(nx, ny, 1); return [(nx * q * .5 + .5) * 255, (ny * q * .5 + .5) * 255, (q * .5 + .5) * 255]; });
// Zellmuster mit versetzten Reihen: Pflaster und Bruchstein
function zellen(n, nx, ny, wirr) {
  const P = []; for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) P.push([(i + .5 + (j % 2) * .5 + (rnd() - .5) * wirr) / nx, (j + .5 + (rnd() - .5) * wirr) / ny, rnd()]);
  const h = new Float32Array(n * n), id = new Float32Array(n * n), as = ny / nx;
  for (let y = 0; y < n; y++) { const v = y / n, j0 = Math.floor(v * ny); for (let x = 0; x < n; x++) { const u = x / n, i0 = Math.floor(u * nx); let a = 9, b = 9, w = 0;
    for (let dj = -1; dj <= 1; dj++) for (let di = -2; di <= 1; di++) { const jj = (j0 + dj + ny) % ny, ii = (i0 + di + nx) % nx, p = P[jj * nx + ii]; let dx = Math.abs(u - p[0]) % 1, dy = Math.abs(v - p[1]) % 1; if (dx > .5) dx = 1 - dx; if (dy > .5) dy = 1 - dy; const d = Math.hypot(dx * nx, dy * ny * (as > 1.2 ? .95 : 1)); if (d < a) { b = a; a = d; w = p[2]; } else if (d < b) b = d; }
    h[y * n + x] = kl((b - a) * 3.4); id[y * n + x] = w; } }
  return { h, id };
}
// Feldsteine: gewichtetes Zellmuster, große und kleine Steine wild gemischt, runde Köpfe
function feldsteine(n, m) {
  const P = [], G = 16, F = Array.from({ length: G * G }, () => []); for (let k = 0; k < m * 30 && P.length < m; k++) { const x = rnd(), y = rnd(), r = (.42 + Math.pow(rnd(), 2.2) * .85) / Math.sqrt(m); let ok = 1; for (const q of P) { let dx = Math.abs(x - q[0]), dy = Math.abs(y - q[1]); if (dx > .5) dx = 1 - dx; if (dy > .5) dy = 1 - dy; if (Math.hypot(dx, dy) < (r + q[2]) * .8) { ok = 0; break; } } if (ok) P.push([x, y, r, rnd(), rnd() * 3.14, .72 + rnd() * .28, .55 + rnd() * .45]); }
  P.forEach((p, i) => { const a = Math.floor(p[0] * G), b = Math.floor(p[1] * G); for (let j = -3; j <= 3; j++) for (let k = -3; k <= 3; k++) F[((b + j + G) % G) * G + (a + k + G) % G].push(i); });
  const h = new Float32Array(n * n), id = new Float32Array(n * n);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const u = x / n, v = y / n; let a = 9, b = 9, w = null; for (const i of F[(v * G | 0) * G + (u * G | 0)]) { const p = P[i]; let dx = u - p[0], dy = v - p[1]; if (dx > .5) dx--; if (dx < -.5) dx++; if (dy > .5) dy--; if (dy < -.5) dy++; const c = Math.cos(p[4]), s = Math.sin(p[4]), d = Math.hypot(dx * c + dy * s, (dy * c - dx * s) / p[5]) / p[2]; if (d < a) { b = a; a = d; w = p; } else if (d < b) b = d; }
    const f = kl((b - a) * 1.7) * kl((1.45 - a) * 1.6); h[y * n + x] = Math.sqrt(kl(f * (1.25 - a * .35))) * (w ? w[6] : 0); id[y * n + x] = w ? w[3] : 0; }
  return { h, id };
}
// Bruchsteinmauer: gewichtetes Zellmuster aus flachen, eckigen Steinen. h = Höhe, id/ton = Zufallswerte je Stein, f = Abstand zur Fuge
function bruchsteine(n, m, grob, fein) {
  const P = [], G = 14, F = Array.from({ length: G * G }, () => []); for (let k = 0; k < m * 60 && P.length < m; k++) { const gr = Math.pow(rnd(), 2.6), r = (.45 + gr * 1.05) / Math.sqrt(m), x = rnd(), y = rnd(); let ok = 1; for (const q of P) { let dx = Math.abs(x - q[0]), dy = Math.abs(y - q[1]); if (dx > .5) dx = 1 - dx; if (dy > .5) dy = 1 - dy; if (Math.hypot(dx * .72, dy * 1.35) < (r + q[2]) * .74) { ok = 0; break; } } if (ok) P.push([x, y, r, rnd(), (rnd() - .5) * .42, .5 + rnd() * .5, rnd(), (rnd() - .5) * 1.5, (rnd() - .5) * 1.5]); }
  P.forEach((p, i) => { const a = Math.floor(p[0] * G), b = Math.floor(p[1] * G); for (let j = -3; j <= 3; j++) for (let k = -4; k <= 4; k++) F[((b + j + G) % G) * G + (a + k + G) % G].push(i); });
  const N = n * n, h = new Float32Array(N), id = new Float32Array(N), ton = new Float32Array(N), f = new Float32Array(N);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const o = y * n + x, u = x / n + (grob[o] - .5) * .05 + (fein[o] - .5) * .012, v = y / n + (grob[(o + 7777) % N] - .5) * .05 + (fein[(o + 991) % N] - .5) * .012; let a = 9, b = 9, w = null, ax = 0, ay = 0; const gu = ((u % 1 + 1) % 1), gv = ((v % 1 + 1) % 1); for (const i of F[(gv * G | 0) * G + (gu * G | 0)]) { const p = P[i]; let dx = gu - p[0], dy = gv - p[1]; if (dx > .5) dx--; if (dx < -.5) dx++; if (dy > .5) dy--; if (dy < -.5) dy++; const c = Math.cos(p[4]), s = Math.sin(p[4]), X = (dx * c + dy * s) * .7 / p[2], Y = (dy * c - dx * s) * 1.38 / p[2], d = Math.pow(Math.abs(X) ** 2.8 + Math.abs(Y) ** 2.8, 1 / 2.8); if (d < a) { b = a; a = d; w = p; ax = X; ay = Y; } else if (d < b) b = d; }
    f[o] = kl((b - a) * 3.2) * kl((1.5 - a) * 2.2); h[o] = w ? Math.min(1, f[o] * 1.6) * (w[5] + (ax * w[7] + ay * w[8]) * .16) : 0; id[o] = w ? w[3] : 0; ton[o] = w ? w[6] : 0; }
  return { h, id, ton, f };
}
// Lagen aus ungleichen Quadern
function quadersteine(n, grob, fein) {
  const R = []; let y = 0; while (y < n - 26) { const q = Math.min(n - y, 30 + rnd() * rnd() * 62 + rnd() * 16 | 0); R.push([y, n - y - q < 26 ? n - y : q]); y += R[R.length - 1][1]; }
  for (const r of R) { const S = []; let x = 0; const x0 = rnd() * n | 0; while (x < n) { let w = r[1] * (.75 + rnd() * 1.9) | 0; if (n - x - w < r[1] * .7) w = n - x; S.push([x, w, rnd(), rnd(), .62 + rnd() * .38, (rnd() - .5) * .5, (rnd() - .5) * .5]); x += w; } r.push(S, x0); }
  const N = n * n, h = new Float32Array(N), id = new Float32Array(N), ton = new Float32Array(N), f = new Float32Array(N);
  for (let Y = 0; Y < n; Y++) for (let X = 0; X < n; X++) { const o = Y * n + X, yy = ((Y + (grob[o] - .5) * 11 + (fein[o] - .5) * 5) % n + n) % n, r = R.find(q => yy < q[0] + q[1]) || R[R.length - 1], xx = ((X + r[3] + (grob[(o + 5555) % N] - .5) * 12 + (fein[(o + 313) % N] - .5) * 5) % n + n) % n, s = r[2].find(q => xx < q[0] + q[1]) || r[2][r[2].length - 1], a = Math.min(xx - s[0], s[0] + s[1] - xx), b = Math.min(yy - r[0], r[0] + r[1] - yy), e = Math.min(a, b), rund = Math.hypot(Math.max(0, 9 - a), Math.max(0, 9 - b)), d = kl((9 - rund) / 6.5 - .12); f[o] = d; h[o] = d * (s[4] + ((xx - s[0]) / s[1] - .5) * s[5] + ((yy - r[0]) / r[1] - .5) * s[6]); id[o] = s[2]; ton[o] = s[3]; }
  return { h, id, ton, f };
}
// Fotografierte Oberflächen von Poly Haven: [Wiederholung je Bauteilmaß, Reliefstärke]. Fehlt ein Bild, bleibt die gerechnete Fassung
const FOTO = { eiche: [1.9, 1.3], putz: [1.3, 1], bretter: [1, 1], ziegel: [.73, 1.2], ziegel2: [.58, 1.2], bruch: [1.3, 1.25] };
export async function fotoStoffe(S, stufe) {
  const lade = (n, srgb) => new T.TextureLoader().loadAsync('assets/' + n + '.jpg').then(t => { const gr = srgb ? stufe ? 2048 : 512 : stufe > 1 ? 1024 : 512, i = t.image; if (i.width > gr) t.image = cv(gr, gr, g => g.drawImage(i, 0, 0, gr, gr)); // kleinere Bilder sparen Grafikspeicher
    t.wrapS = t.wrapT = T.RepeatWrapping; t.anisotropy = 8; if (srgb) t.colorSpace = T.SRGBColorSpace; return t; });
  await Promise.all(Object.entries(FOTO).map(async ([k, [r, tief]]) => { try { const [a, n] = await Promise.all([lade(k, 1), lade(k + '_n')]), m = S[k], alt = [m.map, m.normalMap]; a.repeat.set(r, r); n.repeat.set(r, r); m.map = a; m.normalMap = n; m.normalScale = V2(tief, tief); if (k === 'bruch' || k === 'bretter') alt.forEach(t => t.dispose()); } catch { /* gerechnete Fassung bleibt */ } }));
  try { const [a, n] = await Promise.all([lade('waren', 1), lade('waren_n')]); S.waren.map = a; S.waren.normalMap = n; S.waren.da = 1; } catch { /* dann bleiben die gerechneten Waren */ }
  S.innen.map = S.putz.map; S.innen.normalMap = S.putz.normalMap;
}
export function stoffe(stufe) {
  const n = 512, t = (c, s = true) => tex(c, 1, 1, s), M = o => new T.MeshStandardMaterial({ vertexColors: true, ...o }), S = {};
  const grob = rausch(n, 3, 6), fein = rausch(n, 24, 4), fleck = rausch(n, 5, 4);
  const mat = (name, col, h, k, o = {}) => S[name] = M({ map: t(col), normalMap: t(normal(h, n, k), false), roughness: .92, ...o });
  // Lehmputz mit Kalkanstrich, Ausbesserungen, Risse
  { const c = bild(n, i => { const v = 214 + (grob[i] - .5) * 62 + (fein[i] - .5) * 30, d = kl((fleck[i] - .6) * 5) * .4; return [v - d * 42, v * .965 - d * 60, v * .885 - d * 78]; }), g = c.getContext('2d');
    for (let k = 0; k < 9; k++) { g.strokeStyle = 'rgba(92,72,50,.4)'; g.lineWidth = .8; g.beginPath(); let x = rnd() * n, y = rnd() * n; g.moveTo(x, y); for (let i = 0; i < 14; i++) g.lineTo(x += (rnd() - .5) * 18, y += rnd() * 13); g.stroke(); }
    mat('putz', c, grob.map((v, i) => v + fein[i] * .5), 5); }
  // Eiche, gebeilt und verwittert; Faser läuft in u
  { const fa = new Float32Array(n * n), r1 = rausch(n, 8, 3); for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const i = y * n + x; fa[i] = .5 + .5 * Math.sin(y * .37 + r1[i] * 11 + Math.sin(x * .0123) * 2) * .6 + (grob[(y * n + (x >> 3)) % (n * n)] - .5) * .9; }
    mat('eiche', bild(n, i => { const v = .5 + fa[i] * .5 + (fein[i] - .5) * .3; return [122 * v, 99 * v, 76 * v]; }), fa, 2, { roughness: .88 });
    const br = new Float32Array(n * n), f = new Float32Array(8).map(rnd); for (let i = 0; i < n * n; i++) { const y = i / n | 0, q = y % 64; br[i] = Math.min(1, Math.min(q, 63 - q) / 3) * .8 + fa[i] * .3; }
    mat('bretter', bild(n, (i, x, y) => { const v = (.55 + fa[i] * .35 + f[y >> 6] * .3) * (y % 64 < 2 ? .25 : 1); return [124 * v, 104 * v, 82 * v]; }), br, 3); }
  // Strohdach: Halme laufen den Hang hinab (v)
  { const c = cv(n, n, g => { g.fillStyle = '#5e5340'; g.fillRect(0, 0, n, n); for (let k = 0; k < 15000; k++) { const x = rnd() * n, y = rnd() * n, l = 16 + rnd() * 44, v = .5 + rnd() * .75; g.strokeStyle = `rgb(${134 * v | 0},${117 * v | 0},${84 * v | 0})`; g.lineWidth = .7 + rnd() * 1.1; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (rnd() - .5) * 7, y + l); if (y + l > n) { g.moveTo(x, y - n); g.lineTo(x, y + l - n); } g.stroke(); } for (let y = 0; y < n; y += 128) { const q = g.createLinearGradient(0, y, 0, y + 128); q.addColorStop(0, 'rgba(24,18,8,.42)'); q.addColorStop(.2, 'rgba(24,18,8,0)'); g.fillStyle = q; g.fillRect(0, y, n, 128); } }), d = c.getContext('2d').getImageData(0, 0, n, n).data, h = new Float32Array(n * n); for (let i = 0; i < h.length; i++) h[i] = d[i * 4] / 255;
    mat('stroh', c, h, 3.4, { roughness: 1 }); }
  // Hohlziegel: 8 Spalten, 6 Reihen
  { const h = new Float32Array(n * n), f = new Float32Array(64).map(rnd), R = n / 6; const c = bild(n, (i, x, y) => { const sp = x / 64 | 0, u = x % 64 / 64, re = y / R | 0, v = y % R / R, w = Math.abs(Math.sin(u * Math.PI)); h[i] = w * .75 + v * .35; const q = (.62 + f[sp + re * 8] * .42 + (grob[i] - .5) * .55) * (.42 + .58 * Math.pow(w, .6)) * (v < .06 ? .45 : 1), mo = kl((fleck[i] - .57) * 4.5) * .6; return [168 * q * (1 - mo * .45), 88 * q * (1 + mo * .12), 62 * q * (1 - mo * .1)]; }); mat('ziegel', c, h, 5, { roughness: .86 }); }
  // Farbe je Stein: grünlich, grau, gelblich, wenige rostig oder dunkel; Fugen aus hellem, schmutzigem Kalkmörtel, Flechten und Regenfahnen
  const ST = [[141, 146, 126], [147, 149, 134], [152, 149, 131], [158, 151, 126], [138, 140, 128], [150, 143, 123], [145, 133, 112], [127, 128, 119]], fels = (z, i, fein2) => { const w = z.id[i], c = ST[Math.min(7, Math.pow(w, 1.25) * 8 | 0)], v = (.76 + z.ton[i] * .3 + (fein[i] - .5) * .42 + (grob[i] - .5) * .34) * (.84 + .16 * z.f[i]), m = kl(1 - z.f[i] * 2.4), mo = .82 + (fein[i] - .5) * .5 + (grob[i] - .5) * .3, fl = kl((fleck[i] - .6) * 5) * kl((fein[i] - .42) * 4) * .5, k = fein2 ? 1.06 : 1; return [((c[0] * v) * (1 - m) + 142 * mo * m) * (1 - fl * .22) * k, ((c[1] * v) * (1 - m) + 136 * mo * m) * (1 - fl * .02) * k, ((c[2] * v) * (1 - m) + 118 * mo * m) * (1 - fl * .38) * k]; };
  // Bruchstein aus der Gegend: grünlich graue und gelbliche Sand- und Mergelsteine, große und kleine wild gemischt, meist flach gelagert
  { const z = bruchsteine(n, 210, grob, fein), h = z.h.map((v, i) => v + grob[i] * .22 + fein[i] * .1); mat('bruch', bild(n, i => fels(z, i)), h, 4.2); }
  // Quader: Lagen und Steine verschieden hoch und breit, Kanten bestoßen, dazwischen ausgeflickte Stellen
  { const z = quadersteine(n, grob, fein), h = z.h.map((v, i) => v + grob[i] * .2 + fein[i] * .1); mat('quader', bild(n, i => { const c = fels(z, i, 1); return c; }), h, 3.4); }
  // Schiefer
  { const h = new Float32Array(n * n), f = new Float32Array(256).map(rnd); mat('schiefer', bild(n, (i, x, y) => { const r = y / 32 | 0, xo = (x + (r % 2) * 16) % n, s = xo / 32 | 0, v = y % 32 / 32, u = xo % 32; h[i] = v + (u < 2 ? -.4 : 0); const q = (.66 + f[r * 16 + s] * .4 + (fein[i] - .5) * .3) * (v < .08 || u < 1 ? .5 : 1); return [92 * q, 98 * q, 106 * q]; }), h, 1.8, { roughness: .62 }); }
  // Flechtzaun
  // 1,80 m breit, vier Staken; Ruten laufen abwechselnd davor und dahinter, Lücken bleiben offen
  { const W = stufe ? 1024 : 512, H = W * .75, sk = W / 1024, st = W / 4, h = new Float32Array(W * H), c = cv(W, H, g => { const im = g.createImageData(W, H), d = im.data, R = []; let y = H + 4; while (y > -20) { const dk = (8 + rnd() * 8) * sk; R.push({ y: y - dk, t: dk, p: rnd() * 6.3, q: rnd() * 6.3, a: (1.5 + rnd() * 4) * sk, par: R.length % 2, ton: [0, 1, 2, 3].map(() => { const v = .62 + rnd() * .5, w = rnd(); return [150 * v + w * 16, 130 * v + w * 5, 104 * v - w * 10]; }), naht: rnd() * W }); y -= dk * 1.78; }
      for (let x = 0; x < W; x++) { const RY = R.map(r => r.y + Math.sin(x / W * 6.283 + r.p) * r.a + Math.sin(x / W * 18.85 + r.q) * r.a * .6), D = R.map(r => Math.cos(x / st * Math.PI + r.par * Math.PI + Math.PI) * 13 * sk), sx = (x % st) - st / 2, sw = 13 * sk, sd = Math.abs(sx) < sw ? Math.sqrt(1 - (sx / sw) ** 2) * sw * .8 - 2 * sk : -99;
        for (let yy = 0; yy < H; yy++) { let b = sd, wer = sd > -90 ? -2 : -1; for (let k = 0; k < R.length; k++) { const e = (yy - RY[k]) / R[k].t; if (e > -1 && e < 1) { const z = D[k] + Math.sqrt(1 - e * e) * R[k].t; if (z > b) { b = z; wer = k; } } } const i = yy * W + x, i4 = i * 4; h[i] = wer === -1 ? -20 * sk : b; if (wer === -1) { d[i4] = 40; d[i4 + 1] = 32; d[i4 + 2] = 24; continue; }
          const o = fein[((yy * 3 | 0) % n) * n + (x >> 2) % n], f = grob[(yy % n) * n + x % n]; let col = [128, 110, 88]; if (wer >= 0) { const r = R[wer], u = ((x + r.naht) % W) / W * 4; col = r.ton[u | 0]; if (u % 1 < .012) col = [60, 48, 36]; } const v = (.42 + .58 * kl((b / sk + 12) / 34)) * (.72 + o * .5) * (.8 + f * .4); d[i4] = col[0] * v; d[i4 + 1] = col[1] * v; d[i4 + 2] = col[2] * v; d[i4 + 3] = 255; } } 
      for (let i = 0; i < W * H; i++) d[i * 4 + 3] = h[i] <= -19 * sk ? 0 : 255; g.putImageData(im, 0, 0); }), nc = cv(W, H, g => { const im = g.createImageData(W, H), d = im.data; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const nx = (h[y * W + (x + W - 1) % W] - h[y * W + (x + 1) % W]) * .42, ny = (h[Math.min(H - 1, y + 1) * W + x] - h[Math.max(0, y - 1) * W + x]) * .42, q = 1 / Math.hypot(nx, ny, 1), i = (y * W + x) * 4; d[i] = (nx * q * .5 + .5) * 255; d[i + 1] = (ny * q * .5 + .5) * 255; d[i + 2] = (q * .5 + .5) * 255; d[i + 3] = 255; } g.putImageData(im, 0, 0); });
    S.flecht = M({ map: t(c), normalMap: t(nc, false), roughness: .93, side: 2, alphaTest: .5 }); }
  // Heu: feine Halme kreuz und quer, grünlich getrocknet
  { const c = cv(n, n, g => { g.fillStyle = '#4b4326'; g.fillRect(0, 0, n, n); for (let k = 0; k < 11000; k++) { const x = rnd() * n, y = rnd() * n, l = 22 + rnd() * 60, a = rnd() * 6.283, b = a + (rnd() - .5) * 1.1, v = .42 + k / 11000 * .5 + rnd() * .22, w = rnd(); g.strokeStyle = `rgb(${(176 + w * 24) * v | 0},${(160 + w * 6) * v | 0},${(98 - w * 14) * v | 0})`; g.lineWidth = .7 + rnd() * 1.3; for (const ox of [0, n, -n]) for (const oy of [0, n, -n]) { if (x + ox < -90 || x + ox > n + 90 || y + oy < -90 || y + oy > n + 90) continue; g.beginPath(); g.moveTo(x + ox, y + oy); g.quadraticCurveTo(x + ox + Math.cos(a) * l * .5, y + oy + Math.sin(a) * l * .5, x + ox + Math.cos(b) * l, y + oy + Math.sin(b) * l); g.stroke(); } } }), d = c.getContext('2d').getImageData(0, 0, n, n).data, h = new Float32Array(n * n); for (let i = 0; i < h.length; i++) h[i] = d[i * 4] / 255; mat('heu', c, h, 3, { roughness: 1, side: 2 }); }
  // Bleiglas mit Rauten
  { const c = cv(256, 256, g => { g.fillStyle = '#20292a'; g.fillRect(0, 0, 256, 256); for (let j = -1; j < 9; j++) for (let i = -1; i < 9; i++) { const x = i * 32 + (j % 2) * 16, y = j * 32; g.fillStyle = `rgb(${42 + rnd() * 34 | 0},${58 + rnd() * 34 | 0},${56 + rnd() * 26 | 0})`; g.beginPath(); g.moveTo(x + 16, y - 16); g.lineTo(x + 32, y + 16); g.lineTo(x + 16, y + 48); g.lineTo(x, y + 16); g.fill(); g.strokeStyle = '#101314'; g.lineWidth = 3; g.stroke(); } }); S.glas = M({ map: t(c), roughness: .16, metalness: .35, envMapIntensity: 1.4 }); }
  S.lack = M({ color: '#ffffff', roughness: .72, normalMap: S.eiche.normalMap, normalScale: V2(.35, .35) }); S.klar = M({ color: '#3b4a50', roughness: .08, metalness: .45, envMapIntensity: 1.7 });
  { const c = cv(256, 256, g => { g.fillStyle = '#dfe6dc'; g.fillRect(0, 0, 256, 256); for (let j = -1; j < 9; j++) for (let i = -1; i < 9; i++) { const x = i * 32 + (j % 2) * 16, y = j * 32, f = rnd(); g.fillStyle = f < .1 ? '#c9b46a' : f < .17 ? '#8fae9a' : `rgb(${206 + rnd() * 40 | 0},${214 + rnd() * 36 | 0},${204 + rnd() * 36 | 0})`; g.beginPath(); g.moveTo(x + 16, y - 16); g.lineTo(x + 32, y + 16); g.lineTo(x + 16, y + 48); g.lineTo(x, y + 16); g.fill(); g.strokeStyle = '#4b4f4d'; g.lineWidth = 2.5; g.stroke(); } }), tx = t(c); S.innenglas = M({ map: tx, emissive: '#ffffff', emissiveMap: tx, emissiveIntensity: .95, roughness: .4 }); }
  S.innen = M({ map: S.putz.map, normalMap: S.putz.normalMap, normalScale: V2(.4, .4), roughness: .95, side: 2, envMapIntensity: .75 }); S.gold = M({ color: '#d9a441', roughness: .32, metalness: .85 }); S.flamme = new T.MeshBasicMaterial({ color: new T.Color(3.2, 2.2, .9) });
  S.wasser = M({ color: '#4c6468', roughness: .05, metalness: .3, envMapIntensity: 1.5 });
  { const n = 256, h = new Float32Array(n * n), ad = (x, y) => { const u = Math.abs(x / n - .5) * 2, v = y / n, q = Math.abs(((v * 5.5 + u * 1.5) % 1) - .5) * 2; return Math.max(Math.exp(-u * 26), Math.pow(q, 9) * (1 - u * .8)); }; S.blatt = M({ map: t(bild(n, (i, x, y) => { const a = ad(x, y), g = .8 + .2 * grob[i % grob.length]; h[i] = a; return [170 * g + a * 85, 182 * g + a * 70, 148 * g + a * 95]; })), roughness: .62, side: 2 });
    S.kruste = M({ map: t(bild(n, (i, x, y) => { const g = grob[i % grob.length], f = grob[(i * 7 + 331) % grob.length], m = f > .74 ? (f - .74) * 2.6 : 0, v = .72 + g * .42; return [230 * v + m * 60, 214 * v + m * 80, 190 * v + m * 100]; })), roughness: .85 }); }
  { const n = 256; S.kaese = M({ map: t(bild(n, (i, x, y) => { const g = grob[y * 2 * 512 + x * 2], f = fein[y * 2 * 512 + x * 2], q = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453, k = (q - Math.floor(q)) > .9965 ? .42 : 1, v = (.74 + g * .3 + (f - .5) * .22) * k; return [250 * v, 246 * v, 236 * v]; })), roughness: .72 }); }
  // Handgewebtes Tuch in Köperbindung, 48 Fäden auf 16 cm, ungleich dick gesponnen
  { const n = 512, fz = 48, w = n / fz, dk = [...Array(fz)].map(() => .88 + rnd() * .24), ds = [...Array(fz)].map(() => .88 + rnd() * .24), h = new Float32Array(n * n), c = new Float32Array(n * n);
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const i = y * n + x, a = x / w | 0, b = y / w | 0, u = x / w - a, v = y / w - b, oben = ((a + b) % 4) < 2, d = oben ? dk[a] : ds[b], q = oben ? u : v, l = oben ? v : u, rund = Math.sqrt(Math.max(0, 1 - Math.pow((q - .5) * 2 / d, 2))), dreh = .5 + .5 * Math.sin((l + q * .8) * 12.6); h[i] = rund * (.8 + .2 * Math.sin(l * Math.PI)) + dreh * .08 + fein[i % fein.length] * .22; c[i] = (.7 + .27 * rund) * (.92 + dreh * .08) * (.9 + (oben ? dk[a] : ds[b]) * .1) + (fein[i % fein.length] - .5) * .16; }
    mat('gewebe', bild(n, i => { const v = c[i] * 262; return [v, v * .985, v * .96]; }), h, 1.6, { roughness: .97, side: 2 });
    // Sonne scheint durch das Tuch: die Unterseite der Plane leuchtet matt
    S.plane = S.gewebe.clone(); S.plane.onBeforeCompile = q => { q.fragmentShader = q.fragmentShader.replace('#include <lights_fragment_end>', '#include <lights_fragment_end>\nif(!gl_FrontFacing)reflectedLight.indirectDiffuse+=diffuseColor.rgb*vec3(.62,.55,.42);'); }; S.plane.customProgramCacheKey = () => 'plane'; }
  S.waren = M({ roughness: .78 });
  S.loch = M({ color: '#0d0b09', roughness: 1 }); S.tuch = M({ color: '#ffffff', roughness: .95, side: 2, normalMap: S.putz.normalMap, normalScale: V2(.12, .12) }); S.eisen = M({ color: '#2b2a29', roughness: .55, metalness: .7 }); S.stroh1 = S.stroh;
  // Boden: drei Beläge, gemischt über eine Maske
  const erdeH = grob.map((v, i) => v * .8 + fein[i] * .5), z = feldsteine(n, 250), h2 = z.h.map((v, i) => v + fein[i] * .1);
  const erde = bild(n, i => { const v = .62 + grob[i] * .5 + (fein[i] - .5) * .45, s = 1 + kl((fein[i] - .66) * 4) * .1; return [130 * v * s, 109 * v * s, 82 * v * s]; }), FT = [[140, 135, 122], [128, 126, 117], [146, 138, 119], [133, 131, 114], [139, 127, 113], [118, 116, 111], [152, 146, 130]], stein = bild(n, i => { const w = z.id[i], f = FT[w * 6.99 | 0], v = (.66 + (w * 17.3 % 1) * .4 + (fein[i] - .5) * .5 + (grob[i] - .5) * .35) * (.42 + .58 * Math.min(1, z.h[i] * 1.5)); return [f[0] * v, f[1] * v, f[2] * v]; }), nstein = normal(h2, n, 5), lage = bild(n, i => [kl(.5 + (fleck[i] - .5) * 2.3) * 255, kl(.5 + (grob[i] - .5) * 2.6) * 255, kl(.5 + (fein[i] - .5) * 2) * 255]);
  { const g = nstein.getContext('2d'), im = g.getImageData(0, 0, n, n); for (let i = 0; i < n * n; i++) im.data[i * 4 + 2] = kl(z.h[i]) * 255; g.putImageData(im, 0, 0); } // Steinhöhe im Blaukanal
  const gras = cv(n, n, g => { g.drawImage(bild(n, i => { const v = .55 + grob[i] * .5; return [78 * v, 88 * v, 42 * v]; }), 0, 0); for (let k = 0; k < 13000; k++) { const x = rnd() * n, y = rnd() * n, l = 4 + rnd() * 10, w = -1.57 + (rnd() - .5) * 2, v = .6 + rnd() * .7; g.strokeStyle = `rgb(${108 * v + rnd() * 24 | 0},${120 * v | 0},${54 * v | 0})`; g.lineWidth = .8 + rnd(); g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(w) * l, y + Math.sin(w) * l); g.stroke(); } });
  // foto = [Farbe, Relief mit Steinhöhe im Blaukanal]: fotografiertes Reihenpflaster für 1723, sonst gerechnete Feldsteine
  S.bodenBau = (maske, foto) => { const m = new T.MeshStandardMaterial({ roughness: .95, map: t(erde), normalMap: t(normal(erdeH, n, 4), false) }), u = { tS: { value: foto ? foto[0] : t(stein) }, tG: { value: t(gras) }, tM: { value: maske }, nS: { value: foto ? foto[1] : t(nstein, false) }, tR: { value: t(lage, false) } };
    m.onBeforeCompile = s => { Object.assign(s.uniforms, u); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec2 uvM;varying vec2 vM;').replace('#include <uv_vertex>', '#include <uv_vertex>\nvM=uvM;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform sampler2D tS,tG,tM,nS,tR;varying vec2 vM;vec3 mi,nP;float st,nass;')
        .replace('#include <map_fragment>', `mi=texture2D(tM,vM).rgb;vec3 e=texture2D(map,vMapUv).rgb,e2=texture2D(map,vMapUv*.13).rgb,g=texture2D(tG,vMapUv*1.1).rgb;float gr=smoothstep(.35,.65,mi.b+(e2.r-.18)*1.6),gA=texture2D(tR,vMapUv*.071).r,gB=texture2D(tR,vMapUv.yx*.19+.37).g,gC=texture2D(tR,vMapUv*.43+.11).g;
${foto?`vec2 uA=vMapUv*1.3333+(vec2(gB,gC)-.5)*.05,uB=uA+vec2(.437,.375);vec3 nA=texture2D(nS,uA).rgb,nB=texture2D(nS,uB).rgb;float wB=smoothstep(.44,.56,gA+(gC-.5)*.3+(nB.b-nA.b)*.22);vec3 k=mix(texture2D(tS,uA).rgb,texture2D(tS,uB).rgb,wB);nP=mix(nA,nB,wB);`:`vec2 uA=vMapUv*1.12+(vec2(gB,gC)-.5)*.16,uB=mat2(.8,.6,-.6,.8)*vMapUv*1.62+.43+(vec2(gC,gB)-.5)*.12;
vec3 nA=texture2D(nS,uA).rgb,nB=texture2D(nS,uB).rgb;float wB=smoothstep(.49,.53,gA+(gC-.5)*.35+(nB.b-nA.b)*.12);
vec3 k=mix(texture2D(tS,uA).rgb,texture2D(tS,uB).rgb,wB);nP=mix(nA,vec3((mat2(.8,-.6,.6,.8)*(nB.rg-.5))+.5,nB.b),wB);
`}float dreck=${foto?1.12:1.25}-mi.g*1.18+(gB-.5)*.75+(gC-.5)*.45+(gA-.5)*.35;st=smoothstep(dreck-.1,dreck+.13,nP.b)*(1.-gr*step(mi.g,.3));nass=mi.r;
${foto?`k*=vec3(.6,.57,.51)*(.6+gB*.52+gC*.28);k=mix(k,e*1.3,smoothstep(.2,-.05,st*nP.b-dreck)*.45+gA*gC*.25);`:`k*=(.66+gB*.42+gC*.3)*(.66+.42*texture2D(tR,vMapUv*4.7).b+.26*texture2D(tR,vMapUv.yx*9.1).g);k=mix(k,vec3(dot(k,vec3(.33)))*vec3(1.12,1.,.8),gC*.6);k=mix(k,e*1.5,smoothstep(.12,-.05,st*nP.b-dreck)*.25+.1);`}vec3 c=mix(e,vec3(dot(e,vec3(.4,.4,.2)))*vec3(1.16,1.,.76),.35)*(.62+e2.r*2.1)*(.66+gB*.42+gC*.24)*mix(1.,.8,smoothstep(.2,.7,mi.g));c=mix(c,k,st);c=mix(c,g*(.7+e2.r*1.6),gr*(1.-st));c*=mix(1.,.62,nass);diffuseColor.rgb*=c;`)
        .replace('#include <normal_fragment_maps>', `vec3 mE=texture2D(normalMap,vNormalMapUv).xyz*2.-1.,mS=vec3(nP.rg*2.-1.,0.);mS.z=sqrt(max(.05,1.-dot(mS.xy,mS.xy)));vec3 mapN=mix(mE,mS,st);mapN.xy+=(texture2D(normalMap,vNormalMapUv*.11).xy-.5)*.55;mapN.xy*=1.-nass*.6;normal=normalize(tbn*mapN);`)
        .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=mix(mix(roughness,.82,st),.4,nass*.85);'); }; m.customProgramCacheKey = () => 'boden' + !!foto; return m; };
  S.ziegel2 = S.ziegel.clone();
  for (const k of ['schiefer', 'ziegel', 'ziegel2']) { S[k].side = 2; S[k].shadowSide = 1; } // Dachunterseiten schließen
  return S;
}
