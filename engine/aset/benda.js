// Contoh properti: HP raksasa dan balon ikon. Salin pola ini untuk benda baru.
import { bentuk, bulat, garis, kotak, elips, tulis, TINTA } from '../pena.js';

export const hp = {
  ukuran: [500, 900],
  gambar(g, { layar = 'baterai', persen = 20, panas = 0 } = {}) {
    bentuk(g, kotak(70, 30, 360, 840, 60), '#3d3d5c', { garis: 14 });
    bentuk(g, kotak(96, 76, 308, 748, 30), panas > 0.5 ? '#ff7a4d' : '#dff3ff', { garis: 7, bayang: false, kilau: false });
    bentuk(g, kotak(190, 90, 120, 30, 15), '#23233a', { garis: 0 });
    if (layar === 'baterai') {
      bentuk(g, kotak(165, 300, 170, 300, 24), '#ffffff'); bentuk(g, kotak(215, 268, 70, 36, 10), '#ffffff');
      const t = 270 * Math.max(0.05, persen / 100); bentuk(g, kotak(180, 585 - t, 140, t, 10), persen < 30 ? '#ff5a5f' : '#3ccf6e', { garis: 0 });
      tulis(g, Math.round(persen) + '%', 250, 690, 88);
    }
    if (panas > 0.5) for (const s of [-1, 0, 1]) garis(g, [[250 + s * 90, 240], [215 + s * 90, 185], [250 + s * 90, 140]], '#fff', 16);
  },
};
export const balon = {
  ukuran: [400, 400],
  gambar(g, { teks = '?' } = {}) {
    bentuk(g, [[120, 270], [90, 390], [210, 300]], '#ffffff', { halus: false, bayang: false, kilau: false, garis: 12 });
    bentuk(g, elips(200, 170, 180, 150), '#ffffff', { bayang: false, kilau: false, garis: 12 });
    tulis(g, teks, 200, 176, teks.length > 2 ? 96 : 190, '#ffc93c');
  },
};
