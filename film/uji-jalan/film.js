// Film uji kemampuan JALAN (permintaan Bee 2027-01-01): karakter benar-benar
// berjalan di dalam shot, bukan cuma transisi/zoom antar-shot.
// gerak sebagai data di tokoh/teman: 'jalan' | 'jalan-masuk' | 'jalan-dekat' |
// 'jalan-keluar', arah 1 = ke kanan, -1 = ke kiri. Musik+efek saja, tanpa narasi.
export default {
  durasi: 14.4,
  subtitle: [
    [0.1, 2.3, 'Sekarang aku bisa jalan!'],
    [2.5, 4.7, 'Jalan melintasi taman dulu.'],
    [4.9, 7.1, 'Mendekati halte dari kanan.'],
    [7.3, 9.5, 'Berhenti di warung, ngopi dulu.'],
    [9.7, 11.9, 'Ketemu teman di teras.'],
    [12.1, 14.3, 'Gimana, jalanku natural nggak?'],
  ],
  shot: [
    { mulai: 0, sampai: 2.4, tempat: 'jalan:pagi', tata: 'lebar', tokoh: { wajah: 'senang', gerak: 'jalan-masuk', arah: 1 }, prop: 'motor', stiker: 'BISA JALAN!' },
    { mulai: 2.4, sampai: 4.8, tempat: 'taman:siang', tata: 'samping', tokoh: { wajah: 'senang', gerak: 'jalan', arah: 1 }, prop: 'payung' },
    { mulai: 4.8, sampai: 7.2, tempat: 'halte:siang', tata: 'lebar', tokoh: { wajah: 'biasa', gerak: 'jalan-dekat', arah: -1 }, prop: 'motor' },
    { mulai: 7.2, sampai: 9.6, tempat: 'warung:sore', tata: 'samping', tokoh: { wajah: 'senang', gerak: 'jalan-dekat', arah: 1, kanan: 'tunjuk' }, prop: 'kopi' },
    { mulai: 9.6, sampai: 12.0, tempat: 'teras:sore', tata: 'berdua', tokoh: { wajah: 'senang', gerak: 'jalan-dekat', arah: 1, dari: -0.78 }, teman: { wajah: 'senang', gerak: 'jalan-dekat', arah: -1, dari: 0.78 } },
    { mulai: 12.0, sampai: 14.4, tempat: 'studio:siang', tata: 'muka', tokoh: { wajah: 'senang', kanan: 'tunjuk' }, prop: 'balon' },
  ],
};
