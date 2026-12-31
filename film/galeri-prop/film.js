// Semua prop berdampingan supaya mutunya bisa dibandingkan: node alat/render.mjs film/galeri-prop --cek
import { DATA } from '../../engine/aset/prop.js';
const nama = Object.keys(DATA), hal = Array.from({ length: Math.ceil(nama.length / 9) }, (_, i) => nama.slice(i * 9, i * 9 + 9));
export default {
  durasi: hal.length,
  tempat: { polos(d) { d.langit('#ffe9c4', '#ffd9b0'); d.cahaya({ kuat: 0.6, sekitar: 1.8 }); } },
  shot: hal.map((isiHal, i) => ({ mulai: i, sampai: i + 1, tempat: 'polos',
    kamera: [{ t: i, pos: [0, 0, 6], lihat: [0, 0, 0], fov: 40 }, { t: i + 1, pos: [0, 0, 6], lihat: [0, 0, 0] }],
    isi(p) { isiHal.forEach((n, k) => p.kartu(n, n, {}, { x: (k % 3 - 1) * 0.8, y: 0.75 - Math.floor(k / 3) * 1.15, tinggi: 0.74 })); } })),
};
