// Film sebagai DATA: senter HP menguras baterai saat mati lampu.
// Prop baru `senter` sebagai data: kepala reflektor bundar + lensa terang + leher,
// badan tabung bergaris pegangan, tombol kuning, tali pergelangan, sinar kecil.
export default {
  durasi: 18.2,
  props: {
    senter: [
      ['p', [[148, 92], [252, 92], [335, 8], [65, 8]], '#ffe98a'],
      ['g', [[258, 305], [340, 335], [326, 390], [250, 364]], '#3b3f5c', 13],
      ['e', 200, 382, 105, 14, '#3b3f5c'],
      ['k', 142, 196, 116, 192, 28, '#ff8a2a', 'garis'],
      ['k', 142, 306, 116, 48, 15, '#3b3f5c', 'ventilasi'],
      ['g', [[166, 214], [166, 336]], '#fff6e8', 9],
      ['e', 200, 258, 23, 31, '#ffd23a'],
      ['k', 130, 162, 140, 44, 14, '#a9b0c0', 'baut'],
      ['p', [[112, 164], [288, 164], [260, 74], [140, 74]], '#ff5a5f'],
      ['e', 200, 76, 64, 21, '#fff3a6', 'kaca'],
      ['e', 200, 76, 29, 11, '#ffffff'],
      ['g', [[150, 140], [250, 140]], '#ffd23a', 10],
    ],
  },
  subtitle: [
    [0.05, 1.85, 'Senter HP bisa habiskan baterai!'],
    [1.97, 3.59, 'Lampu rumah tiba-tiba padam semua, gelap'],
    [3.69, 5.56, 'Senter HP pun langsung dinyalakan'],
    [5.69, 8.24, 'Terangnya memang membantu banget buat jalan'],
    [8.39, 10.26, 'Tapi baterai HP terkuras cepat sekali'],
    [10.4, 11.99, 'HP ikut panas, padahal sinyal dibutuhkan'],
    [12.12, 14.16, 'Mending simpan satu senter kecil cadangan'],
    [14.3, 15.88, 'Baterai HP buat keadaan darurat'],
    [16.02, 18.05, 'Di rumahmu ada senter cadangan nggak?'],
  ],
  shot: [
    { mulai: 0, sampai: 1.92, tempat: 'studio:malam', tata: 'samping', tokoh: { wajah: 'kaget', kanan: 'tunjuk' }, prop: 'senter', stiker: 'BOROS BATERAI!' },
    { mulai: 1.92, sampai: 3.64, tempat: 'kamar:malam', tata: 'sedang', tokoh: { wajah: 'kaget', tangan: 'pegang', pegangHP: 1 } },
    { mulai: 3.64, sampai: 5.61, tempat: 'dapur:malam', tata: 'muka', tokoh: { wajah: 'senang', tangan: 'pegang', pegangHP: 1 } },
    { mulai: 5.61, sampai: 8.3, tempat: 'jalan:malam', tata: 'samping', tokoh: { wajah: 'senang', kanan: 'tunjuk' }, prop: 'senter' },
    { mulai: 8.3, sampai: 10.32, tempat: 'studio:malam', tata: 'prop', prop: 'powerbank', silang: true, stiker: 'CEPAT HABIS!' },
    { mulai: 10.32, sampai: 12.04, tempat: 'halte:malam', tata: 'samping', tokoh: { wajah: 'sedih' }, prop: 'menara' },
    { mulai: 12.04, sampai: 14.22, tempat: 'dapur:malam', tata: 'lebar', tokoh: { wajah: 'senang', kanan: 'tunjuk' }, prop: 'senter' },
    { mulai: 14.22, sampai: 15.94, tempat: 'teras:malam', tata: 'berdua', tokoh: { wajah: 'senang', kanan: 'tunjuk' }, teman: { wajah: 'senang' } },
    { mulai: 15.94, sampai: 18.2, tempat: 'studio:malam', tata: 'muka', tokoh: { wajah: 'curiga', lirik: 0 }, prop: 'balon' },
  ],
};
