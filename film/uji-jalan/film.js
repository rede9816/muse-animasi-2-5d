// Film uji kemampuan JALAN (permintaan Bee 2027-01-01): karakter benar-benar
// berjalan di dalam shot, bukan cuma transisi/zoom antar-shot. Revisi kritik
// Bee "Masa jalan ke samping mulu": sekarang juga jalan KE DEPAN (mendekati
// kamera, membesar) dan KE BELAKANG (menjauhi kamera, mengecil), plus diagonal.
// gerak sebagai data di tokoh/teman: 'jalan' | 'jalan-masuk' | 'jalan-dekat' |
// 'jalan-keluar' (samping, arah 1 = kanan, -1 = kiri) dan 'jalan-depan' |
// 'jalan-belakang' (kedalaman; arah opsional membuatnya diagonal).
// Musik+efek saja, tanpa narasi.
export default {
  durasi: 14.4,
  subtitle: [
    [0.1, 2.3, 'Sekarang jalan ke depan!'],
    [2.5, 4.7, 'Lalu jalan ke belakang.'],
    [4.9, 7.1, 'Diagonal juga bisa, nih.'],
    [7.3, 9.5, 'Samping tetap bisa kok.'],
    [9.7, 11.9, 'Ketemu teman di teras.'],
    [12.1, 14.3, 'Gimana, lebih hidup nggak?'],
  ],
  shot: [
    { mulai: 0, sampai: 2.4, tempat: 'jalan:pagi', tata: 'lebar', tokoh: { wajah: 'senang', gerak: 'jalan-depan' }, prop: 'motor', stiker: 'KE DEPAN!' },
    { mulai: 2.4, sampai: 4.8, tempat: 'taman:siang', tata: 'samping', tokoh: { wajah: 'senang', gerak: 'jalan-belakang' }, prop: 'payung' },
    { mulai: 4.8, sampai: 7.2, tempat: 'halte:siang', tata: 'lebar', tokoh: { wajah: 'biasa', gerak: 'jalan-depan', arah: 1 }, prop: 'motor' },
    { mulai: 7.2, sampai: 9.6, tempat: 'warung:sore', tata: 'samping', tokoh: { wajah: 'senang', gerak: 'jalan', arah: 1, kanan: 'tunjuk' }, prop: 'kopi' },
    { mulai: 9.6, sampai: 12.0, tempat: 'teras:sore', tata: 'berdua', tokoh: { wajah: 'senang', gerak: 'jalan-depan' }, teman: { wajah: 'senang', gerak: 'jalan-depan' } },
    { mulai: 12.0, sampai: 14.4, tempat: 'studio:siang', tata: 'muka', tokoh: { wajah: 'senang', kanan: 'tunjuk' }, prop: 'balon' },
  ],
};
// Subtitle shot jalan otomatis diturunkan engine supaya kaki terlihat.

// Putaran 2: rentang kedalaman diperbesar, ayunan kaki/tangan dipertegas.
// Revisi Bee 2027-01-02 (terlalu cepat, kejauhan): bawaan engine diperlambat
// dan rentang dipendekkan ±40-45%, film ini memakai bawaan baru.
