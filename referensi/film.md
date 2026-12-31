# Cerita, shot, dan API

## Cerita
Hook (0-3 dtk): tunjukkan masalahnya sebagai gambar, bukan tulisan pembuka. Lalu sebab, jelaskan, solusi, pertanyaan penutup.
Ganti shot tiap 1,5-3 dtk, batasnya di awal kalimat. Satu shot satu gagasan.
Selang-seling: muka tokoh, benda close-up, pemandangan lebar.

## film.js
- `durasi` (detik), `subtitle: [[mulai, akhir, 'TEKS *KUNCI*', y?]]`, `shot: [{mulai, sampai, tempat, kamera, isi(p, t, lokal)}]`, `props`, `aset`, `tempat` opsional.
- `kamera: [{t, pos:[x,y,z], lihat:[x,y,z], fov?}]`, t = detik film. Selalu ada gerak pelan.
- `p.kartu(id, aset, parameter, {x,y,z,tinggi,putar})`. Muncul: `tinggi: 1.6 * pop(t, mulai)`.
- **Tempat** per shot, `'nama:waktu'`: taman, kamar, dapur, kelas, jalan, warung, pantai, sawah, hutan, gunung, kota_atap, server. Waktu: pagi, siang, sore, malam. Lihat semua: `node alat/render.mjs film/galeri --cek`.
- Tempat baru: `tempat: { bengkel(d, waktu) { ... } }` di film.js. Alat: `langit, awan, bintang, tanah, lantai, cahaya, air, pohon, kelapa, batu, gunung, gedung, lampuJalan, padangRumput, kotak, silinder, bola` (contoh di `engine/tempat.js`).
- Tokoh: `wajah` senang|biasa|kaget|curiga|sedih; `tangan`/`kiri`/`kanan` turun|angkat|pinggang|pegang|tunjuk; `bicara` 0-1; `lirik` -1..1; `kedip`; `pegangHP`; warna `kulit, baju, celana, kaki, rambut`.
- Tokoh utama channel ada di `engine/aset/tokoh.js` (ikal spiral, kaus garis, celana biru, sandal hijau). Jangan ganti warna atau bentuknya. Untuk tokoh lain, ganti `rambut, baju, celana`.
- Kamera dekat muka: pos [0,1.2,3], lihat [0,1.1,0]. Lebar: pos [0,1.6,5.5].
- Parameter yang berubah halus dibulatkan engine ke 0,05; untuk gerak pakai posisi/ukuran, bukan parameter gambar (lebih ringan).
