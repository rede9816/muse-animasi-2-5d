# Cara menggambar aset baru yang detail

Kelemahan yang biasa terjadi: satu bentuk polos, satu warna, lalu dianggap selesai. Jangan.

## Sebelum menulis kode
Tulis 4 baris ini dulu:
1. **Siluet**: dikenali kalau dicat hitam semua? Apa 2-3 tonjolan khasnya?
2. **Bagian**: minimal 5 bagian bernama (sepatu = sol, badan, lidah, tali, strip).
3. **Warna**: 1 utama, 1 pendamping, 1 aksen. Cerah. Bayangan ungu, cahaya krem (`gelap()`, `terang()`).
4. **Ciri kecil**: 2 detail yang membuatnya hidup (jahitan, baut, retak, pantulan).

## Resep 5 lapis (`bentuk()` sudah mengerjakan 1, 2, 3, 5)
1. warna dasar bergradasi  2. bayangan  3. kilau  4. **detail di `detail:` (tugasmu)**  5. garis luar tinta
Urutan gambar: dari belakang ke depan. Garis luar 10-14 untuk benda, 4-7 untuk detail.

## Contoh: sepatu (taruh di film.js)
```js
import { bentuk, garis, kotak } from '../../engine/pena.js';
export default {
  aset: {
    sepatu: { ukuran: [500, 320], gambar(g, { warna = '#ff4a5a' } = {}) {
      bentuk(g, [[50,230],[45,100],[110,70],[180,120],[240,70],[310,100],[400,170],[460,200],[460,235]], warna, {
        detail: (c) => garis(c, [[90,180],[220,215],[380,190]], '#fff', 14) });
      bentuk(g, kotak(35, 225, 440, 60, 26), '#fff6e8');
      for (let i = 0; i < 3; i++) garis(g, [[200+45*i, 110+22*i], [235+45*i, 150+20*i]], '#fff', 10);
    } },
  },
  // durasi, dunia, shot ...
};
```
Panggil: `p.kartu('s', 'sepatu', { warna: '#3f8cff' }, { x: 0.4, tinggi: 0.5 })`.
`x, y, z` dalam meter; `y` = posisi bawah kartu; lantai = 0. Gambar harus menyentuh bawah kanvas kalau bendanya berdiri di lantai.

## Alam
| Benda | Cara membuatnya terasa kaya |
|---|---|
| Rumput | banyak rumpun kecil, 3 lapis warna, ukuran dan putaran acak, sedikit bunga, bergoyang (`padangRumput`) |
| Daun/pohon | ratusan kartu daun bertulang daun dalam 3 warna, membentuk tajuk bulat (`pohon`) |
| Air | gradasi dalam-dangkal, pita cahaya, garis pantulan bergerak, busa tepi (`air`), batu di pinggirnya |
| Batu | bentuk bersudut tidak rata, 2-3 ukuran berkelompok (`batu`) |
| Benda baru yang berulang (bunga, jamur, kerang) | buat 3 variasi `benih`, lalu sebar puluhan |

## Daftar periksa setelah membuka gambar
- [ ] Dikenali dalam 1 detik di layar HP
- [ ] Minimal 3 nada warna dan ada garis luar
- [ ] Tidak melayang dan tidak tembus lantai
- [ ] Tidak terpotong tepi layar, tidak menutupi muka
- [ ] Tulisan di aset tidak tertimpa subtitle (area y 1400-1600; geser dengan angka ke-4 di subtitle)
- [ ] Latar punya depan, tengah, belakang
