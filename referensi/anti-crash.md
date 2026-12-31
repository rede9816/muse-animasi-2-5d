# Supaya tidak crash
- Selalu `--cek` dulu. Render penuh hanya kalau semua gambar sudah benar.
- Frame disimpan satu per satu di `hasil/<nama>-frame`. Kalau terputus, jalankan perintah yang sama: ia melanjutkan.
- Jangan membuat geometri, bahan, atau kanvas di dalam `isi()`. Pakai `p.kartu`. Benda diam masuk `dunia()`.
- Jangan memasukkan `t` mentah sebagai parameter aset (tiap frame jadi tekstur baru).
- Batas aman: kanvas aset maks 1024x1024, rumput maks 900 rumpun, pohon maks 3.
- Galat "Aset tidak ada": nama di `p.kartu` salah ketik.
- Layar kosong: cek posisi `z` kamera harus di depan benda (kamera z lebih besar).
- Chrome tidak ketemu: set `CHROME=/path/ke/chrome`.
