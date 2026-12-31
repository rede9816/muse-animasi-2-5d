// tempat.js: pustaka lokasi. Pakai di shot: { tempat: 'pantai:sore', ... }. Waktu: pagi, siang, sore, malam.
// Semua lokasi berpusat di (0,0,0): tokoh berdiri di sana, latar ke arah -z.
import { acak } from './pena.js';

export const WAKTU = {
  pagi:  { atas: '#7fb6f0', bawah: '#ffe6c4', surya: '#ffe0b0', kuat: 1.8, sekitar: 1.6 },
  siang: { atas: '#4f9ff0', bawah: '#d8f1ff', surya: '#fff0cf', kuat: 2.0, sekitar: 1.7 },
  sore:  { atas: '#5a5aa8', bawah: '#ffac6b', surya: '#ff9a55', kuat: 2.0, sekitar: 1.35 },
  malam: { atas: '#0b1033', bawah: '#2c3a70', surya: '#9fb4ff', kuat: 0.8, sekitar: 1.1 },
};
const luar = (d, w) => { const c = WAKTU[w]; d.langit(c.atas, c.bawah); d.cahaya(c); if (w === 'malam') d.bintang(); else d.awan(); };
const dalam = (d, w, { lantai, dinding, motif }) => {
  const c = WAKTU[w]; d.langit(dinding, dinding); d.cahaya({ surya: c.surya, kuat: c.kuat * 0.7, sekitar: c.sekitar }); d.lantai(motif, lantai);
  d.kotak([9, 4, 0.2], [0, 2, -2.6], dinding); d.kotak([0.2, 4, 7], [-3.2, 2, 0.8], dinding); d.kotak([0.2, 4, 7], [3.2, 2, 0.8], dinding);
  d.kotak([9, 0.14, 0.08], [0, 0.07, -2.46], '#8a5a38');
};
const jendela = (d, x, w) => { const c = WAKTU[w]; d.kotak([1.5, 1.3, 0.06], [x, 1.85, -2.48], '#fff3df'); d.kotak([1.3, 1.1, 0.06], [x, 1.85, -2.45], c.bawah, { nyala: 0.7 }); d.kotak([0.07, 1.1, 0.08], [x, 1.85, -2.42], '#fff3df'); d.kotak([1.3, 0.07, 0.08], [x, 1.85, -2.42], '#fff3df'); };

const hias = (d, daftar) => daftar.forEach(([n, x, y, z, tinggi]) => d.prop(n, { x, y, z, tinggi }));
const papanJendela = (d, x, z, warna) => { for (let y = 0; y < 3; y++) { d.kotak([1.5, 0.07, 0.35], [x, 1.0 + y * 0.55, z], '#8a5a38'); for (let i = 0; i < 6; i++) d.kotak([0.16, 0.24 + ((i + y) % 3) * 0.06, 0.16], [x - 0.6 + i * 0.24, 1.18 + y * 0.55, z], warna[(i + y * 2) % warna.length]); } };
export const TEMPAT = {
  halte(d, w) { TEMPAT.jalan(d, w); d.kotak([3.2, 0.12, 1.3], [0, 2.55, -1.3], '#2f8fb0'); for (const x of [-1.5, 1.5]) d.silinder([0.05, 0.05, 2.5], [x, 1.25, -1.75], '#3a3f55'); d.kotak([3.0, 1.3, 0.06], [0, 1.45, -1.8], '#bfe6ff'); d.kotak([2.4, 0.1, 0.45], [0, 0.55, -1.45], '#ffd23a'); for (const x of [-1, 1]) d.kotak([0.1, 0.5, 0.35], [x, 0.28, -1.45], '#3a3f55'); hias(d, [['pin', 1.8, 0, -1.2, 0.8]]); },
  kantor(d, w) { dalam(d, w, { motif: 'ubin', lantai: '#aab4c8', dinding: '#cfe0ee' }); jendela(d, -1.3, w); jendela(d, 1.3, w);
    for (const x of [-1.7, 1.7]) { d.kotak([1.3, 0.08, 0.65], [x, 0.78, -1.7], '#f0c89c'); for (const s of [-1, 1]) d.kotak([0.08, 0.76, 0.55], [x + s * 0.58, 0.38, -1.7], '#55586a'); }
    hias(d, [['laptop', -1.7, 0.82, -1.6, 0.65], ['laptop', 1.55, 0.82, -1.6, 0.65], ['kopi', 2.15, 0.82, -1.5, 0.28], ['pot', -2.6, 0, -0.9, 0.9], ['jam', -2.4, 2.3, -2.4, 0.5]]); },
  teras(d, w) { luar(d, w); d.tanah('#7cae55'); d.lantai('ubin', '#d9a37a', [4.4, 3], [0, 0.01, -0.6]); d.kotak([4.6, 2.6, 0.25], [0, 1.3, -2.35], '#ffe0a8'); for (let i = 0; i < 9; i++) d.kotak([0.56, 0.12, 1.0], [-2.24 + i * 0.56, 2.72, -2.1], i % 2 ? '#c9483a' : '#e2604a', { miring: 0.3 });
    d.kotak([0.95, 1.95, 0.08], [-1.25, 0.98, -2.19], '#8a5a38'); d.bola(0.05, [-0.9, 1.0, -2.1], '#ffd23a'); d.kotak([1.3, 1.0, 0.06], [0.9, 1.45, -2.2], '#fff3df'); d.kotak([1.1, 0.8, 0.06], [0.9, 1.45, -2.17], w === 'malam' ? '#ffd97a' : '#8fc8ee', { nyala: w === 'malam' ? 0.8 : 0.15 }); d.kotak([0.06, 0.8, 0.08], [0.9, 1.45, -2.14], '#fff3df');
    hias(d, [['pot', -2.0, 0, -1.5, 0.75], ['pot', 1.95, 0, -1.6, 0.95], ['pot', 2.6, 0, -1.2, 0.6]]); d.pohon({ x: -3.8, z: -2.6, tinggi: 3, benih: 14 }); d.padangRumput({ x: [-6, 6], z: [-6, -2.7], jumlah: 180 }); },
  atm_luar(d, w) { TEMPAT.jalan(d, w); d.kotak([2.4, 2.8, 0.25], [1.1, 1.4, -1.9], '#e8e2d0'); d.kotak([2.6, 0.45, 0.5], [1.1, 2.75, -1.75], '#3f8cff'); hias(d, [['atm', 1.15, 0, -1.6, 1.9]]); },
  studio(d, w) { const c = { pagi: ['#ff9d6b', '#ffd27a'], siang: ['#3f8cff', '#8fd0ff'], sore: ['#8a4fd8', '#ff8a7a'], malam: ['#161a48', '#3a3f8a'] }[w]; d.langit(c[0], c[1]); d.cahaya({ kuat: 1.2, sekitar: 1.9 }); d.lantai('ubin', c[0], [9, 7], [0, 0, 0]);
    for (let i = 0; i < 16; i++) { const a = (i / 16) * 6.283; const m = d.kotak([0.35, 9, 0.02], [Math.sin(a) * 4.5, 1.2 + Math.cos(a) * 4.5, -4], c[1]); m.rotation.z = -a; m.castShadow = false; } },
  taman(d, w) { luar(d, w); d.tanah(); d.air({ x: 2.6, z: -4.2, lebar: 5, dalam: 3.4 }); d.pohon({ x: -1.7, z: -2.8, tinggi: 3.3 }); d.pohon({ x: 4.6, z: -7, tinggi: 4, benih: 9 });
    d.batu({ x: 0.3, z: -2.9, r: 0.22 }); d.batu({ x: 0.75, z: -2.5, r: 0.12, benih: 3 }); d.padangRumput({ x: [-5, 5], z: [-9, 2.6], jumlah: 600, hindari: [[0, 0.2, 0.8], [0, 1.3, 0.9], [2.6, -4.2, 2.7]] }); },

  kamar(d, w) { dalam(d, w, { motif: 'kayu', lantai: '#c98f58', dinding: '#f4d6a0' }); jendela(d, -1.2, w);
    d.kotak([1.5, 0.35, 2], [1.7, 0.2, -1.4], '#8a5a38'); d.kotak([1.4, 0.18, 1.9], [1.7, 0.46, -1.4], '#fbf6ea'); d.kotak([1.45, 0.08, 1.2], [1.7, 0.58, -1.05], '#e0705a'); d.kotak([1.0, 0.16, 0.4], [1.7, 0.62, -2.1], '#ffffff'); d.kotak([1.6, 1.0, 0.1], [1.7, 0.6, -2.45], '#8a5a38');
    d.kotak([0.6, 0.6, 0.45], [-2.3, 0.3, -2.1], '#c98f58'); d.silinder([0.03, 0.03, 0.4], [-2.3, 0.8, -2.1], '#444455'); d.silinder([0.14, 0.25, 0.25], [-2.3, 1.08, -2.1], '#2f8f7a', { nyala: w === 'malam' ? 0.6 : 0 });
    d.kotak([0.7, 0.9, 0.03], [0.3, 1.95, -2.48], '#ff6a5a'); d.kotak([0.55, 0.7, 0.03], [0.3, 1.95, -2.45], '#ffd23a'); papanJendela(d, -0.2, -2.35, ['#3f8cff', '#ff5a5f', '#3ccf6e', '#ffd23a']); hias(d, [['pot', -2.55, 0, -1.1, 0.85], ['jam', -2.3, 0.62, -1.9, 0.3], ['tas', 0.55, 0, -1.9, 0.6], ['bola', -1.5, 0, -1.8, 0.35]]); },

  dapur(d, w) { dalam(d, w, { motif: 'ubin', lantai: '#e8e2d0', dinding: '#bfe3d8' }); jendela(d, 0.2, w);
    d.kotak([3.4, 0.85, 0.6], [-1.0, 0.43, -2.2], '#e0705a'); d.kotak([3.5, 0.08, 0.66], [-1.0, 0.9, -2.2], '#f4ead8'); for (let i = 0; i < 5; i++) d.kotak([0.05, 0.3, 0.05], [-2.3 + i * 0.65, 0.5, -1.87], '#fff3df');
    d.kotak([0.8, 1.9, 0.65], [2.1, 0.95, -2.15], '#e4ebf0'); d.kotak([0.82, 0.03, 0.67], [2.1, 1.25, -2.14], '#9aa4b0'); d.kotak([0.04, 0.4, 0.05], [1.8, 1.55, -1.8], '#9aa4b0');
    d.silinder([0.2, 0.17, 0.26], [-1.6, 1.07, -2.2], '#55586a'); d.silinder([0.12, 0.12, 0.3], [-0.5, 1.09, -2.2], '#ffd23a'); d.bola(0.11, [-0.1, 1.04, -2.1], '#ff5a3c'); d.bola(0.11, [0.12, 1.04, -2.2], '#ff8a2a');
    for (let i = 0; i < 3; i++) d.kotak([0.7, 0.5, 0.3], [-2.4 + i * 0.75, 2.35, -2.35], '#f0c27a'); },

  kelas(d, w) { dalam(d, w, { motif: 'ubin', lantai: '#d8c3a0', dinding: '#f6edc8' }); jendela(d, -2.0, w);
    d.kotak([2.8, 1.35, 0.06], [0.5, 1.75, -2.47], '#8a5a38'); d.kotak([2.6, 1.18, 0.06], [0.5, 1.75, -2.44], '#2f6b52');
    for (let i = 0; i < 4; i++) d.kotak([0.5 + (i % 2) * 0.4, 0.03, 0.01], [-0.1 + i * 0.12, 2.1 - i * 0.2, -2.4], '#f4f7ee');
    for (const x of [-1.9, 1.9]) for (const z of [-1.3, 0]) { d.kotak([0.85, 0.06, 0.5], [x, 0.7, z], '#e8bc8c'); for (const s of [-1, 1]) d.kotak([0.06, 0.7, 0.4], [x + s * 0.36, 0.35, z], '#8a8f9c'); d.kotak([0.45, 0.06, 0.4], [x, 0.42, z + 0.5], '#4f86b8'); d.kotak([0.45, 0.45, 0.05], [x, 0.68, z + 0.72], '#4f86b8'); } },

  jalan(d, w) { luar(d, w); d.tanah('#b9ad99'); d.lantai('aspal', '#565a6b', [14, 4], [0, 0.01, -2.6]); for (let i = -6; i <= 6; i += 1.6) d.kotak([0.8, 0.012, 0.1], [i, 0.025, -2.6], '#ffd23a');
    const r = acak(8); for (let i = 0; i < 9; i++) { const t = 2.5 + r() * 4; d.gedung({ x: -9 + i * 2.2, z: -8 - r() * 2, lebar: 1.9, tinggi: t, warna: ['#c9735a', '#5f7fb8', '#d9a85a', '#7a68a8', '#4f9a92'][i % 5], malam: w === 'malam' || w === 'sore', benih: i }); }
    for (const x of [-2.6, 2.6]) d.lampuJalan({ x, z: -0.9, nyala: w === 'malam' || w === 'sore' }); d.pohon({ x: -4, z: -5.2, tinggi: 2.6 }); d.pohon({ x: 3.6, z: -5.2, tinggi: 2.4, benih: 12 }); },

  warung(d, w) { luar(d, w); d.tanah('#c3a983');
    d.kotak([3.4, 2.4, 0.3], [0, 1.2, -2.6], '#e0b074'); d.kotak([3.0, 1.2, 0.1], [0, 1.45, -2.42], '#5a3d2b'); d.kotak([3.3, 0.9, 0.5], [0, 0.45, -2.0], '#4f9a6a'); d.kotak([3.45, 0.09, 0.62], [0, 0.93, -2.0], '#f0c89c');
    for (let i = 0; i < 12; i++) d.kotak([0.3, 0.08, 1.1], [-1.65 + i * 0.3, 2.5, -2.0], i % 2 ? '#fff6e8' : '#e2473f', { miring: 0.25 });
    const r = acak(4); for (let y = 0; y < 2; y++) for (let i = 0; i < 10; i++) d.silinder([0.08, 0.08, 0.18 + r() * 0.1], [-1.25 + i * 0.28, 1.2 + y * 0.45, -2.3], ['#ffd23a', '#ff5a5f', '#3ccf6e', '#4fa8ff', '#ff8a2a'][(i + y * 2) % 5]);
    for (const s of [-1, 1]) { d.silinder([0.06, 0.06, 2.4], [s * 1.68, 1.2, -1.5], '#8a5a38'); d.kotak([0.35, 0.45, 0.35], [s * 1.2, 0.23, -1.35], '#3f8cff'); }
    d.pohon({ x: -3.4, z: -3.2, tinggi: 3, benih: 2 }); d.gedung({ x: 3.6, z: -5, lebar: 2, tinggi: 2.4, warna: '#7a68a8', malam: w === 'malam' }); d.padangRumput({ x: [-6, 6], z: [-7, -3], jumlah: 150 }); },

  pantai(d, w) { luar(d, w); d.tanah('#f0d69a'); d.air({ x: 0, z: -13, lebar: 40, dalam: 16, warna: '#22a7c9' });
    for (const [x, z, s] of [[-2.3, -2.8, 1], [3.2, -4.4, 1.25]]) d.kelapa({ x, z, tinggi: 2.8 * s });
    d.silinder([0.035, 0.035, 1.9], [1.7, 0.95, -1.9], '#f4ead8'); d.silinder([0.05, 0.95, 0.4], [1.7, 1.95, -1.9], '#ff5a5f');
    d.kotak([1.1, 0.03, 0.7], [1.6, 0.03, -1.2], '#4fa8ff'); d.bola(0.18, [-1.2, 0.18, -1.3], '#ffd23a'); const r = acak(6); for (let i = 0; i < 14; i++) d.batu({ x: -5 + r() * 10, z: -4.5 + r() * 2.5, r: 0.04 + r() * 0.08, warna: '#d9b8a0', benih: i }); },

  sawah(d, w) { luar(d, w); d.tanah('#8fbf4a'); d.lantai('tanah', '#b08a5a', [1.6, 16], [0, 0.01, -5]);
    for (const s of [-1, 1]) { d.air({ x: s * 4.2, z: -5, lebar: 6, dalam: 9, warna: '#5fae8a' }); d.padangRumput({ x: s < 0 ? [-7, -1.4] : [1.4, 7], z: [-9, -1], jumlah: 450, tinggi: 0.45, benih: 20 + s }); }
    d.gunung({ x: -8, z: -30, r: 10, tinggi: 8 }); d.gunung({ x: 9, z: -34, r: 13, tinggi: 10, warna: '#5f86b0' }); d.pohon({ x: 5.5, z: -11, tinggi: 3.5, benih: 3 }); },

  hutan(d, w) { luar(d, w); d.tanah('#4f8f48'); const r = acak(17);
    for (let i = 0; i < 6; i++) { const s = i % 2 ? 1 : -1; d.pohon({ x: s * (1.8 + r() * 3), z: -2 - i * 1.3, tinggi: 3.2 + r() * 1.5, benih: i + 30, warna: '#3d8a48' }); }
    for (let i = 0; i < 10; i++) d.batu({ x: -4 + r() * 8, z: -7 + r() * 5, r: 0.1 + r() * 0.25, benih: i + 40 }); for (let i = 0; i < 6; i++) d.pohon({ x: -5 + i * 2 + r(), z: -11 - r() * 2, tinggi: 4.2 + r(), benih: i + 50, warna: '#2f7040' }); d.air({ x: 0.4, z: -5, lebar: 2, dalam: 2 }); d.padangRumput({ x: [-6, 6], z: [-10, 2], jumlah: 750, tinggi: 0.45, hindari: [[0, 0.3, 1], [0, 1.4, 0.9]] }); },

  gunung(d, w) { luar(d, w); d.tanah('#9aa86a'); d.gunung({ x: 1, z: -38, r: 12, tinggi: 9 }); d.gunung({ x: -14, z: -40, r: 11, tinggi: 7, warna: '#6f8fb8' }); d.gunung({ x: 15, z: -38, r: 10, tinggi: 6, warna: '#5f7fa8' });
    const r = acak(23); for (let i = 0; i < 18; i++) d.batu({ x: -6 + r() * 12, z: -8 + r() * 6, r: 0.12 + r() * 0.35, benih: i + 60 }); d.padangRumput({ x: [-6, 6], z: [-9, 2], jumlah: 220, tinggi: 0.25 }); },

  kota_atap(d, w) { const c = WAKTU[w]; d.langit(c.atas, c.bawah); d.cahaya(c); if (w === 'malam') d.bintang(); else d.awan(); d.lantai('ubin', '#8d8f9e', [7, 5], [0, 0, 0]);
    d.kotak([7, 0.6, 0.25], [0, 0.3, -2.4], '#c9735a'); const r = acak(31); for (let i = 0; i < 16; i++) d.gedung({ x: -16 + i * 2.1, z: -10 - r() * 8, y: -5, lebar: 1.8, tinggi: 5 + r() * 4.5, warna: ['#3f5688', '#5f4f88', '#2f6f7a'][i % 3], malam: w === 'malam' || w === 'sore', benih: i });
    d.silinder([0.45, 0.45, 0.8], [-2.3, 0.9, -1.6], '#4f86b8'); for (const s of [-1, 1]) d.silinder([0.04, 0.04, 0.5], [-2.3 + s * 0.3, 0.25, -1.6], '#55586a'); },

  server(d, w) { dalam(d, w, { motif: 'ubin', lantai: '#4a5270', dinding: '#27305a' });
    const r = acak(41); for (const x of [-2.4, -1.45, 1.45, 2.4]) { d.kotak([0.75, 2.3, 0.6], [x, 1.15, -2.1], '#161a2e'); for (let y = 0; y < 9; y++) for (let i = 0; i < 4; i++) d.kotak([0.07, 0.04, 0.01], [x - 0.22 + i * 0.14, 0.35 + y * 0.21, -1.79], ['#3cff8a', '#4fc3ff', '#ffd23a'][Math.floor(r() * 3)], { nyala: 1, kedip: r() * 9 }); }
    d.kotak([1.2, 0.8, 0.06], [0, 1.9, -2.47], '#4fc3ff', { nyala: 0.6 }); },
};
