---
name: puisi
description: Membuat video ilustrasi puisi dari rekaman pembacaan, gaya Warna atau Senja, dengan mesin sutradara yang mengatur emosi, gambar, ekspresi, gerak, kamera, musik, dan SFX. Pakai saat pemilik mengirim rekaman atau naskah puisi, atau meminta mengubah video puisi.
---

# Video puisi

Balas dalam bahasa Indonesia yang sederhana. Aturan lengkap ada di `CLAUDE.md` dan `panduan/`; bacalah berkas yang disebut di tiap langkah, jangan mengandalkan ingatan.

1. **Mulai:** `npm run baru -- 12-judul "rekaman.wav" "Judul" warna` (atau `senja`). Gaya tidak disebut berarti Warna. Baca `panduan/gaya.md`, dan `panduan/gaya-senja.md` untuk Senja.
2. **Naskah dan waktu kata:** isi `naskah.txt`, lalu `python alat/teks/waktu_kata.py 12`.
3. **Sutradara:** `npm run sutradara -- 12 susun`, lalu perbaiki rancangannya sebagai sutradara. Baca `panduan/sutradara.md`, `panduan/sfx.md`, `panduan/ekspresi-gerak.md`, `panduan/kamera.md`, `panduan/kedalaman.md`.
4. **Gambar:** adegan dan tokoh baru di `d1.js` dan seterusnya, mengikuti arahan tiap baris. `npm run sutradara -- 12` menunjukkan yang belum sesuai.
5. **Suara:** isi `video` di `video.json`, lalu `npm run sutradara -- 12 suara` (musik, SFX, dan campuran sekaligus).
6. **Periksa, render, kirim:** ikuti `panduan/alur-kerja.md` mulai langkah 5. Lembar kontak wajib dilihat sebelum render; kirim tiap video begitu jadi.
7. **Simpan:** perbarui `panduan/riwayat.md` (tokoh dan giliran musik), `npm run cek -- buat 12`, commit, push.

Bila bingung sampai di mana pekerjaannya, jalankan `npm run sutradara -- 12`.
