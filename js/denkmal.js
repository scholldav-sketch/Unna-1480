// Bildhauerarbeiten am Kriegerdenkmal. Nach den Postkarten: Germania mit herabhängender Fahne und Zweig, Köpfe in runden Feldern, plastische Gruppen an den vier Sockelseiten
// Was die Gruppen genau zeigen, ist auf den Karten nicht sicher zu erkennen. Hier sind es Waffen und Fahnen, wie sie an solchen Denkmälern üblich waren
import * as T from 'three';
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
const PI = Math.PI, V = (x, y, z) => new T.Vector3(x, y, z), V2 = (x, y) => new T.Vector2(x, y), kl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), sm = (a, b, v) => { v = kl((v - a) / (b - a)); return v * v * (3 - 2 * v); };
// Fläche aus einer Formel, fein genug für Stein. f gibt [x, y, z, Helligkeit]
export const haut = (k, a, f) => { const P = [], C = [], I = []; for (let j = 0; j <= k; j++) for (let i = 0; i <= a; i++) { const [x, y, z, h = 1] = f(j / k, i / a); P.push(x, y, z); C.push(h, h, h); if (j < k && i < a) { const q = j * (a + 1) + i; I.push(q, q + 1, q + a + 2, q, q + a + 2, q + a + 1); } } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('color', new T.Float32BufferAttribute(C, 3)); g.setIndex(I); g.computeVertexNormals(); return g; };
// Röhrenfalten: breite Grate, schmale tiefe Täler
const falte = w => 1 - Math.pow(Math.abs(Math.cos(w)), 5);
const blatt = (l, b) => new T.SphereGeometry(1, 7, 5).scale(b, l, b * .28).translate(0, l * .9, 0);
// Zweig entlang einer Kurve mit gegenständigen Blättern
export function zweig(pts, r = .009, n = 9, l = .05) { const c = new T.CatmullRomCurve3(pts), L = [new T.TubeGeometry(c, 20, r, 6)], up = V(0, 1, 0); for (let i = 1; i <= n; i++) { const u = i / n, p = c.getPointAt(u), t = c.getTangentAt(u), s = V(0, 0, 1).cross(t).normalize(), ll = l * (1.15 - u * .5); for (const e of i === n ? [0] : [-1, 1]) L.push(blatt(ll, ll * .42).applyQuaternion(new T.Quaternion().setFromUnitVectors(up, t.clone().addScaledVector(s, e * .95).add(V(0, 0, i % 2 ? .25 : -.15)).normalize())).translate(p.x, p.y, p.z)); } return L; }
// Gewand, Mantel, Haar, Fahne und Zweig. kopf, rechts, links: Lage von Kopf und Händen in Figurenkoordinaten
export function gewand(kopf, rechts, links) { const L = [];
  // Untergewand, rechtes Knie drückt sich durch
  L.push(haut(46, 150, (t, u) => { const w = u * 2 * PI, tt = Math.pow(t, .85), d = Math.atan2(Math.sin(w + .42), Math.cos(w + .42)), knie = Math.exp(-d * d * 3.2) * Math.exp(-((t - .42) ** 2) * 16), ph = w * 9 + .9 * Math.sin(w * 2 + t * 1.6) + .35 * Math.sin(w * 5), f = falte(ph / 2), am = .034 * sm(.05, .5, t) * (1 - .8 * Math.exp(-d * d * 3.2) * (1 - sm(.55, .95, t))), R = .126 + .062 * sm(0, .2, t) + .025 * t + .085 * sm(.62, 1, t) + f * am + knie * .045, saum = .014 * f * sm(.9, 1, t); return [Math.sin(w) * R * 1.02 + .012 * Math.sin(t * 3), 1.08 - 1.07 * tt - saum, Math.cos(w) * R * .88 + .03 * sm(.7, 1, t) * Math.max(0, Math.cos(w)), .62 + .38 * f * (am > .004 ? 1 : 0) + .38 * (am > .004 ? 0 : 1)]; }));
  // Überwurf bis zur Hüfte, unten gezackt fallend
  L.push(haut(24, 140, (t, u) => { const w = u * 2 * PI, ph = w * 11 + .8 * Math.sin(w * 2 + 1), f = falte(ph / 2), a = .02 * sm(.15, .7, t), R = .134 + .052 * sm(0, .55, t) + .03 * sm(.55, 1, t) + f * a; return [Math.sin(w) * R * 1.05, 1.1 - t * (.3 + .05 * Math.sin(w * 2 + .6)) - .022 * f * sm(.8, 1, t), Math.cos(w) * R * .9, .66 + .34 * f]; }));
  // Mieder und Gürtel
  L.push(haut(5, 60, (t, u) => { const w = u * 2 * PI, e = Math.sin(t * PI); return [Math.sin(w) * (.131 + .012 * e), 1.06 + .05 * t, Math.cos(w) * (.112 + .012 * e), .8 + .2 * e]; }));
  // Mantel über beide Schultern, hinten bis zum Boden
  L.push(haut(40, 110, (t, u) => { const o = (u - .5) * 2, w = PI + o * (1.42 - .2 * sm(0, .3, t)), ph = u * 30 + .8 * Math.sin(u * 9 + t * 2), f = falte(ph / 2), a = .03 * sm(.06, .5, t) + .02 * t, R = .15 + .1 * sm(0, .12, t) + .1 * t + f * a, y = 1.49 - 1.47 * t + .03 * (1 - t) * (1 - o * o); return [Math.sin(w) * R * (1.02 - .12 * sm(.2, .8, t)), y - .03 * o * o * t, Math.cos(w) * R * .82 - .012, .6 + .4 * f]; }));
  // langes Haar, in Strähnen über Rücken und Schultern
  L.push(haut(26, 90, (t, u) => { const o = (u - .5) * 2, w = PI + o * 1.75, f = falte(u * 34 + Math.sin(t * 7 + u * 6) * .8), R = .083 + .03 * sm(0, .4, t) + .03 * t + .011 * f; return [kopf.x + Math.sin(w) * R * (1 - .18 * t), kopf.y + .09 - t * (.46 - .1 * Math.abs(o)) + .01 * f, kopf.z - .012 + Math.cos(w) * R * .95 - .035 * t, .58 + .42 * f]; }));
  // Lorbeerkranz im Haar
  for (const e of [-1, 1]) for (let i = 0; i < 9; i++) { const a = e * (.12 + i * .3), x = kopf.x + Math.sin(a) * .097, z = kopf.z + .008 + Math.cos(a) * .107, y = kopf.y + .147 - .028 * (1 - Math.cos(a)); for (const s of [0, 1]) L.push(blatt(.032, .0125).rotateZ(-e * (.9 - s * .75)).rotateX(.28).rotateY(a).translate(x, y - .008 + s * .006, z)); }
  // Fahne: Stange und Tuch, das in Falten an der Stange hängt und hinter die Schulter fällt
  const sx = links.x + .012, sz = links.z + .03; L.push(new T.CylinderGeometry(.0135, .016, 2.62, 10).translate(sx, 1.32, sz), new T.SphereGeometry(.026, 12, 8).translate(sx, 2.63, sz), new T.SphereGeometry(1, 10, 8).scale(.028, .085, .012).translate(sx, 2.73, sz));
  L.push(haut(54, 96, (t, u) => { const w = u * 2 * PI, auf = sm(0, .28, t), fa = falte(w * 3.5 + Math.sin(t * 4 + w) * .9), q = .016 + .085 * auf + .03 * sm(.3, .75, t) - .035 * sm(.8, 1, t), R = q * (.72 + .42 * fa), ende = .11 * Math.sin(w * 1.5 + 1) * sm(.75, 1, t); return [sx + .035 * auf + Math.sin(w) * R * .95 + .02 * Math.sin(t * 5), 2.56 - t * 1.72 + ende, sz - .075 * auf - .05 * sm(.3, 1, t) + Math.cos(w) * R * .8, .55 + .45 * fa]; }));
  // Vorgestreckte Rechte mit etwas Kurzem, Dunklem, Gebogenem (Karten 6763, 6915, 6922): hier ein knapper Lorbeerzweig
  const r = rechts, dunkel = g => { const n = g.attributes.position.count; g.setAttribute('color', new T.Float32BufferAttribute(new Float32Array(n * 3).fill(.3), 3)); return g; }; L.push(...zweig([V(r.x + .02, r.y - .03, r.z - .05), V(r.x, r.y - .005, r.z + .04), V(r.x - .01, r.y + .03, r.z + .13), V(r.x - .015, r.y + .1, r.z + .2)], .014, 9, .034).map(dunkel)); return L; }
// Verwitterter Stein: Körnung, Scharrierung, Poren, Regenspuren und Ruß, berechnet aus der Lage im Raum. Kommt ohne Bilddateien aus
export function steinhaut(m, { russ = .5, hieb = 1, streif = .5, tief = 1 } = {}) { const f = v => v.toFixed(3);
  m.onBeforeCompile = s => { s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vSt, vSn;').replace('#include <project_vertex>', '#include <project_vertex>\nvSt = (modelMatrix * vec4(transformed, 1.)).xyz; vSn = normalize(mat3(modelMatrix) * objectNormal);');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
varying vec3 vSt, vSn; float stH = 0., stF = 1.;
float sh(vec3 p){ p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
float sn(vec3 x){ vec3 i = floor(x), f = fract(x); f *= f * (3. - 2. * f); return mix(mix(mix(sh(i), sh(i + vec3(1,0,0)), f.x), mix(sh(i + vec3(0,1,0)), sh(i + vec3(1,1,0)), f.x), f.y), mix(mix(sh(i + vec3(0,0,1)), sh(i + vec3(1,0,1)), f.x), mix(sh(i + vec3(0,1,1)), sh(i + vec3(1,1,1)), f.x), f.y), f.z); }`)
      .replace('#include <color_fragment>', `#include <color_fragment>
{ vec3 n = normalize(vSn); float w = length(fwidth(vSt)), nah = 1. - smoothstep(.004, .02, w), mit = 1. - smoothstep(.03, .14, w); stF = nah;
  float a = sn(vSt * 2.3), b = sn(vSt * 7.1 + 9.), c = mix(.5, sn(vSt * 31.), mit), d = mix(.5, sn(vSt * 118.), nah);
  float pore = smoothstep(.74, .86, sn(vSt * 62.)) * nah, steil = 1. - smoothstep(.45, .8, abs(n.y));
  // Scharrierung: feine schräge Hiebe, nur auf stehenden Flächen und nur aus der Nähe
  float q = abs(n.x) > abs(n.z) ? vSt.z : vSt.x, h = sin((q * 1. + vSt.y * .22 + b * .012) * 300.) * nah * steil * smoothstep(.25, .6, a) * ${f(hieb)};
  // Regenfahnen laufen senkrecht herunter, unter Vorsprüngen sammelt sich Ruß
  float fa = sn(vec3(vSt.x * 17., vSt.y * .9, vSt.z * 17.)) * .65 + sn(vec3(vSt.x * 41., vSt.y * 1.7, vSt.z * 41.)) * .35 * mit + .175 * (1. - mit);
  float lauf = smoothstep(.5, .78, fa) * steil * smoothstep(.2, .7, a + .2);
  float oben = smoothstep(.5, .9, n.y), unten = smoothstep(.1, .75, -n.y);
  vec3 k = vec3(.74 + .3 * a + .2 * (b - .5) + .3 * (c - .5) + .26 * (d - .5) - .3 * pore + .05 * h);
  k *= mix(vec3(1.), vec3(1.05, .99, .92), b); k *= 1. - lauf * ${f(streif)}; k *= 1. - unten * ${f(russ)} * (.5 + .5 * b); k *= 1. - smoothstep(.52, .8, sn(vSt * 1.3 + 40.)) * ${f(russ)} * .5;
  k = mix(k, k * vec3(.86, .95, .78), oben * smoothstep(.45, .7, b) * .7); // Flechten und Moos oben
  diffuseColor.rgb *= k * 1.12; stH = ((c - .5) * .010 + (d - .5) * .0036 - pore * .0045 + h * .0011 + (b - .5) * .012) * ${f(tief)}; }`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
{ vec3 X = dFdx(vViewPosition), Y = dFdy(vViewPosition), R1 = cross(Y, normal), R2 = cross(normal, X); float e = dot(X, R1); vec3 g = sign(e) * (dFdx(stH) * R1 + dFdy(stH) * R2); normal = normalize(max(abs(e), 1e-9) * normal + g); }`); };
  const k = 'stein' + [russ, hieb, streif, tief]; m.customProgramCacheKey = () => k; return m; }
// Kopf einer Figur als flaches Relief: alles oberhalb des Halses ausschneiden und in der Tiefe stauchen
export function relief(g, K, art) { const y0 = K.y - .045, P = g.attributes.position, I = g.index, Q = [], nimm = (p, ix, alle) => { for (let i = 0; i < ix.count; i += 3) { const a = [ix.getX(i), ix.getX(i + 1), ix.getX(i + 2)]; if (alle || a.every(k => p.getY(k) > y0)) for (const k of a) Q.push(p.getX(k), p.getY(k), p.getZ(k)); } }, dazu = q => nimm(q.attributes.position, q.index, 1); nimm(P, I);
  const nK = Q.length;
  // Kopf geradeaus drehen: Die Nasenspitze liegt am weitesten von der Achse entfernt
  { let m = 0, w = 0; for (let i = 0; i < Q.length; i += 3) { const u = Q[i] - K.x, v = Q[i + 2] - K.z, h = Q[i + 1] - K.y, r = Math.hypot(u, v); if (h > .01 && h < .1 && r > m) { m = r; w = Math.atan2(u, v); } } const c = Math.cos(w), s = Math.sin(w); for (let i = 0; i < Q.length; i += 3) { const u = Q[i] - K.x, v = Q[i + 2] - K.z; Q[i] = K.x + u * c - v * s; Q[i + 2] = K.z + u * s + v * c; } relief.info = (relief.info || []).concat([[+w.toFixed(2), +m.toFixed(3), +Math.max(...Q.filter((_, i) => i % 3 === 1)).toFixed(3) - +K.y.toFixed(3)]]); }
  // Hals und drapierte Büste
  const rand = (t, w) => { const k = sm(.35, 1, t), R = .062 + .012 * t + .085 * k, f = falte(w * 4 + t * 3) * .01 * k; return [Math.sin(w) * (R * 1.25 + f), -.02 - .125 * t - .018 * k * Math.cos(w * 2), Math.cos(w) * (R * .8 + f)]; };
  dazu(haut(14, 44, (t, u) => { const [x, y, z] = rand(t, u * 2 * PI); return [K.x + x, K.y + y, K.z + z]; }));
  // Unterseite: wölbt sich vom Saum nach innen und steht auf einem runden Fuß
  dazu(haut(10, 44, (t, u) => { const w = u * 2 * PI, [x, y, z] = rand(1, w), c = Math.cos(t * PI / 2), q = .034; return [K.x + Math.sin(w) * q + (x - Math.sin(w) * q) * c, K.y + y + (-.188 - y) * Math.sin(t * PI / 2), K.z + Math.cos(w) * q + (z - Math.cos(w) * q) * c]; }));
  dazu(haut(4, 28, (t, u) => { const w = u * 2 * PI, [r, y] = [[.034, -.186], [.036, -.193], [.056, -.197], [.058, -.212], [0, -.212]][Math.round(t * 4)]; return [K.x + Math.sin(w) * r * 1.15, K.y + y, K.z + Math.cos(w) * r]; }));
  // Maße des Schädels oberhalb der Ohren, damit das Haar ihn ganz umschließt
  let top = 0, hB = 0, zv = -9, zh = 9; for (let i = 0; i < nK; i += 3) { const h = Q[i + 1] - K.y; top = Math.max(top, h); if (h > .1) { hB = Math.max(hB, Math.abs(Q[i] - K.x)); zv = Math.max(zv, Q[i + 2] - K.z); zh = Math.min(zh, Q[i + 2] - K.z); } } const hM = (zv + zh) / 2 - .004, hT = (zv - zh) / 2 + .01, hO = Math.max(.09, top - .1 + .022); hB += .008; relief.mass = [top, hB, hM, hT, hO];
  // Haupthaar in Strähnen, Gesicht bleibt frei
  dazu(haut(26, 84, (t, u) => { const w = u * 2 * PI, vorn = Math.pow(Math.max(0, Math.cos(w)), .8), tief = 1.95 - 1.05 * vorn, a = t * tief, f = falte(u * 38 + a * 2.4 + Math.sin(a * 5)); const r = 1 + .05 * f + (art % 2 ? .03 : .05) * Math.sin(a); return [K.x + Math.sin(w) * Math.sin(a) * hB * r, K.y + .1 + Math.cos(a) * hO * r, K.z + hM + Math.cos(w) * Math.sin(a) * hT * r]; }));
  // Bärte der Zeit: Backenbart, Vollbart oder nur Schnurrbart
  if (art !== 2) dazu(haut(20, 60, (t, u) => { const o = (u - .5) * 2, w = o * 1.5, f = falte(u * 30 + t * 4), l = art === 3 ? .06 : .035, kinn = art === 0 ? .55 + .45 * Math.abs(o) : 1; return [K.x + Math.sin(w) * (.071 + .012 * Math.sin(t * PI) + .004 * f) * (1 - .25 * t), K.y + .035 - .03 * Math.cos(o * 1.4) - t * (.05 + l * (1 - o * o)) * kinn, K.z + .012 + Math.cos(w) * (.088 + .016 * Math.sin(t * PI) + .004 * f) * (1 - .12 * t)]; }));
  for (const e of [-1, 1]) dazu(new T.SphereGeometry(1, 12, 8).scale(.027, .0095, .013).rotateZ(-e * .28).translate(K.x + e * .022, K.y + .026, K.z + .102));
  const o = new T.BufferGeometry(); o.setAttribute('position', new T.Float32BufferAttribute(Q, 3)); const m = mergeVertices(o, 1e-4); m.translate(-K.x, -K.y - .045, -K.z); m.scale(1, 1, .62); m.computeVertexNormals(); return m; }
// Adler mit ausgebreiteten Schwingen als Relief
const adler = (s, d = .03) => { const h = [[0, .5], [.055, .49], [.13, .455], [.07, .42], [.06, .36], [.13, .33], [.3, .47], [.47, .5], [.44, .4], [.5, .36], [.43, .29], [.47, .22], [.38, .19], [.39, .1], [.29, .11], [.27, .02], [.19, .07], [.13, .0], [.11, -.1], [.19, -.18], [.1, -.17], [.15, -.36], [.06, -.3], [0, -.42]], p = [...h, ...h.slice(1, -1).reverse().map(([x, y]) => [x === .13 && y === .455 ? -.06 : -x, y])]; return new T.ExtrudeGeometry(new T.Shape(p.map(([x, y]) => V2(x * s, y * s))), { depth: d, bevelThickness: d * .7, bevelSize: d * .5, bevelSegments: 2 }); };
// Waffengruppe vor einer Sockelseite. Ursprung: Mitte auf der Stufe, +z nach außen
export function trophaee(b, i, f, f2) { const g = (q, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, c = f) => b.farbe(c).geo('stein16', q, x, y, z, rx, ry, rz), lathe = (p, n = 20) => new T.LatheGeometry(p.map(q => V2(...q)), n), fl = (q, ...a) => { q.deleteAttribute('color'); q.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(q.attributes.position.count * 2), 2)); return g(q, ...a); };
  // gekreuzte Fahnen und Lanzen im Hintergrund
  for (const e of [-1, 1]) { const nei = -e * .62; g(new T.CylinderGeometry(.022, .026, 1.75, 8), e * .34, .68, -.02, -.1, 0, nei).geo('stein16', new T.SphereGeometry(1, 8, 6).scale(.045, .12, .02), e * .87, 1.44, -.1, -.1, 0, nei); fl(haut(22, 54, (t, u) => { const w = u * 2 * PI, fa = falte(w * 2.5 + Math.sin(t * 5) * .8), q = .03 + .15 * sm(0, .35, t) - .05 * sm(.8, 1, t), R = q * (.7 + .45 * fa); return [e * (.74 - t * .2) + Math.sin(w) * R * 1.1, 1.26 - t * 1.02 + .05 * Math.sin(w * 2) * t, -.06 + .05 * t + Math.cos(w) * R * .75]; }), 0, 0, 0, 0, 0, 0, f2); g(new T.CylinderGeometry(.015, .015, 1.5, 7), e * .18, .74, .0, -.08, 0, -e * .22); g(new T.ConeGeometry(.035, .16, 6), e * .345, 1.5, -.06, -.08, 0, -e * .22); }
  // Schild mit Adler, angelehnt
  { const al = b.m.clone(); b.m.multiply(new T.Matrix4().makeRotationX(-.24).setPosition(0, .5, .26)); g(new T.SphereGeometry(1, 30, 18).scale(.36, .46, .1)).geo('stein16', new T.TorusGeometry(.5, .035, 8, 40).scale(.74, .94, 1), 0, 0, .0).geo('stein16', adler(.56), 0, -.01, .085, 0, 0, 0); b.m.copy(al); }
  // Helm mit Busch auf dem Schildrand
  g(lathe([[.19, 0], [.205, .02], [.19, .05], [.185, .13], [.15, .22], [.085, .275], [0, .29]], 24).scale(.9, 1, 1.12), 0, .95, .1, -.08).geo('stein16', new T.TorusGeometry(.2, .045, 9, 24, PI * 1.05).scale(.5, 1, 1).rotateY(PI / 2), 0, 1.06, .08, .1).geo('stein16', new T.SphereGeometry(1, 14, 8, 0, PI * 2, 0, PI / 2).scale(.15, .05, .13), 0, .955, .24, .35); for (const e of [-1, 1]) g(new T.SphereGeometry(1, 10, 8).scale(.03, .11, .07), e * .165, .9, .13);
  // abwechselnd Kanonenrohr mit Kugeln oder Trommel mit Schwertern
  const e = i % 2 ? 1 : -1; g(lathe([[0, 0], [.05, .0], [.06, .04], [.035, .07], [.1, .1], [.115, .14], [.105, .2], [.1, .42], [.108, .44], [.108, .48], [.09, .5], [.075, .86], [.095, .9], [.095, .95], [.05, .95], [.045, .85]], 18), e * .5, .14, .0, 1.35, e * .5, 0); for (const [u, v, w] of [[0, 0, 0], [.17, 0, .02], [.085, .0, .15], [.085, .125, .055]]) g(new T.SphereGeometry(.082, 14, 10), e * (.34 + u), .08 + v, .52 + w - u * .4);
  g(new T.CylinderGeometry(.2, .2, .24, 26), -e * .56, .2, .24, 1.15, -e * .5, 0, f2); for (const h of [-.12, .12]) { const q = new T.TorusGeometry(.2, .022, 8, 28).rotateX(PI / 2).translate(0, h, 0); g(q, -e * .56, .2, .24, 1.15, -e * .5, 0); } for (let k = 0; k < 8; k++) { const a = k * PI / 4; g(new T.CylinderGeometry(.008, .008, .25, 5).rotateZ(k % 2 ? .3 : -.3).translate(0, 0, .205).rotateY(a), -e * .56, .2, .24, 1.15, -e * .5, 0); }
  for (const s of [-1, 1]) { g(new T.BoxGeometry(.05, .8, .016), s * .1, .07, .56, 1.45, 0, s * .95).geo('stein16', new T.BoxGeometry(.2, .03, .035), s * .33, .09, .36 - .0, 1.45, 0, s * .95); }
  for (const s of [-1, 1]) for (const q of zweig([V(0, .03, .62), V(s * .2, .05, .62), V(s * .42, .12, .52), V(s * .6, .28, .38)], .012, 8, .07)) fl(q.index ? q : q); }

// Brunnenteil des Denkmals: vier halbrunde Schalen zwischen Eckpfeilern (Karte 6915), Wasser darin und ein flaches Becken im Gitter
export function schalen(b, hl, dk, st) {
  const S = 'stein16', R = (w, k) => { let a = ((w % (PI / 2)) + PI / 2) % (PI / 2); if (a > PI / 4) a -= PI / 2; const d = 1.05 * k, r = 1.37 * k; return d * Math.cos(a) + Math.sqrt(Math.max(0, r * r - d * d * Math.sin(a) ** 2)); };
  const ring = (P, f, mat = S) => b.farbe(f).geo(mat, haut(P.length - 1, 128, (t, u) => { const [k, y] = P[Math.round(t * (P.length - 1))], w = u * 2 * PI, r = R(w, k); return [Math.sin(w) * r, y, Math.cos(w) * r]; }), 0, 0, 0);
  ring([[.84, .5], [.84, .78], [.8, .84], [.74, .9]], st); ring([[.74, .9], [.7, 1], [.69, 1.3], [.71, 1.5], [.76, 1.68], [.84, 1.86], [.93, 2.04], [.97, 2.2]], dk); ring([[.97, 2.2], [1.01, 2.23], [1.01, 2.31], [1.05, 2.36], [1.05, 2.45], [1.02, 2.5], [.95, 2.5], [.93, 2.47], [.92, 2.3]], hl); ring([[.925, 2.41], [.4, 2.41]], '#ffffff', 'wasser');
  for (let i = 0; i < 4; i++) { const a = i * PI / 2, al = b.m.clone(), t = (x, y, z) => b.m.multiply(new T.Matrix4().makeTranslation(x, y, z)); b.m.multiply(new T.Matrix4().makeRotationY(a + PI / 4)); // Eckpfeiler
    b.farbe(st).k(S, .5, .4, .5, 0, .7, 1.45).farbe(hl).k(S, .56, .07, .56, 0, .93, 1.45).farbe(st).k(S, .36, 1.2, .4, 0, 1.55, 1.42).farbe(hl).k(S, .46, .09, .52, 0, 2.17, 1.45).k(S, .54, .1, .62, 0, 2.27, 1.47).k(S, .6, .17, .7, 0, 2.42, 1.47); b.m.copy(al);
    b.m.multiply(new T.Matrix4().makeRotationY(a)); // Speier unter dem Rand, der Strahl fällt ins untere Becken
    b.farbe(hl).geo(S, new T.SphereGeometry(.13, 16, 12).scale(1, 1.1, .7), 0, 2.16, 2.34).geo(S, new T.TorusGeometry(.13, .035, 8, 18), 0, 2.16, 2.32); for (const q of [-1, 1]) b.geo(S, new T.SphereGeometry(.03, 8, 6), q * .05, 2.2, 2.43); b.farbe('#4a4340').geo('bronze', new T.CylinderGeometry(.022, .026, .14, 10).rotateX(PI / 2), 0, 2.11, 2.48); b.m.copy(al); }
  b.farbe(st).geo(S, haut(5, 64, (t, u) => { const w = u * 2 * PI, [r, y] = [[3.42, .5], [3.42, .7], [3.38, .74], [3.22, .74], [3.18, .7], [3.18, .5]][Math.round(t * 5)]; return [Math.sin(w) * r, y, Math.cos(w) * r]; }), 0, 0, 0).farbe('#ffffff').geo('wasser', new T.CircleGeometry(3.2, 64), 0, .66, 0, -PI / 2);
}
// Strahlen und Ringe im unteren Becken, bewegt über die Uhr im Stoff
export function strahlen(x, y, z, ry) { const G = new T.Group(), uhr = { value: 0 }; G.position.set(x, y, z); G.rotation.y = ry;
  const fl = 1.37, kurve = t => { const s = t * .54; return [0, 2.11 - 4.9 * s * s, 2.55 + .62 * s]; };
  const g = haut(26, 10, (t, u) => { const [, h, v] = kurve(t), w = u * 2 * PI, r = .016 + .016 * t; return [Math.sin(w) * r, h, v + Math.cos(w) * r]; }); g.deleteAttribute('color');
  const m = new T.ShaderMaterial({ transparent: true, depthWrite: false, side: 2, uniforms: { uhr, hell: { value: 1 } }, vertexShader: 'varying vec3 p; void main(){ p = position; vec3 q = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(q, 1.); }', fragmentShader: 'uniform float uhr, hell; varying vec3 p; float h(vec2 a){ return fract(sin(dot(a, vec2(12.9, 78.2))) * 43758.5); } float n(vec2 a){ vec2 i = floor(a), f = fract(a); f *= f * (3. - 2. * f); return mix(mix(h(i), h(i + vec2(1., 0.)), f.x), mix(h(i + vec2(0., 1.)), h(i + 1.), f.x), f.y); } void main(){ float a = n(vec2(p.x * 60., p.y * 9. + uhr * 22.)); gl_FragColor = vec4(vec3(.74, .82, .86) * (.75 + .5 * a) * hell, .34 + .4 * a); }' });
  const r = new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { uhr, hell: { value: 1 } }, vertexShader: 'varying vec2 v; void main(){ v = uv * 2. - 1.; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: 'uniform float uhr; varying vec2 v; void main(){ float d = length(v); float w = pow(.5 + .5 * sin(d * 26. - uhr * 9.), 4.) * (1. - smoothstep(.25, 1., d)); gl_FragColor = vec4(vec3(.82, .88, .9), .38 * w + .5 * (1. - smoothstep(0., .16, d))); }' });
  for (let i = 0; i < 4; i++) { const a = i * PI / 2, s = new T.Mesh(g, m), q = new T.Mesh(new T.PlaneGeometry(.9, .9).rotateX(-PI / 2), r), [, , v] = kurve(1); s.rotation.y = a; q.position.set(Math.sin(a) * v, .668, Math.cos(a) * v); G.add(s, q); }
  G.userData.uhr = uhr; return G; }
