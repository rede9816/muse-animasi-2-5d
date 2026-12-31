// Galeri semua tempat: node alat/render.mjs film/galeri --cek
const T = ['halte:sore', 'kantor', 'teras', 'atm_luar', 'studio', 'taman', 'kamar', 'dapur:pagi', 'kelas', 'jalan:malam', 'warung:sore', 'pantai', 'sawah:pagi', 'hutan', 'gunung:sore', 'kota_atap:malam', 'server:malam'];
export default {
  bebas: true,
  durasi: T.length,
  shot: T.map((tempat, i) => ({ mulai: i, sampai: i + 1, tempat,
    kamera: [{ t: i, pos: [0, 1.7, 5.6], lihat: [0, 1.15, -0.6] }, { t: i + 1, pos: [0.3, 1.6, 5.2], lihat: [0, 1.15, -0.6] }],
    isi(p) { p.kartu('k', 'tokoh', { kanan: 'tunjuk' }, { tinggi: 1.5 }); } })),
  subtitle: T.map((n, i) => [i, i + 0.99, n.toUpperCase().replace('_', ' ')]),
};
