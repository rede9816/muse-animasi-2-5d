# Muse Animasi 2.5D
Skill + engine video kartun 2.5D vertikal: film ditulis sebagai data, 17 tempat, 7 komposisi, 36 props. Contoh utama: film/internet-mati.

## Taruh di GitHub
1. Buat repository baru.
2. Ekstrak ZIP, unggah **semua isi folder** (termasuk `.github`). Kalau unggah dari HP gagal membawa `.github`, buat manual: Add file > nama `.github/workflows/render.yml` > tempel isinya.

## Render di GitHub
Tab **Actions** > **Render video** > **Run workflow** > isi nama film > unduh artifact `video`.

## Perintah untuk Muse
```
Baca SKILL.md di repo ini dan ikuti semuanya. Buat video 25 detik tentang: [topik].
Gambar aset baru sesuai referensi/aset.md. Cek gambarnya sebelum render.
```

## Render di komputer
`npm install`, `python3 alat/audio.py film/contoh`, `node alat/render.mjs film/contoh` (butuh Node, ffmpeg, Python + numpy).

## Lisensi
Kode di repo ini boleh dipakai dan diubah bebas (MIT). Huruf Lilita One: SIL OFL (`font/OFL.txt`). three.js dan puppeteer dipasang lewat npm dengan lisensinya sendiri.
