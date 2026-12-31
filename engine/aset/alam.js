// Aset alam 2D untuk kartu: rumpun rumput, daun, awan. Air, pohon 3D, dan batu dibuat di inti.js.
import { bentuk, bulat, garis, elips, gumpal, acak, gelap, terang, jalur, TINTA } from '../pena.js';

export const rumput = {
  ukuran: [256, 256],
  gambar(g, { warna = '#57b84a', benih = 1, bunga = 0 } = {}) {
    const r = acak(benih);
    // tiga lapis bilah: belakang gelap, depan terang -> terasa rimbun
    for (const [lap, c] of [[0, gelap(warna, 0.35)], [1, warna], [2, terang(warna, 0.22)]]) {
      for (let i = 0; i < 9 - lap * 2; i++) {
        const x = 40 + r() * 176, t = 90 + r() * 140 - lap * 25, m = (r() - 0.5) * 90, l = 11 + r() * 9;
        jalur(g, [[x - l, 256], [x - l * 0.6 + m * 0.3, 256 - t * 0.6], [x + m, 256 - t], [x + l * 0.6 + m * 0.3, 256 - t * 0.55], [x + l, 256]], false);
        g.fillStyle = c; g.fill(); g.strokeStyle = gelap(warna, 0.6); g.lineWidth = 3; g.stroke();
      }
    }
    if (bunga) { const x = 70 + r() * 110, y = 80 + r() * 60; garis(g, [[x, 256], [x, y]], gelap(warna, 0.3), 7); for (let i = 0; i < 6; i++) bulat(g, x + 16 * Math.cos(i), y + 16 * Math.sin(i), 12, 12, '#fff6fb', 4); bulat(g, x, y, 10, 10, '#ffc93c', 4); }
  },
};
export const daun = {
  ukuran: [256, 256],
  gambar(g, { warna = '#4aa84a', benih = 1 } = {}) {
    const r = acak(benih);
    for (let i = 0; i < 9; i++) {
      const x = 62 + r() * 132, y = 62 + r() * 132, a = r() * 6.28, p = 52 + r() * 20, l = p * 0.48, c = [gelap(warna, 0.2), warna, terang(warna, 0.18)][i % 3];
      g.save(); g.translate(x, y); g.rotate(a);
      bentuk(g, [[-p, 0], [-p * 0.4, -l], [p * 0.45, -l * 0.8], [p, 0], [p * 0.45, l * 0.8], [-p * 0.4, l]], c, { garis: 5, kilau: false, detail: (k) => { garis(k, [[-p, 0], [0, -5], [p * 0.85, 0]], terang(c, 0.4), 4); for (const s of [-0.4, 0, 0.4]) { garis(k, [[p * s, -2], [p * (s + 0.25), -l * 0.6]], terang(c, 0.3), 2.5); garis(k, [[p * s, 2], [p * (s + 0.25), l * 0.6]], terang(c, 0.3), 2.5); } } });
      g.restore();
    }
  },
};
export const awan = {
  ukuran: [512, 256],
  gambar(g, { benih = 1 } = {}) {
    const r = acak(benih), bola = Array.from({ length: 6 }, (_, i) => [90 + i * 66, 150 - Math.sin((i / 5) * 3.14) * 50 + r() * 16, 56 + r() * 26]);
    for (const [x, y, q] of bola) bulat(g, x, y, q + 7, q + 7, '#8aa9d6');
    for (const [x, y, q] of bola) bulat(g, x, y, q, q, '#ffffff');
    for (const [x, y, q] of bola) bulat(g, x + 8, y + q * 0.42, q * 0.62, q * 0.4, '#e3eeff');
  },
};
