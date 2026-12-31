# Membuat banyak props dengan mutu yang sama

Jangan menulis kode gambar bebas untuk prop. Tulis **data** di `props` pada film.js; semuanya dilukis pelukis yang sama (`engine/aset/prop.js`).

```js
export default {
  props: {
    celengan_ayam: [ ['e', 200,250,150,110, '#ffd23a','titik'], /* ... */ ],
  },
  // shot: p.kartu('c', 'celengan_ayam', {}, { x: 0.5, tinggi: 0.6 })
};
```
Format bagian ada di kepala `prop.js`. Kanvas 400x400, lantai y = 392.

## Urutan kerja (untuk SETIAP prop, tanpa kecuali)
1. Cari yang paling mirip di `DATA` (28 contoh), pelajari susunannya.
2. Susun: alas/kaki > badan utama > bagian khas > detail (baut, tombol, jahitan, pantulan).
3. 8-14 bagian, 3-5 warna, garis tali/pegangan pakai `g`.
4. `node alat/cek-prop.mjs film/<nama>` sampai lolos. Render juga menolak prop yang belum lolos.
5. Taruh berdampingan dengan contoh: `node alat/render.mjs film/galeri-prop --cek`. Untuk prop film, salin prop-mu sementara ke `DATA`. Yang terlihat lebih polos dari tetangganya diperbaiki, bukan dibiarkan.

Pemeriksa hanya menghitung jumlah bagian, warna, dan detail. Apakah bentuknya **dikenali** tetap harus dilihat dengan mata.
Jangan meniru merek, logo, atau desain mata uang asli.
