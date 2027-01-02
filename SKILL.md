---
name: 2.5d v2
description: Buat video kartun 2.5D vertikal (1080x1920, 30 fps) dengan aset detail buatan kode - tokoh, rumput, daun, pohon, air, batu, awan, properti baru. Pakai untuk Shorts, Reels, TikTok, FB.
---
# 2.5d v2

Kartu kartun bergaris tebal di dunia 3D (three.js). Semua digambar dengan kode. Jawab pengguna dalam bahasa Indonesia.

## Baca dulu
1. `referensi/aset.md` sebelum menggambar apa pun. Ini bagian terpenting.
2. `referensi/film.md` untuk cerita, shot, kamera, API.
   `referensi/props.md` untuk semua benda/properti (wajib).
3. `referensi/anti-crash.md` sebelum render.

0. **`referensi/data-film.md`: selalu pakai cara data ini.**

## Alur (jangan dilompati)
1. Naskah: 25 detik kira-kira 55-65 kata. Kalimat 1 = hook, selesai sebelum detik 3. Minta pengguna membuat suaranya, lalu simpan sebagai `film/<nama>/voice.mp3` dan `naskah.txt`.
2. `cp -r film/internet-mati film/<nama>` lalu `python3 alat/waktu.py film/<nama>` untuk waktu subtitle.
3. Daftar semua benda yang disebut naskah. Yang belum ada: gambar baru mengikuti `aset.md`.
4. Tulis `film.js` dan `audio.json`.
5. `node alat/render.mjs film/<nama> --cek` lalu **buka gambarnya**. Perbaiki sampai lolos daftar periksa. Minimal 2 putaran.
6. `python3 alat/audio.py film/<nama>` lalu `node alat/render.mjs film/<nama>`.
7. Kirim video, 3 judul, caption, dan hashtag (selalu sertakan #tahukahkamu).

## Aturan keras
- Jangan campur dengan skill/engine gaya lain (mis. zdog atau infografik datar). Satu film satu gaya.
- Prop dibuat sebagai data (`props`), bukan gambar bebas, dan harus lolos `node alat/cek-prop.mjs film/<nama>`.
- Pindah tempat: film 25 detik memakai minimal 4 tempat berbeda, tidak diam di satu titik.
- Jangan ubah `engine/inti.js` untuk satu film. Aset baru masuk ke `film.js` (`aset:`) atau `engine/aset/`.
- Jangan pakai `Math.random` atau `Date.now`. Pakai `acak(benih)`.
- Tokoh utama selalu dari `engine/aset/tokoh.js` apa adanya.
- Jangan memotong atau mengubah suara narasi. Gambar yang mengikuti.
- Tanpa merek, logo, karakter milik orang lain, atau orang nyata.
- Jangan bilang "sudah dicek" kalau gambarnya belum dibuka.

## Karakter jalan (2027-01-01, permintaan Bee)
Tokoh/teman bisa berjalan di dalam shot, sebagai data:
`tokoh: { wajah:'senang', gerak:'jalan', arah:1 }`
- `gerak` samping: `jalan` (melintasi posisi tata), `jalan-masuk` (masuk dari
  luar frame ke posisi tata), `jalan-dekat` (mendekat lalu berhenti di posisi
  tata, mis. mendekati prop), `jalan-keluar` (pergi dari posisi tata).
- `gerak` kedalaman: `jalan-depan` (dari jauh/kecil mendekati kamera membesar,
  berhenti di posisi tata), `jalan-belakang` (dari posisi tata menjauhi kamera
  mengecil).
- Aturan pakai (Bee 2027-01-02: "Jalan sesuai adegan, seperlunya saja"):
  di film beneran karakter jalan hanya bila adegan membutuhkannya (masuk
  ruangan, mendekati benda, pindah tempat), arah dipilih sesuai adegan
  (samping/depan/belakang/diagonal), lambat santai jarak pendek. Bukan
  pamer arah maju-mundur, termasuk di film uji (Bee 2027-01-02: "Ngapain
  maju mundur depan belakang", lalu "Coba perbaiki dulu" + "Keduanya"):
  film uji pun adegan cerita pendek, jalan hanya di shot yang butuh.
- `arah`: `1` ke kanan, `-1` ke kiri. Mata otomatis melirik searah jalan.
  Pada gerak kedalaman `arah` opsional dan membuatnya diagonal depan-samping.
- `dari`/`ke` (opsional, meter) menimpa rentang bawaan: x dunia untuk gerak
  samping, z dunia (negatif = jauh) untuk gerak kedalaman.
- Gerak jalan natural (diperbaiki 2027-01-02): siklus menapak-mengayun —
  kaki menapak bergerak mundur linear secepat badan (anti-meluncur), kaki
  mengayun terangkat dengan lutut menekuk dan sandal miring (ujung naik saat
  mengayun, toe-off saat di belakang); tangan berayun berlawanan kaki sesisi
  dengan siku menekuk saat ke depan; badan tertinggi saat kaki berpapasan,
  terendah saat terpisah, plus goyangan + miring ringan ke arah jalan;
  mulai/berhenti halus dan langkah mengecil di ujung shot. Fase langkah dari
  jarak tempuh. `kanan:'tunjuk'` tetap bisa dipakai sambil jalan (tangan
  kiri tetap berayun). Tanpa `gerak`, gambar sama seperti dulu.
- Bawaan jalan santai jarak pendek (Bee 2027-01-02: versi awal terlalu
  cepat dan kejauhan): rentang bawaan dipendekkan ±40-45%, tokoh mulai
  lebih dekat dan tetap relatif besar; kecepatan + frekuensi langkah ikut
  turun sebanding. `dari`/`ke` hanya untuk kebutuhan khusus.
- Contoh: `film/uji-jalan`.
