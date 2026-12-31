// pena.js: alat gambar kartun di kanvas 2D. Semua aset dibuat dari sini.
export const TINTA = '#231a2b';
/** acak yang selalu sama untuk benih yang sama. JANGAN pakai Math.random di aset atau film. */
export const acak = (benih = 1) => { let a = benih >>> 0; return () => { a = (a + 0x6d2b79f5) >>> 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
export const campur = (a, b, k) => { const h = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)); const x = h(a), y = h(b); return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * k).toString(16).padStart(2, '0')).join(''); };
export const gelap = (c, k = 0.3) => campur(c, '#2a1450', k);   // bayangan condong ungu, bukan hitam
export const terang = (c, k = 0.3) => campur(c, '#fff4d6', k);  // cahaya condong kuning hangat

/** bentuk halus tertutup melewati titik-titik */
export function jalur(g, titik, halus = true) {
  const n = titik.length; g.beginPath();
  if (!halus) { titik.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); return; }
  const m = (i) => [(titik[i][0] + titik[(i + 1) % n][0]) / 2, (titik[i][1] + titik[(i + 1) % n][1]) / 2];
  g.moveTo(...m(n - 1)); for (let i = 0; i < n; i++) g.quadraticCurveTo(...titik[i], ...m(i)); g.closePath();
}
export const elips = (cx, cy, rx, ry, n = 24) => Array.from({ length: n }, (_, i) => [cx + rx * Math.cos((i / n) * 7 - 0) * 1, cy + ry * Math.sin((i / n) * 7)]).map((_, i) => [cx + rx * Math.cos((i / n) * Math.PI * 2), cy + ry * Math.sin((i / n) * Math.PI * 2)]);
export const kotak = (x, y, w, h, r = 20) => [[x + r, y], [x + w / 2, y], [x + w - r, y], [x + w, y], [x + w, y + r], [x + w, y + h / 2], [x + w, y + h - r], [x + w, y + h], [x + w - r, y + h], [x + w / 2, y + h], [x + r, y + h], [x, y + h], [x, y + h - r], [x, y + h / 2], [x, y + r], [x, y]];
export const gumpal = (cx, cy, rx, ry, r, n = 11, k = 0.18) => Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2, q = 1 + (r() - 0.5) * 2 * k; return [cx + Math.cos(a) * rx * q, cy + Math.sin(a) * ry * q]; });

/**
 * RESEP 5 LAPIS. Ini yang membuat aset terlihat "jadi", bukan clip-art polos.
 * 1 warna dasar (gradasi atas terang, bawah gelap)  2 bayangan di dalam bentuk
 * 3 pantulan cahaya  4 detail/tekstur di dalam bentuk  5 garis luar tebal
 */
export function bentuk(g, titik, warna, o = {}) {
  const xs = titik.map((p) => p[0]), ys = titik.map((p) => p[1]);
  const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys), w = x1 - x0, h = y1 - y0;
  const gr = g.createLinearGradient(x0, y0, x0 + w * 0.35, y1); gr.addColorStop(0, terang(warna, 0.18)); gr.addColorStop(0.55, warna); gr.addColorStop(1, gelap(warna, 0.28));
  jalur(g, titik, o.halus !== false); g.fillStyle = gr; g.fill();
  g.save(); g.clip();
  if (o.bayang !== false) { g.fillStyle = gelap(warna, 0.38); g.globalAlpha = 0.55; g.beginPath(); g.ellipse(x1 + w * 0.12, y1 + h * 0.02, w * 0.62, h * 0.72, 0, 0, 7); g.fill(); g.globalAlpha = 1; }
  if (o.kilau !== false) { g.strokeStyle = terang(warna, 0.55); g.lineWidth = Math.max(4, Math.min(w, h) * 0.07); g.lineCap = 'round'; g.globalAlpha = 0.8; g.beginPath(); g.ellipse(x0 + w * 0.5, y0 + h * 0.5, w * 0.36, h * 0.36, 0, Math.PI * 1.08, Math.PI * 1.38); g.stroke(); g.globalAlpha = 1; }
  if (o.detail) o.detail(g, { x0, y0, x1, y1, w, h });
  g.restore();
  if (o.garis !== 0) { jalur(g, titik, o.halus !== false); g.strokeStyle = TINTA; g.lineWidth = o.garis || 10; g.lineJoin = 'round'; g.stroke(); }
}
export function garis(g, titik, warna = TINTA, tebal = 10) {
  g.strokeStyle = warna; g.lineWidth = tebal; g.lineCap = g.lineJoin = 'round'; g.beginPath(); g.moveTo(...titik[0]);
  if (titik.length === 3) g.quadraticCurveTo(...titik[1], ...titik[2]); else titik.slice(1).forEach((p) => g.lineTo(...p)); g.stroke();
}
export function bulat(g, x, y, rx, ry, isi, tebal = 0) { g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, 7); if (isi) { g.fillStyle = isi; g.fill(); } if (tebal) { g.strokeStyle = TINTA; g.lineWidth = tebal; g.stroke(); } }
export function tulis(g, teks, x, y, ukuran, warna = '#fff', tepi = ukuran * 0.2) {
  g.font = `${ukuran}px Lilita`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
  if (tepi) { g.strokeStyle = TINTA; g.lineWidth = tepi; g.strokeText(teks, x, y); } g.fillStyle = warna; g.fillText(teks, x, y);
}
