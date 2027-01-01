// Tokoh utama channel: rambut keriting spiral, kaus garis, celana biru, sandal jepit hijau.
// Kanvas 600x900, telapak di y = 880. Jangan ubah warna/bentuknya antar film supaya tokohnya tetap sama.
import { bentuk, bulat, garis, elips, kotak, acak, TINTA, gelap, terang } from '../pena.js';
export const ukuran = [600, 900];
const ALIS = { senang: [-8, -8], biasa: [0, 0], kaget: [-14, -14], curiga: [14, -12], sedih: [-4, -4] };

export function gambar(g, o = {}) {
  const { kulit = '#dc9462', baju = '#1fae9a', celana = '#2f7fd6', kaki = '#6a4fb0', rambut = '#3d2c2b', wajah = 'biasa', tangan = 'turun', bicara = 0, lirik = 0, kedip = 0, langkah = null, arah = 1, depan = 0 } = o;
  // kaki ungu, sandal jepit dengan jari. langkah = fase jalan (radian, dari inti.js):
  // kaki bergantian melangkah ke arah jalan, kaki yang menapak bergerak mundur
  // relatif badan supaya tidak meluncur. depan=1 jalan mendekati kamera, depan=-1
  // menjauhi kamera: kaki yang melangkah ke depan lebih rendah dan sandalnya lebih
  // besar (perspektif), bergantian. Tanpa langkah, gambar sama seperti dulu.
  const sandal = (x, y, skala = 1) => {
    bentuk(g, elips(x, y, 66 * skala, 22 * skala), '#f3ece4', { garis: 9 });
    for (let i = -2; i <= 2; i++) bulat(g, x + i * 21 * skala, y - 14 * skala, 13 * skala, 16 * skala, kulit, 6);
    garis(g, [[x - 42 * skala, y - 8 * skala], [x, y - 36 * skala], [x + 42 * skala, y - 8 * skala]], TINTA, 24 * skala);
    garis(g, [[x - 42 * skala, y - 8 * skala], [x, y - 36 * skala], [x + 42 * skala, y - 8 * skala]], '#2fbf5a', 13 * skala);
  };
  if (langkah == null) {
    for (const s of [-1, 1]) {
      const x = 300 + s * 66;
      bentuk(g, kotak(x - 28, 745, 56, 100, 18), kaki, { kilau: false });
      sandal(x + s * 8, 862);
    }
  } else if (depan) {
    // urutkan: kaki yang sedang di belakang (lebih jauh dari kamera) digambar dulu
    const urut = [-1, 1].sort((a, b) => depan * Math.sin(langkah + (a > 0 ? 0 : Math.PI)) - depan * Math.sin(langkah + (b > 0 ? 0 : Math.PI)));
    for (const s of urut) {
      const p = langkah + (s > 0 ? 0 : Math.PI);
      const maju = Math.sin(p), angkat = Math.max(0, Math.cos(p)); // terangkat saat mengayun ke depan
      const fx = 300 + s * 58 + s * depan * maju * 16;
      const fy = 862 + depan * maju * 46 - angkat * 58; // kaki depan lebih rendah di gambar
      const pinggul = [300 + s * 50, 738], lutut = [(pinggul[0] + fx) / 2 + s * 6, 802 - angkat * 34 + depan * maju * 12];
      garis(g, [pinggul, lutut, [fx, fy - 16]], TINTA, 64);
      garis(g, [pinggul, lutut, [fx, fy - 16]], kaki, 45);
      sandal(fx, fy, 1 + depan * maju * 0.32); // sandal kaki depan lebih besar
    }
  } else {
    for (const s of [-arah, arah]) { // kaki jauh digambar dulu, kaki dekat menimpa
      const p = langkah + (s > 0 ? 0 : Math.PI);
      const ayun = Math.sin(p), angkat = Math.max(0, Math.cos(p)); // terangkat saat bergerak maju
      const fx = 300 + s * 58 + arah * ayun * 95, fy = 862 - angkat * 62;
      const pinggul = [300 + s * 50, 738], lutut = [(pinggul[0] + fx) / 2 + arah * (14 + angkat * 22), 802 - angkat * 26];
      garis(g, [pinggul, lutut, [fx, fy - 16]], TINTA, 64);
      garis(g, [pinggul, lutut, [fx, fy - 16]], kaki, 45);
      sandal(fx + arah * 10, fy);
    }
  }
  // celana pendek bergaris samping
  bentuk(g, [[205, 645], [300, 635], [395, 645], [418, 765], [322, 772], [300, 708], [278, 772], [182, 765]], celana, { halus: false, kilau: false });
  for (const s of [-1, 1]) garis(g, [[300 + s * 80, 662], [300 + s * 96, 756]], '#ffffff', 13);

  const belang = (c, b) => { for (let y = b.y0 + 34; y < b.y1; y += 66) { c.fillStyle = '#f4f7ee'; c.fillRect(b.x0 - 9, y, b.w + 18, 22); c.fillStyle = '#f6cf3c'; c.fillRect(b.x0 - 9, y + 36, b.w + 18, 9); } };
  const lengan = (s, pose) => {
    const bahu = [300 + s * 88, 505];
    // pose 'jalan': tangan berayun berlawanan dengan kaki di sisi yang sama.
    // Jalan kedalaman (depan): tangan yang mengayun ke depan turun, masuk ke
    // tengah, dan telapaknya membesar; yang ke belakang naik dan mengecil.
    const ayunT = pose === 'jalan' && langkah != null ? Math.sin(langkah + (s > 0 ? Math.PI : 0)) : 0;
    const ujung = pose === 'jalan' && depan
      ? [300 + s * 158 - s * depan * ayunT * 38, 650 + depan * ayunT * 54]
      : pose === 'jalan'
        ? [300 + s * 158 + arah * ayunT * 78, 650 - Math.max(0, ayunT * arah) * 14]
        : { turun: [300 + s * 165, 665], angkat: [300 + s * 225, 355], pinggang: [300 + s * 110, 640], pegang: [300 + s * 52, 590], tunjuk: [300 + s * 235, 505] }[pose] || [300 + s * 165, 665];
    const siku = pose === 'jalan' && depan
      ? [300 + s * 150 - s * depan * ayunT * 12, 578 + depan * ayunT * 16]
      : pose === 'jalan'
        ? [300 + s * 150 + arah * ayunT * 32, 578]
        : [300 + s * (pose === 'turun' ? 152 : 180), (bahu[1] + ujung[1]) / 2 + (pose === 'angkat' ? 70 : 25)];
    garis(g, [bahu, siku, ujung], TINTA, 70); garis(g, [bahu, siku, ujung], baju, 50);
    g.lineCap = 'butt'; g.setLineDash([16, 34]); g.strokeStyle = '#f4f7ee'; g.lineWidth = 50; g.beginPath(); g.moveTo(...bahu); g.quadraticCurveTo(...siku, ...ujung); g.stroke(); g.setLineDash([]);
    const skalaTangan = pose === 'jalan' && depan ? 1 + depan * ayunT * 0.18 : 1;
    bentuk(g, elips(ujung[0], ujung[1], 34 * skalaTangan, 34 * skalaTangan), kulit, { garis: 9 });
    if (pose === 'tunjuk') { garis(g, [ujung, [ujung[0] + s * 58, ujung[1] - 8]], TINTA, 34); garis(g, [ujung, [ujung[0] + s * 56, ujung[1] - 8]], kulit, 18); }
  };
  // leher dan badan
  bentuk(g, kotak(272, 440, 56, 50, 14), gelap(kulit, 0.18), { kilau: false });
  bentuk(g, [[222, 472], [300, 462], [378, 472], [408, 580], [400, 668], [300, 682], [200, 668], [192, 580]], baju, { detail: belang });
  const kiri = o.kiri || (tangan === 'pegang' || o.pegangHP ? 'pegang' : tangan === 'kaget' ? 'angkat' : tangan === 'jalan' ? 'jalan' : 'turun');
  const kanan = o.kanan || (tangan === 'kaget' ? 'angkat' : tangan);
  lengan(-1, kiri); lengan(1, kanan);
  if (o.pegangHP) {
    bentuk(g, kotak(218, 505, 92, 165, 18), '#34343f'); bentuk(g, kotak(228, 520, 72, 132, 9), '#15151d', { garis: 4, bayang: false });
    bentuk(g, elips(225, 600, 24, 30), kulit, { garis: 7 });
  }
  // telinga dan kepala
  for (const s of [-1, 1]) { bentuk(g, elips(300 + s * 170, 325, 36, 44), kulit); garis(g, [[300 + s * 162, 305], [300 + s * 188, 320], [300 + s * 170, 345]], gelap(kulit, 0.4), 8); }
  bentuk(g, [[140, 260], [200, 190], [300, 175], [400, 190], [460, 260], [455, 380], [390, 448], [300, 462], [210, 448], [145, 380]], kulit, { kilau: false });
  // rambut: tumpukan ikal, tiap ikal punya spiral
  const r = acak(7);
  const ikal = [];
  for (const [y, x0, x1, n] of [[82, 215, 385, 3], [130, 160, 440, 5], [185, 128, 472, 6], [232, 118, 482, 6]]) for (let i = 0; i < n; i++) ikal.push([x0 + (x1 - x0) * i / (n - 1) + (r() - 0.5) * 12, y + (r() - 0.5) * 10, 43 + r() * 6]);
  bentuk(g, [[105, 250], [115, 140], [200, 62], [300, 45], [400, 62], [485, 140], [495, 250], [430, 232], [300, 222], [170, 232]], rambut, { kilau: false, garis: 12 });
  if (o.gaya === 'pendek') ikal.length = 0;
  for (const [x, y, q] of ikal) {
    bulat(g, x, y, q, q * 0.95, rambut, 8);
    g.strokeStyle = terang(rambut, 0.3); g.lineWidth = 7; g.lineCap = 'round'; g.beginPath();
    for (let a = 0; a < 9; a += 0.4) { const k = q * 0.72 * (1 - a / 11), px = x + Math.cos(a + 2.6) * k, py = y + Math.sin(a + 2.6) * k; a ? g.lineTo(px, py) : g.moveTo(px, py); }
    g.stroke();
  }
  // mata besar berdekatan dan alis
  for (const s of [-1, 1]) {
    const x = 300 + s * 54;
    if (kedip > 0.5 || wajah === 'senang') garis(g, [[x - 30, 337], [x, wajah === 'senang' ? 308 : 348], [x + 30, 337]]);
    else {
      bulat(g, x, 332, 40, wajah === 'curiga' ? 25 : wajah === 'kaget' ? 48 : 43, '#fffdf8', 9);
      bulat(g, x + lirik * 17, 336, 16, 18, TINTA); bulat(g, x + lirik * 17 + 6, 329, 5, 5, '#fff');
    }
    const a = (ALIS[wajah] || [0, 0])[s < 0 ? 0 : 1];
    garis(g, [[x - 30, 272 + a * (s < 0 ? 1 : 0.3)], [x, 259 + a * 0.65], [x + 30, 272 + a * (s < 0 ? 0.3 : 1)]], TINTA, 13);
  }
  garis(g, [[293, 372], [307, 382], [297, 390]], gelap(kulit, 0.4), 7);
  if (bicara > 0.08 || wajah === 'kaget') bulat(g, 300, 418, wajah === 'kaget' ? 19 : 24, wajah === 'kaget' ? 25 : 7 + bicara * 22, '#7a2540', 9);
  else if (wajah === 'sedih') garis(g, [[272, 426], [300, 404], [328, 426]]);
  else garis(g, [[266, 410], [300, wajah === 'curiga' ? 414 : 440], [334, 410]]);
}
