// tata.js: komposisi siap pakai. Film cukup menyebut nama; posisi, ukuran, dan kamera sudah diuji.
export const TATA = {
  muka:   { dari: [0, 1.05, 2.75], ke: [0, 1.04, 2.45], lihat: [0, 0.98, 0], tokoh: { x: 0, tinggi: 1.5 }, prop: [{ x: 0.34, y: 1.34, z: 0.15, tinggi: 0.36 }] },
  sedang: { dari: [-0.35, 1.25, 4.4], ke: [0.1, 1.15, 3.95], lihat: [0, 0.95, 0], tokoh: { x: 0, tinggi: 1.55 }, prop: [{ x: 0.43, y: 1.55, z: 0.1, tinggi: 0.62 }] },
  samping:{ dari: [0.25, 1.2, 4.1], ke: [0, 1.15, 3.8], lihat: [0, 0.95, 0], tokoh: { x: -0.42, tinggi: 1.38 }, prop: [{ x: 0.37, y: 0.55, z: 0.2, tinggi: 0.86 }] },
  prop:   { dari: [0, 1.3, 4.5], ke: [0, 1.28, 3.8], lihat: [0, 1.15, 0], tokoh: null, prop: [{ x: 0, y: 0.55, z: 0.3, tinggi: 1.4 }] },
  lebar:  { dari: [1.2, 1.9, 6.6], ke: [0.1, 1.6, 5.9], lihat: [0, 1.05, -0.8], tokoh: { x: -0.3, tinggi: 1.5 }, prop: [{ x: 0.7, y: 0, z: 0.1, tinggi: 0.95 }] },
  berdua: { dari: [0, 1.2, 4.2], ke: [0, 1.15, 3.85], lihat: [0, 0.9, 0], tokoh: { x: -0.43, tinggi: 1.36 }, teman: { x: 0.45, tinggi: 1.36 }, prop: [{ x: 0, y: 1.6, z: 0.1, tinggi: 0.55 }] },
  jajar:  { dari: [0, 1.3, 4.7], ke: [0, 1.28, 4.3], lihat: [0, 1.15, 0], tokoh: { x: 0, tinggi: 1.05 }, prop: [{ x: -0.52, y: 1.12, z: 0, tinggi: 0.55 }, { x: 0.52, y: 1.12, z: 0, tinggi: 0.55 }, { x: 0, y: 1.6, z: -0.05, tinggi: 0.55 }] },
};
