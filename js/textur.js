import * as T from 'three';
// Alle Texturen entstehen hier per Code. Es werden keine Bilder geladen.
let seed = 7; export const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
function noise(n, cells, oct) { // kachelbares Wertrauschen
  const out = new Float32Array(n * n); let amp = 1, sum = 0;
  for (let o = 0; o < oct; o++) {
    const c = cells << o, g = new Float32Array(c * c).map(rnd), s = c / n;
    for (let y = 0; y < n; y++) { const fy = y * s, y0 = fy | 0, y1 = (y0 + 1) % c, ty = fy - y0, sy = ty * ty * (3 - 2 * ty);
      for (let x = 0; x < n; x++) { const fx = x * s, x0 = fx | 0, x1 = (x0 + 1) % c, tx = fx - x0, sx = tx * tx * (3 - 2 * tx);
        const a = g[y0 * c + x0], b = g[y0 * c + x1], d = g[y1 * c + x0], e = g[y1 * c + x1];
        out[y * n + x] += amp * (a + (b - a) * sx + (d - a) * sy + (a - b - d + e) * sx * sy); } }
    sum += amp; amp *= .5;
  }
  for (let i = 0; i < out.length; i++) out[i] /= sum; return out;
}
export const cv = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); return c; };
export function tex(c, rx = 0, ry = rx, srgb = true) { const t = new T.CanvasTexture(c); if (rx) { t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(rx, ry); } if (srgb) t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t; }
function px(n, f) { return cv(n, n, (g) => { const im = g.createImageData(n, n), d = im.data; for (let i = 0; i < n * n; i++) { const [r, gg, b] = f(i, i % n, (i / n) | 0); d[i * 4] = r; d[i * 4 + 1] = gg; d[i * 4 + 2] = b; d[i * 4 + 3] = 255; } g.putImageData(im, 0, 0); }); }
function normal(h, n, k) { return px(n, (i, x, y) => { const l = h[y * n + (x + n - 1) % n], r = h[y * n + (x + 1) % n], u = h[((y + n - 1) % n) * n + x], d = h[((y + 1) % n) * n + x]; const nx = (l - r) * k, ny = (d - u) * k, q = 1 / Math.hypot(nx, ny, 1); return [(nx * q * .5 + .5) * 255, (ny * q * .5 + .5) * 255, (q * .5 + .5) * 255]; }); }
export function beton() {
  const n = 1024, a = noise(n, 4, 7), b = noise(n, 32, 4), c = noise(n, 3, 3);
  const col = px(n, i => { const v = 118 + (a[i] - .5) * 80 + (b[i] - .5) * 34 - Math.max(0, c[i] - .6) * 130; return [v * 1.0, v * .985, v * .95]; });
  const g = col.getContext('2d'); g.strokeStyle = 'rgba(40,38,34,.5)'; g.lineWidth = 3; g.strokeRect(0, 0, n, n);
  g.lineWidth = 1; for (let k = 0; k < 5; k++) { g.strokeStyle = 'rgba(50,46,42,.35)'; g.beginPath(); let x = rnd() * n, y = rnd() * n; g.moveTo(x, y); for (let i = 0; i < 26; i++) g.lineTo(x += (rnd() - .4) * 26, y += (rnd() - .5) * 26); g.stroke(); }
  for (let k = 0; k < 9; k++) { const x = rnd() * n, y = rnd() * n, r = 14 + rnd() * 50, q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, 'rgba(30,26,20,.28)'); q.addColorStop(1, 'rgba(30,26,20,0)'); g.fillStyle = q; g.fillRect(x - r, y - r, 2 * r, 2 * r); }
  return { map: col, rough: px(n, i => { const v = 95 + a[i] * 120 + (b[i] - .5) * 60; return [v, v, v]; }), nor: normal(a.map((v, i) => v * .6 + b[i] * .4), n, 5) };
}
export function stahl() { // gebürsteter Stahl
  const n = 512, a = noise(n, 4, 5), l = new Float32Array(n).map(rnd);
  return { map: px(n, (i, x, y) => { const v = 176 + (l[y] - .5) * 34 + (a[i] - .5) * 40; return [v, v * 1.0, v * 1.015]; }), rough: px(n, (i, x, y) => { const v = 70 + l[y] * 60 + a[i] * 70; return [v, v, v]; }) };
}
export function lack() { const n = 512, a = noise(n, 4, 6), b = noise(n, 64, 2); return { map: px(n, i => { const v = 236 + (a[i] - .5) * 42 - (b[i] > .9 ? 16 : 0); return [v, v, v]; }), rough: px(n, i => { const v = 92 + a[i] * 90; return [v, v, v]; }), nor: normal(b, n, .7) }; }
export function trapez() { // Trapezblech
  const n = 256, h = new Float32Array(n * n); for (let i = 0; i < h.length; i++) { const p = (i % n) / n * 4 % 1; h[i] = p < .1 ? p * 10 : p < .5 ? 1 : p < .6 ? (.6 - p) * 10 : 0; } return normal(h, n, 3);
}
export function holz() { const n = 512, a = noise(n, 4, 5); return px(n, (i, x, y) => { const v = .75 + .25 * Math.sin(y * .22 + a[i] * 16) * .5 + a[i] * .3; return [186 * v, 142 * v, 92 * v]; }); }
export function gitter() { return cv(256, 256, g => { g.strokeStyle = '#9aa0a3'; g.lineWidth = 9; for (let i = 0; i <= 4; i++) { g.beginPath(); g.moveTo(i * 64, 0); g.lineTo(i * 64, 256); g.moveTo(0, i * 64); g.lineTo(256, i * 64); g.stroke(); } }); }
export function warnband() { return cv(256, 64, (g, w, h) => { g.fillStyle = '#f2c200'; g.fillRect(0, 0, w, h); g.fillStyle = '#17181a'; for (let i = -2; i < 6; i++) { g.beginPath(); g.moveTo(i * 64, h); g.lineTo(i * 64 + 32, h); g.lineTo(i * 64 + 96, 0); g.lineTo(i * 64 + 64, 0); g.fill(); } }); }
export function schild(l, o = {}) { const { bg = '#fff', fg = '#16181a', w = 512, h = 256, gr = 64, rand = 0 } = o; return cv(w, h, g => { g.fillStyle = bg; g.fillRect(0, 0, w, h); if (rand) { g.strokeStyle = rand; g.lineWidth = 14; g.strokeRect(7, 7, w - 14, h - 14); } g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle'; const L = [].concat(l); L.forEach((t, i) => { let s = Array.isArray(t) ? t[1] : gr; const q = Array.isArray(t) ? t[0] : t; g.font = `600 ${s}px Barlow, Arial, sans-serif`; while (g.measureText(q).width > w - 50) g.font = `600 ${--s}px Barlow, Arial, sans-serif`; g.fillText(q, w / 2, h * (i + .5 + (L.length > 2 ? 0 : 0)) / L.length); }); }); }
export function logo(g, n) { // Zeichen des Hönnewerks: H als Pressenrahmen, zwei Punkte, gebogenes Blech
  const e = n / 100; g.save(); g.scale(e, e); g.fillStyle = '#0c4650'; g.beginPath(); g.roundRect(0, 0, 100, 100, 21); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.roundRect(20, 27, 14, 56, 2.5); g.roundRect(66, 27, 14, 56, 2.5); g.fill(); g.fillStyle = '#f0b800'; g.fillRect(34, 44, 32, 13); g.beginPath(); g.moveTo(44, 57); g.lineTo(56, 57); g.lineTo(53, 64); g.lineTo(47, 64); g.fill(); g.beginPath(); g.arc(41, 23, 6.2, 0, 7); g.arc(59, 23, 6.2, 0, 7); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 6; g.lineJoin = 'round'; g.beginPath(); g.moveTo(41, 70); g.lineTo(41, 80); g.lineTo(60, 80); g.stroke(); g.restore(); }

// ---------- Außenbereich ----------
export function asphaltFein() { const n = 512, a = noise(n, 8, 4), f = new Float32Array(n * n); // Splittkörner
  for (let k = 0; k < 15000; k++) { const x = rnd() * n | 0, y = rnd() * n | 0, r = 1 + rnd() * 2.2, v = .35 + rnd() * .65; for (let j = -3; j <= 3; j++) for (let i = -3; i <= 3; i++) { const d = Math.hypot(i, j) / r; if (d < 1) { const q = ((y + j + n) % n) * n + (x + i + n) % n; f[q] = Math.max(f[q], v * (1 - d * d)); } } }
  return { map: px(n, i => { const v = 74 + (a[i] - .5) * 34 + f[i] * 44; return [v * 1.0, v * 1.0, v * 1.01]; }), nor: normal(f, n, 1.5) }; }
export function rasen() { const n = 512, a = noise(n, 6, 5), h = new Float32Array(n * n), c = cv(n, n, g => { g.drawImage(px(n, i => { const v = .55 + a[i] * .5; return [74 * v, 92 * v, 40 * v]; }), 0, 0); for (let k = 0; k < 16000; k++) { const x = rnd() * n, y = rnd() * n, l = 5 + rnd() * 11, w = -1.57 + (rnd() - .5) * 1.8, v = .6 + rnd() * .75; g.strokeStyle = `rgb(${104 * v + rnd() * 22 | 0},${128 * v | 0},${50 * v | 0})`; g.lineWidth = .8 + rnd(); g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(w) * l, y + Math.sin(w) * l); g.stroke(); } });
  const d = c.getContext('2d').getImageData(0, 0, n, n).data; for (let i = 0; i < h.length; i++) h[i] = d[i * 4 + 1] / 255; return { map: c, nor: normal(h, n, 3) }; }
export function pflaster() { const n = 512, a = noise(n, 16, 4), h = new Float32Array(n * n), id = (x, y) => { const r = y / 32 | 0, o = r % 2 * 32; return [((x + o) % n) / 64 | 0, r, (x + o) % 64, y % 32]; }, t = new Float32Array(400).map(rnd);
  for (let i = 0; i < h.length; i++) { const [, , u, v] = id(i % n, i / n | 0), k = Math.min(u, 63 - u, v, 31 - v); h[i] = Math.min(1, k / 3); }
  return { map: px(n, (i, x, y) => { const [c, r] = id(x, y), v = (128 + t[(c * 7 + r * 31) % 400] * 34 + (a[i] - .5) * 50) * (.5 + .5 * h[i]); return [v, v * .97, v * .92]; }), nor: normal(h, n, 1.6) }; }
export function wald() { const n = 512, h = new Float32Array(n * n), t = new Float32Array(n * n); // Baumkronen von oben
  for (let k = 0; k < 900; k++) { const x = rnd() * n | 0, y = rnd() * n | 0, r = 9 + rnd() * 13 | 0, v = rnd(); for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) { const d = Math.hypot(i, j) / r; if (d < 1) { const q = ((y + j + n) % n) * n + (x + i + n) % n, z = Math.sqrt(1 - d * d) * (.7 + .3 * v); if (z > h[q]) { h[q] = z; t[q] = v; } } } }
  const b = noise(n, 64, 2); return { map: px(n, i => { const v = .32 + h[i] * .6 + (b[i] - .5) * .35; return [(84 + t[i] * 34) * v, (104 + t[i] * 22) * v, 52 * v]; }), nor: normal(h.map((v, i) => v + b[i] * .12), n, 6) }; }
export function blattwerk() { return cv(256, 256, g => { for (let k = 0; k < 190; k++) { const w = rnd() * 6.3, r = Math.pow(rnd(), .6) * 102, x = 128 + Math.cos(w) * r, y = 128 + Math.sin(w) * r, v = .55 + k / 190 * .6; g.save(); g.translate(x, y); g.rotate(rnd() * 6.3); g.fillStyle = `rgb(${(92 + rnd() * 42) * v | 0},${(122 + rnd() * 26) * v | 0},${48 * v | 0})`; g.beginPath(); g.moveTo(-14, 0); g.quadraticCurveTo(0, -10, 14, 0); g.quadraticCurveTo(0, 10, -14, 0); g.fill(); g.restore(); } }); }
export function baumBild() { return cv(512, 256, g => { [[128, 0], [384, 1]].forEach(([cx, na]) => { g.fillStyle = '#46382b'; g.fillRect(cx - 5, 190, 10, 66); if (na) for (let y = 14; y < 236; y += 2) { const w = (y - 6) * .36 * (.7 + .3 * ((y % 26) / 26)); for (let i = 0; i < 9; i++) { const u = rnd() * 2 - 1, v = .5 + .5 * (.5 - u * .4) + rnd() * .25; g.fillStyle = `rgb(${44 * v | 0},${68 * v | 0},${42 * v | 0})`; g.beginPath(); g.ellipse(cx + u * w, y + Math.abs(u) * 9, 6, 3, u * .6, 0, 7); g.fill(); } } else for (let i = 0; i < 900; i++) { const a = rnd() * 6.3, r = Math.pow(rnd(), .55), x = cx + Math.cos(a) * r * 104, y = 108 + Math.sin(a) * r * 98, v = .5 + (1 - (y - 10) / 200) * .55 + rnd() * .25; g.fillStyle = `rgb(${98 * v | 0},${118 * v | 0},${50 * v | 0})`; g.beginPath(); g.ellipse(x, y, 9, 6, rnd() * 3, 0, 7); g.fill(); } }); }); }
export function himmelRund(sx, sy, sz) { // Morgenhimmel mit Wolken, Kugelprojektion
  const w = 1536, h = 768, n = 512, a = noise(n, 3, 7), l = Math.hypot(sx, sy, sz); sx /= l; sy /= l; sz /= l; const S = (x, y) => a[((y % n + n) % n | 0) * n + ((x % n + n) % n | 0)];
  return cv(w, h, g => { const im = g.createImageData(w, h), d = im.data; for (let y = 0; y < h; y++) { const th = (y + .5) / h * Math.PI, ho = Math.cos(th), si = Math.sin(th); for (let x = 0; x < w; x++) { const ph = (x + .5) / w * Math.PI * 2, dx = -Math.cos(ph) * si, dz = Math.sin(ph) * si, e = Math.max(0, ho), s = Math.max(0, dx * sx + ho * sy + dz * sz), k = Math.pow(1 - e, 3.2);
      let r = 72 + 160 * k, gg = 122 + 92 * k, b = 178 + 22 * k; const wa = Math.pow(s, 5) * k; r += wa * 46; gg += wa * 12; b -= wa * 50; const gl = Math.pow(s, 60) * 70 + Math.pow(s, 1200) * 900; r += gl; gg += gl * .9; b += gl * .7;
      if (ho > .012) { const q = 150 / (ho + .16), u = dx * q, v = dz * q, c1 = S(u, v), c2 = S(u + sx * 9, v + sz * 9); let c = Math.min(1, Math.max(0, (c1 - .5) * 5.2)) * Math.min(1, (ho - .012) * 9); const he = .8 + (c1 - c2) * 1.9 + Math.pow(s, 6) * .22; c *= .86; r += (255 * he - r) * c; gg += (240 * he - gg) * c; b += (226 * he - b) * c; }
      const o = (y * w + x) * 4; d[o] = r; d[o + 1] = gg; d[o + 2] = b; d[o + 3] = 255; } } g.putImageData(im, 0, 0); }); }
// Gerissene Scheibe, durchsichtiger Hintergrund
export function rissBild() { const c = cv(512, 512, q => { q.clearRect(0, 0, 512, 512); q.lineCap = 'round'; const zw = (x, y, a, l, w, k) => { const n = 5, P = [[x, y]]; for (let i = 1; i <= n; i++) { const b = a + Math.sin(i * 12.9 + k * 7.7) * .3, e = l / n * (.7 + .6 * Math.abs(Math.sin(i * 3.1 + k))); x += Math.cos(b) * e; y += Math.sin(b) * e; P.push([x, y]); } for (let i = 0; i < n; i++) { q.lineWidth = Math.max(1, w * (1 - i / n)); q.beginPath(); q.moveTo(...P[i]); q.lineTo(...P[i + 1]); q.stroke(); } if (w > 3) { zw(...P[2], a + .55, l * .45, w * .6, k + 1); zw(...P[3], a - .6, l * .3, w * .5, k + 2); } }; for (const [f, d] of [['rgba(20,40,44,.75)', 2.5], ['rgba(255,255,255,.95)', 0]]) { q.strokeStyle = f; q.save(); q.translate(d, d); for (let i = 0; i < 9; i++) { q.lineWidth = 4; zw(250, 262, i * .7 + .2, 130 + (i * 61) % 100, 5, i); } q.lineWidth = 2; for (const r of [34, 66]) { q.beginPath(); for (let i = 0; i <= 9; i++) { const a = i * .7 + .2; q.lineTo(250 + Math.cos(a) * r * (1 + (i % 3) * .1), 262 + Math.sin(a) * r); } q.stroke(); } q.restore(); } }); return tex(c); }
