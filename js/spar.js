// Speicher sparen auf dem Handy: Safari beendet die Seite, wenn sie zu viel belegt.
// Netze schmaler ablegen, danach nur noch auf der Grafikkarte halten; Bilder nach dem Hochladen freigeben.
import * as T from 'three';
const H = T.DataUtils.toHalfFloat, weg = function () { this.array = null; }, neu = new WeakMap(), fertig = new WeakSet(), kugel = new T.Sphere(new T.Vector3(0, 1, 0), 2.5);
export const SPAR = matchMedia('(pointer:coarse)').matches && !globalThis.UNNA_TEST;
function schmal(n, a) {
  if (a.isInterleavedBufferAttribute || a.isInstancedBufferAttribute || !a.array) return a; if (neu.has(a)) return neu.get(a); let r = a; const c = a.count, k = a.itemSize;
  if (n === 'normal' && a.array instanceof Float32Array) { const o = new Int8Array(c * 4); for (let i = 0; i < c; i++) { const x = a.getX(i), y = a.getY(i), z = a.getZ(i), q = 127 / (Math.hypot(x, y, z) || 1); o[i * 4] = Math.round(x * q); o[i * 4 + 1] = Math.round(y * q); o[i * 4 + 2] = Math.round(z * q); } r = new T.BufferAttribute(o, 4, true); }
  else if (n === 'color' && k === 3 && a.array instanceof Float32Array) { const o = new Uint16Array(c * 4), eins = H(1); for (let i = 0; i < c; i++) { o[i * 4] = H(a.getX(i)); o[i * 4 + 1] = H(a.getY(i)); o[i * 4 + 2] = H(a.getZ(i)); o[i * 4 + 3] = eins; } r = new T.Float16BufferAttribute(o, 4); }
  else if (n === 'uv' && a.array instanceof Float32Array) { let ok = 1; for (let i = 0; ok && i < a.array.length; i++) if (!(a.array[i] >= 0 && a.array[i] <= 1)) ok = 0; if (ok) { const o = new Uint16Array(c * 2); for (let i = 0; i < c; i++) { o[i * 2] = Math.round(a.getX(i) * 65535); o[i * 2 + 1] = Math.round(a.getY(i) * 65535); } r = new T.BufferAttribute(o, 2, true); } }
  else if (n === 'skinIndex' && !(a.array instanceof Uint8Array)) { let m = 0; for (let i = 0; i < a.array.length; i++) if (a.array[i] > m) m = a.array[i]; if (m < 256) r = new T.BufferAttribute(Uint8Array.from(a.array), 4); }
  else if (n === 'skinWeight' && a.array instanceof Float32Array) { const o = new Uint16Array(c * 4); for (let i = 0; i < c; i++) { const w = [a.getX(i), a.getY(i), a.getZ(i), a.getW(i)], s = w[0] + w[1] + w[2] + w[3] || 1; for (let j = 0; j < 4; j++) o[i * 4 + j] = Math.round(w[j] / s * 65535); } r = new T.BufferAttribute(o, 4, true); }
  neu.set(a, r); return r;
}
// Gleiche Eckpunkte zusammenlegen: Verbundene Kleidungsteile speichern jeden Punkt sonst bis zu sechsmal
function schweissen(g) {
  const n = g.attributes.position.count, L = Object.keys(g.attributes).map(k => g.attributes[k]); if (n < 60 || n > 200000 || L.some(a => !a.array || a.isInterleavedBufferAttribute)) return;
  const W = L.map(a => { const b = a.array.BYTES_PER_ELEMENT * a.itemSize; return b % 4 ? null : [new Uint32Array(a.array.buffer, a.array.byteOffset, n * b / 4), b / 4]; }); if (W.includes(null)) return;
  let M = 1; while (M < n * 2) M *= 2; const T1 = new Int32Array(M).fill(-1), wo = new Uint32Array(n), alt = new Uint32Array(n); let k = 0;
  for (let i = 0; i < n; i++) { let h = 2166136261; for (const [w, b] of W) for (let j = i * b, e = j + b; j < e; j++) h = Math.imul(h ^ w[j], 16777619) ^ h >>> 13; let p = (h >>> 0) & M - 1; for (; ;) { const q = T1[p]; if (q < 0) { T1[p] = k; alt[k] = i; wo[i] = k++; break; } const o = alt[q]; let ok = 1; for (const [w, b] of W) { for (let j = 0; j < b; j++) if (w[o * b + j] !== w[i * b + j]) { ok = 0; break; } if (!ok) break; } if (ok) { wo[i] = q; break; } p = p + 1 & M - 1; } }
  if (k > n * .8) return; for (const m in g.attributes) { const a = g.attributes[m], s = a.itemSize, o = new a.array.constructor(k * s); for (let i = 0; i < k; i++) for (let j = 0; j < s; j++) o[i * s + j] = a.array[alt[i] * s + j]; const r = a.isFloat16BufferAttribute ? new T.Float16BufferAttribute(o, s) : new T.BufferAttribute(o, s, a.normalized); g.setAttribute(m, r); r.onUpload(weg); }
  g.setIndex(new T.BufferAttribute(k < 65536 ? Uint16Array.from(wo) : wo, 1));
}
// Nach dem Aufbau: alle Netze einer Figurengruppe verkleinern und nach dem Hochladen aus dem Arbeitsspeicher nehmen
export function schlank(gruppen) {
  for (const G of gruppen) G.traverse(m => {
    if (!(m.isMesh) || !m.geometry) return; const g = m.geometry; if (m.isSkinnedMesh) { m.frustumCulled = false; m.boundingSphere = kugel; } if (fertig.has(g)) return; fertig.add(g);
    if (!g.boundingSphere) g.computeBoundingSphere(); if (Object.keys(g.morphAttributes).length || g.userData.fest) return;
    for (const n in g.attributes) { const a = g.attributes[n]; if (a.usage && a.usage !== T.StaticDrawUsage) return; }
    for (const n in g.attributes) { const r = schmal(n, g.attributes[n]); if (r !== g.attributes[n]) g.setAttribute(n, r); if (!r.isInterleavedBufferAttribute) r.onUpload(weg); }
    if (!g.index) schweissen(g);
    if (g.index) { if (g.index.array instanceof Uint32Array && g.attributes.position.count < 65536) { let r = neu.get(g.index); if (!r) neu.set(g.index, r = new T.BufferAttribute(Uint16Array.from(g.index.array), 1)); g.setIndex(r); } g.index.onUpload(weg); }
  });
}
// Bilder und Leinwände, die schon auf der Grafikkarte liegen, im Arbeitsspeicher freigeben
export function bilderFrei(ren, sz) {
  const Q = new Map(); sz.traverse(k => { for (const m of [].concat(k.material || [])) for (const n in m) { const t = m[n]; if (!t?.isTexture || !t.source?.data || t.isDataTexture || t.isRenderTargetTexture || t.isCubeTexture) continue; const q = ren.properties.get(t), da = q.__webglTexture && q.__version === t.version; Q.set(t.source, (Q.get(t.source) ?? true) && !!da); } });
  let n = 0; for (const [s, da] of Q) { const d = s.data; if (!da || d.weg) continue; const w = d.width, h = d.height; if (!w) continue; if (d instanceof HTMLCanvasElement) { d.width = d.height = 0; } else if (!(d instanceof HTMLImageElement)) continue; s.data = { width: w, height: h, weg: 1 }; n++; } return n;
}
