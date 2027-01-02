// Film uji jalan sebagai ADEGAN CERITA (Bee 2027-01-02: "Jalan sesuai adegan,
// seperlunya saja", "Ngapain maju mundur depan belakang"). Bukan demo arah:
// tokoh berangkat dari teras, jalan ke motor, mampir warung beli kopi, berhenti
// ngopi sambil bicara, teman datang mendekat di halte, lalu penutup bicara.
// Jalan hanya di shot yang adegannya butuh, arah sesuai adegan, lambat jarak
// pendek (bawaan engine), tokoh cukup besar. Gerak jalan natural: kaki menapak
// linear anti-meluncur, mengayun dengan lutut menekuk, tangan berlawanan kaki,
// badan naik-turun + bergoyang halus, mulai/berhenti halus.
// Musik+efek saja, tanpa narasi.
export default {
  durasi: 14.4,
  subtitle: [
    [0.1, 2.3, 'Pagi! Berangkat dulu ya.'],
    [2.5, 4.7, 'Eh, motornya di sana.'],
    [4.9, 7.1, 'Mampir warung, beli kopi.'],
    [7.3, 9.5, 'Kopinya masih panas, mantap.'],
    [9.7, 11.9, 'Eh, ketemu teman juga.'],
    [12.1, 14.3, 'Jalanku sekarang natural nggak?'],
  ],
  shot: [
    // keluar rumah: masuk frame dari kiri, berhenti di teras
    { mulai: 0, sampai: 2.4, tempat: 'teras:pagi', tata: 'samping', tokoh: { wajah: 'senang', gerak: 'jalan-masuk', arah: 1, dari: -0.78 }, stiker: 'BERANGKAT!' },
    // jalan menyusuri jalan menuju motor sambil menunjuk
    { mulai: 2.4, sampai: 4.8, tempat: 'jalan:pagi', tata: 'lebar', tokoh: { wajah: 'biasa', gerak: 'jalan', arah: 1, kanan: 'tunjuk' }, prop: 'motor' },
    // mendekati warung/kopi lalu berhenti di depannya
    { mulai: 4.8, sampai: 7.2, tempat: 'warung:siang', tata: 'samping', tokoh: { wajah: 'senang', gerak: 'jalan-dekat', arah: 1, dari: -0.7 }, prop: 'kopi' },
    // berhenti, ngopi sambil bicara (tidak jalan)
    { mulai: 7.2, sampai: 9.6, tempat: 'warung:siang', tata: 'sedang', tokoh: { wajah: 'senang', tangan: 'pegang' }, prop: 'kopi' },
    // di halte tokoh menunggu, teman datang mendekat dari kanan
    { mulai: 9.6, sampai: 12.0, tempat: 'halte:sore', tata: 'berdua', tokoh: { wajah: 'senang' }, teman: { wajah: 'senang', gerak: 'jalan-dekat', arah: -1 } },
    // penutup: berhenti bicara ke kamera (tidak jalan)
    { mulai: 12.0, sampai: 14.4, tempat: 'studio:siang', tata: 'muka', tokoh: { wajah: 'senang', kanan: 'tunjuk' }, prop: 'balon' },
  ],
};
// Subtitle shot jalan otomatis diturunkan engine supaya kaki terlihat.
