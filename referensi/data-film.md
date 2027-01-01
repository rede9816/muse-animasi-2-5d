# Cara yang dianjurkan: film sebagai DATA
Jangan mengatur posisi atau kamera sendiri. Tulis hanya `durasi`, `subtitle`, `shot` (contoh: `film/internet-mati/film.js`).

Tiap shot: `{ mulai, sampai, tempat:'warung:sore', tata, tokoh:{wajah,tangan,kanan}, teman:{}, prop:'motor' atau [3 nama], silang:true, stiker:'GAGAL!' }`

| tata | untuk |
|---|---|
| muka | reaksi, hook |
| sedang | bicara santai |
| samping | tokoh + satu benda besar |
| prop | benda memenuhi layar |
| lebar | memperkenalkan tempat |
| berdua | dua orang |
| jajar | 2-3 benda berjejer |

- Tempat tambahan: halte, kantor, teras, atm_luar, studio (latar diagram, jadi tidak perlu gaya lain).
- Prop tambahan: motor, radio, koin, pin, wifi, atm, kode_bayar, telepon.
- Engine menolak: tata sama berurutan, shot di luar 1-4,5 dtk, tempat terlalu sedikit, subtitle lebih dari 6 kata.
- `stiker` maksimal 2 kata, paling banyak di 3 shot. Jangan buat papan nama atau label lain.

## Gerak jalan
`tokoh: { wajah, tangan, kanan, gerak:'jalan', arah:1 }` — karakter berjalan
di dalam shot. `gerak`: `jalan` melintasi posisi tata, `jalan-masuk` masuk
dari luar frame, `jalan-dekat` mendekat lalu berhenti di posisi tata,
`jalan-keluar` pergi dari posisi tata. `arah` 1 = ke kanan, -1 = ke kiri.
`dari`/`ke` opsional (x dunia, meter) menimpa rentang bawaan. Berlaku juga
untuk `teman`. Contoh: `film/uji-jalan`.
