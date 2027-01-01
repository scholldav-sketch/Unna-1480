// Zusätzliche Stände um 1480. Wolle, Flachs, Garn und Eisen mussten laut Akziseordnung zur Stadtwaage, sie wurden also hier gehandelt. Anordnung und Aussehen sind ergänzt
import * as T from 'three';
import { sackOffen, sackM, krug } from './ware.js';
const PI = Math.PI;
export const GATTER = { x: 12.6, z: -6.6, w: .12, l: 2.5, t: 1.9 };
export const STAENDE = { wolle: [13.4, 1.2, -PI / 2 + .06], eisen: [13.1, 6.1, -PI / 2 - .05], salz: [12.6, 11.2, -PI / 2 + .1] };
const haufen = (z, r, h, n = 22) => { const g = new T.SphereGeometry(r, n, 12, 0, PI * 2, 0, PI / 2), P = g.attributes.position, ph = z() * 9; for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i), q = P.getZ(i), k = 1 + .09 * Math.sin(x * 38 + ph) * Math.cos(q * 33 + ph) + .05 * Math.sin(y * 60 + x * 21); P.setXYZ(i, x * k, y * h / r * (.9 + .1 * k), q * k); } g.computeVertexNormals(); return g; };
export function bestuecken(b, art, z) { const y = .892, w = a => a[z() * a.length | 0];
  if (art === 'wolle') {
    for (const [x, q, r, h] of [[-1.05, .36, .24, .3], [-.58, .5, .2, .24], [-.72, .18, .17, .2]]) b.farbe(w(['#efe7d3', '#e2d6bc', '#cbbfa8'])).geo('woll', haufen(z, r, h), x, y, q);
    // Flachs: gehechelte Strähnen, in der Mitte gebunden. Garn: gedrehte Stränge
    for (let i = 0; i < 6; i++) { const x = -.2 + i * .15, r = (z() - .5) * .12; for (let k = 0; k < 7; k++) b.farbe(w(['#cdb884', '#bfa873', '#d9c795'])).geo('stroh', new T.CylinderGeometry(.006, .014, .62, 5).rotateX(PI / 2), x + (k - 3) * .011, y + .02 + (k % 3) * .012, .42, 0, r + (k - 3) * .02); b.farbe('#8f7d52').geo('tuch', new T.TorusGeometry(.036, .007, 5, 14), x, y + .03, .4, 0, r); }
    for (let i = 0; i < 10; i++) b.farbe(w(['#e6dcc4', '#d9cba9', '#8a3a33', '#3f5a78', '#b58a3c'])).geo('woll', new T.TorusGeometry(.062, .024, 7, 18).scale(1, 1.35, 1).rotateX(-PI / 2 + .12), .82 + (i % 4) * .15, y + .022 + (i / 4 | 0) * .036, .28 + (i % 2) * .26, 0, z() * 6);
    for (const [x, q] of [[-1.75, .45], [-1.7, -.35]]) b.farbe('#c9bd9d').geo('tuch', haufen(z, .34, .62), x, 0, q).farbe('#efe7d3').geo('woll', haufen(z, .25, .16), x, .56, q);
  } else if (art === 'eisen') {
    for (let i = 0; i < 9; i++) b.farbe('#8a847c').k('zinn', .03, .022, .78, -1.2 + i * .045, y + .012 + (i % 3) * .022, .42, 0, (z() - .5) * .06);
    for (let i = 0; i < 9; i++) b.farbe('#948e86').geo('zinn', new T.TorusGeometry(.052, .011, 6, 16, 4.6).scale(1, 1.15, .6).rotateX(PI / 2), -.62 + (i % 3) * .14, y + .01 + (i % 2) * .012, .2 + (i / 3 | 0) * .17, 0, z() * 6);
    for (let i = 0; i < 4; i++) { const x = -.05 + i * .17; b.farbe('#8b8780').geo('zinn', new T.TorusGeometry(.13, .009, 5, 18, 3.3).scale(1, 1, .5).rotateX(PI / 2), x, y + .012, .32, 0, .3 + i * .1).farbe('#9a7a56').z('eiche', .014, .13, x - .13, y + .016, .5, .014, 7, PI / 2); }
    for (let i = 0; i < 6; i++) { const x = .72 + i * .075; b.farbe('#a8a49c').k('zinn', .018, .004, .17, x, y + .01, .3).farbe(w(['#6b4a30', '#4a3424', '#7d5a3a'])).k('eiche', .022, .018, .1, x, y + .012, .435); }
    for (const [x, q, r] of [[.85, .66, .12], [1.14, .6, .15]]) b.farbe('#6a6660').geo('zinn', new T.LatheGeometry([[0, 0], [.7, .03], [1, .4], [.95, .95], [1.05, 1], [.9, 1], [.88, .5], [0, .12]].map(p => new T.Vector2(p[0] * r, p[1] * r * 1.25)), 20), x, y, q);
    b.farbe('#8f8a82'); for (let i = 0; i < 46; i++) b.k('zinn', .005, .005, .055, .42 + (z() - .5) * .16, y + .006 + z() * .025, .62 + (z() - .5) * .14, (z() - .5) * .8, z() * 6);
  } else {
    // Salz in offenen Säcken und Mulden, Schaufel, Maß und Handwaage
    for (const [x, q] of [[-1.72, .1], [-1.7, .75], [1.75, .2]]) sackOffen(b, x, q, z() * 6, '#f4f2ec', z);
    for (const [x, r] of [[-.85, .27], [-.1, .24]]) { b.farbe('#a58a68').geo('bretter', new T.LatheGeometry([[0, .02], [.72, .02], [1, .42], [.94, .42], [.68, .1], [0, .1]].map(p => new T.Vector2(p[0] * r, p[1] * r)), 22), x, y, .42).farbe('#f6f4ee').geo('putz', haufen(z, r * .82, .12), x, y + .07, .42); }
    b.farbe('#9a7a56').k('eiche', .06, .012, .16, -.06, y + .2, .46, .3, .7).z('eiche', .011, .2, .05, y + .26, .56, .011, 7, 1.1, -.5); for (const [x, r, h] of [[.45, .07, .1], [.63, .055, .08], [.78, .042, .06]]) b.farbe('#a58a68').geo('bretter', new T.LatheGeometry([[0, 0], [r, 0], [r, h], [r * .88, h], [r * .88, .015], [0, .015]].map(p => new T.Vector2(...p)), 18), x, y, .3);
    b.farbe('#5f5b55').z('eisen', .008, .36, 1.05, y + .4, .5, .008, 6, 0, PI / 2).z('eisen', .005, .14, 1.05, y + .47, .5, .005, 5); for (const s of [-1, 1]) { for (const q of [-1, 1]) b.geo('eisen', new T.TubeGeometry(new T.LineCurve3(new T.Vector3(1.05 + s * .17, y + .4, .5), new T.Vector3(1.05 + s * .17 + q * .05, y + .2, .5)), 1, .002, 4)); b.farbe('#b0894a').geo('zinn', new T.CylinderGeometry(.06, .045, .014, 16), 1.05 + s * .17, y + .2, .5).farbe('#5f5b55'); } b.k('eisen', .012, .54, .012, 1.05, y + .27, .62).k('eisen', .012, .012, .14, 1.05, y + .54, .56);
  }
  b.farbe(); }
// Viehgatter: Hürden aus Stangen, Stroh auf dem Boden, Wassertrog
export function gatter(b, z, hindernis) { const { x, z: q, w, l, t } = GATTER, HO = ['#b9a48a', '#a38d74', '#8f7a63'], f = a => a[z() * a.length | 0]; b.hang(x, q, w, l, t); const seite = (ax, az, cx, cz) => { const L = Math.hypot(cx - ax, cz - az), r = Math.atan2(-(cz - az), cx - ax), n = Math.round(L / 1.25); for (let i = 0; i <= n; i++) b.farbe(f(HO)).z('eiche', .045, 1.35, ax + (cx - ax) * i / n, .6, az + (cz - az) * i / n, .036, 8, (z() - .5) * .08, (z() - .5) * .08); for (let k = 0; k < 4; k++) b.farbe(f(HO)).geo('eiche', new T.CylinderGeometry(.022, .032, L + .24, 7).rotateZ(PI / 2), (ax + cx) / 2, .24 + k * .25 + (z() - .5) * .03, (az + cz) / 2, 0, r, (z() - .5) * .025); for (let i = 0; i <= L / .5; i++) { const u = i * .5 / L; if (u > 1) break; const p = [x + Math.cos(w) * (ax + (cx - ax) * u) + Math.sin(w) * (az + (cz - az) * u), q - Math.sin(w) * (ax + (cx - ax) * u) + Math.cos(w) * (az + (cz - az) * u)]; hindernis.push([...p, .3]); } };
  seite(-l, -t, l, -t); seite(l, -t, l, t); seite(l, t, -l, t); seite(-l, t, -l, -t);
  for (let i = 0; i < 420; i++) b.farbe(f(['#b8a062', '#a08a50', '#c9b57a', '#8a7745'])).k('stroh', .16 + z() * .2, .006, .008, (z() - .5) * 2 * (l - .2), .012 + z() * .035, (z() - .5) * 2 * (t - .2), (z() - .5) * .14, z() * 6, (z() - .5) * .14);
  b.farbe('#8f7a63').k('bretter', 1.2, .04, .34, .9, .12, -t + .36); for (const s of [-1, 1]) b.k('bretter', 1.2, .22, .035, .9, .2, -t + .36 + s * .18).k('bretter', .035, .22, .36, .9 + s * .6, .2, -t + .36); b.farbe('#6d8288').k('wasser', 1.14, .01, .32, .9, .25, -t + .36).farbe(); }
export const imGatter = (x, z, r = .45) => { const { x: a, z: c, w, l, t } = GATTER, dx = x - a, dz = z - c, u = dx * Math.cos(w) - dz * Math.sin(w), v = dx * Math.sin(w) + dz * Math.cos(w); return Math.abs(u) < l - r && Math.abs(v) < t - r - (u > .1 && v < 0 ? .25 : 0); };
