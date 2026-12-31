// Contoh 12 detik: "HP panas". Salin folder ini untuk film baru.
import { pop, halus } from '../../engine/inti.js';

const bicara = (t) => 0.5 + 0.5 * Math.sin(t * 17);
const kedip = (t) => (t % 2.7 < 0.12 ? 1 : 0);

export default {
  durasi: 12,
  subtitle: [
    [0.1, 2.9, 'HP *PANAS?*'],
    [3.0, 5.9, 'KAMU NGECAS SAMBIL *MAIN*'],
    [6.0, 8.9, 'PANASNYA SUSAH *KABUR*'],
    [9.0, 11.9, 'STOP DULU, *ISTIRAHATKAN*'],
  ],
  shot: [
    { mulai: 0, sampai: 3, tempat: 'kamar:malam',
      kamera: [{ t: 0, pos: [0, 1.5, 5.2], lihat: [0, 1.05, 0] }, { t: 3, pos: [0, 1.35, 4.1], lihat: [0, 1.1, 0] }],
      isi(p, t) {
        p.kartu('k', 'tokoh', { wajah: 'kaget', tangan: 'kaget', kedip: kedip(t) }, { tinggi: 1.7 });
        p.kartu('b', 'balon', { teks: '!' }, { x: 0.55, y: 1.65, z: 0.2, tinggi: 0.55 * pop(t, 0.3) });
      } },
    { mulai: 3, sampai: 6, tempat: 'jalan:sore',
      kamera: [{ t: 3, pos: [-0.9, 1.4, 4.6], lihat: [0.1, 1, 0] }, { t: 6, pos: [0.6, 1.3, 4.2], lihat: [0.1, 1, 0] }],
      isi(p, t) {
        p.kartu('k', 'tokoh', { wajah: 'senang', tangan: 'pegang', pegangHP: 1, bicara: bicara(t) }, { x: -0.25, tinggi: 1.6 });
        p.kartu('h', 'hp', { persen: Math.round(20 + 40 * halus(t, 3, 6)) }, { x: 0.55, y: 0.75 + Math.sin(t * 3) * 0.03, z: 0.3, tinggi: 0.95 * pop(t, 3.15) });
      } },
    { mulai: 6, sampai: 9, tempat: 'kota_atap:malam',
      kamera: [{ t: 6, pos: [0, 1.2, 3.4], lihat: [0, 1.1, 0] }, { t: 9, pos: [0, 1.25, 2.8], lihat: [0, 1.15, 0] }],
      isi(p, t) { p.kartu('h', 'hp', { panas: 1, persen: 60 }, { x: Math.sin(t * 40) * 0.012, y: 0.35, tinggi: 1.6 * pop(t, 6) }); } },
    { mulai: 9, sampai: 12, tempat: 'pantai:pagi',
      kamera: [{ t: 9, pos: [1.4, 1.7, 5.4], lihat: [0, 1, -0.6] }, { t: 12, pos: [0, 1.5, 4.4], lihat: [0, 1.05, 0] }],
      isi(p, t) {
        p.kartu('k', 'tokoh', { wajah: 'kaget', pegangHP: 1, kanan: 'tunjuk', kedip: kedip(t) }, { tinggi: 1.65 });
        p.kartu('h', 'hp', { persen: 80 }, { x: 0.75, z: 0.2, tinggi: 0.55 * pop(t, 9.4), putar: -0.15 });
      } },
  ],
};
