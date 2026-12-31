// Contoh film sebagai DATA (cara yang dianjurkan): tiap shot = tempat + tata + tokoh + prop + stiker.
export default {
  durasi: 18,
  subtitle: [
    [0.1, 1.9, 'Internet mati satu hari?!'], [2.1, 3.9, 'Bangun pagi, sinyal hilang'], [4.1, 5.9, 'Mau bayar di warung'], [6.1, 7.9, 'Kodenya muter terus'],
    [8.1, 9.9, 'Ojek nggak bisa dipesan'], [10.1, 11.9, 'Rapat online pun bubar'], [12.1, 13.9, 'Uang tunai jadi raja'], [14.1, 15.9, 'Tetangga jadi ngobrol lagi'], [16.1, 17.9, 'Kamu siap, nggak?'],
  ],
  shot: [
    { mulai: 0, sampai: 2, tempat: 'studio:malam', tata: 'samping', tokoh: { wajah: 'kaget', kanan: 'tunjuk' }, prop: 'wifi', silang: true, stiker: 'MATI TOTAL!' },
    { mulai: 2, sampai: 4, tempat: 'kamar:pagi', tata: 'muka', tokoh: { wajah: 'kaget', tangan: 'pegang', pegangHP: 1 } },
    { mulai: 4, sampai: 6, tempat: 'warung:siang', tata: 'lebar', tokoh: { wajah: 'biasa', kanan: 'tunjuk' }, prop: 'kode_bayar' },
    { mulai: 6, sampai: 8, tempat: 'warung:siang', tata: 'prop', prop: 'kode_bayar', silang: true, stiker: 'GAGAL!' },
    { mulai: 8, sampai: 10, tempat: 'halte:sore', tata: 'samping', tokoh: { wajah: 'sedih' }, prop: 'motor' },
    { mulai: 10, sampai: 12, tempat: 'kantor:siang', tata: 'sedang', tokoh: { wajah: 'curiga', tangan: 'pinggang' }, prop: 'laptop', silang: true },
    { mulai: 12, sampai: 14, tempat: 'atm_luar:sore', tata: 'jajar', tokoh: { wajah: 'senang', tangan: 'angkat' }, prop: ['koin', 'dompet', 'celengan'], stiker: 'TUNAI!' },
    { mulai: 14, sampai: 16, tempat: 'teras:sore', tata: 'berdua', tokoh: { wajah: 'senang', kanan: 'tunjuk' }, teman: { wajah: 'senang' } },
    { mulai: 16, sampai: 18, tempat: 'studio:sore', tata: 'muka', tokoh: { wajah: 'curiga', lirik: 0 }, prop: 'balon' },
  ],
};
