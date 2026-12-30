# PUISI: panduan untuk Claude

Repo ini membuat video ilustrasi dari rekaman pembacaan puisi. Pemiliknya menulis dalam bahasa Indonesia: **balas dalam bahasa Indonesia yang sederhana**, dan jangan minta pemilik mengerjakan hal teknis yang bisa kamu kerjakan sendiri.

**Ada dua gaya, dipilih pemilik dengan menyebut namanya:** gaya pertama **Warna** (`panduan/gaya.md`) dan gaya kedua **Senja** (`panduan/gaya-senja.md`). Bila tidak disebut, pakai Warna. Batas 3 warna hanya untuk Warna.

Sebelum mengerjakan puisi baru, baca berurutan:

1. `panduan/gaya.md`: aturan gambar, caption, kamera, musik, dan thumbnail yang sudah disetujui pemilik. Untuk gaya Senja baca juga `panduan/gaya-senja.md`
2. `panduan/ekspresi-gerak.md`: ekspresi wajah dan gerak tokoh untuk kedua gaya, wajib dipakai supaya video tidak monoton
3. `panduan/kamera.md`: 8 angle, 6 gerakan kamera, dan aturan variasinya untuk kedua gaya, wajib dipakai
4. `panduan/kedalaman.md`: benda di depan kamera, cahaya mengikuti emosi, udara dan jarak, wajib dipakai
5. `panduan/alur-kerja.md`: langkah dari rekaman sampai video jadi
6. `panduan/sutradara.md`: mesin sutradara, satu pengatur untuk emosi, gambar, ekspresi, gerak, kamera, musik, dan SFX
7. `panduan/sfx.md`: daftar SFX dan aturan memakainya
8. `panduan/mesin.md`: cara kerja kode dan pelajaran teknis
9. `panduan/musik.md`: daftar musik, lisensi, dan giliran
10. `panduan/riwayat.md`: puisi yang sudah jadi, tokoh yang sudah dipakai, giliran musik berikutnya

## Aturan yang paling sering terlupa

- **Gaya Warna:** hanya **kuning, biru, pink** (palet di `base.js`), contoh `panduan/contoh-gaya.png`. **Gaya Senja:** cat air matahari terbenam, contoh `panduan/contoh-gaya-senja.jpg`.
- **Jangan ada judul** di atas video dan jangan ada kartu judul pembuka.
- Gambar berganti setelah kalimat selesai, **maksimal 7 detik**, dan isinya pas dengan kalimat yang dibacakan.
- **Setiap puisi memakai adegan dan tokoh baru.** Jangan memakai ulang adegan puisi lain; gaya dan warnanya tetap sama.
- **Ekspresi dan gerak harus beragam**: minimal 10 ekspresi dan 5 jenis gerak per puisi, dan minimal sepertiga gambar bertokoh memakai gerak berurutan.
- **Angle dan gerakan kamera harus beragam**: kode yang sama tidak berturut-turut, minimal 6 angle dan 4 gerakan per puisi, kalimat terkuat selalu gambar dekat. Angle digambar di adegannya, bukan hanya zoom.
- **Kedalaman dan cahaya:** benda depan di 10% sampai 35% gambar, cahaya mengikuti `emosi`, wajah tidak pernah gelap atau tertutup.
- **Puisi baru selalu lewat mesin sutradara** (`npm run sutradara -- 12 susun`). Hasilnya rancangan: betulkan seperti sutradara, jangan dipakai mentah.
- **SFX wajib ada, sedikit tetapi tepat**: hanya bunyi yang tampak atau disebut, kiasan tidak dibunyikan harfiah, dan **samar** di belakang suara puisi dan musik (`campur.sfx` 0,6, jangan dinaikkan tanpa diminta). Hanya dari `sfx/` (bebas hak cipta).
- Musik **berganti di tiap puisi**, bebas hak cipta, tidak berganti di tengah video.
- Thumbnail dibuat sekaligus dengan videonya: satu untuk tiap video.
- Kirim tiap video begitu jadi, jangan ditahan sampai semuanya selesai.
- Puisi karya penyair lain harus memuat kredit "Puisi karya ...".
- Rekaman suara diproses di komputer ini, tidak diunggah ke layanan lain.

## Perintah

```
npm run cek [-- 09]                  pastikan komputer ini menggambar sama dengan aslinya
npm run cek -- buat 10               simpan gambar acuan puisi yang baru selesai
npm run render -- 07 [c1 utuh]       render video ke hasil/
npm run lembar -- 07 potret          lembar kontak, WAJIB dilihat sebelum render
npm run adegan -- 07 landscape nama  lihat satu adegan
npm run thumbnail -- 07              thumbnail
npm run baru -- 10-judul rekaman.wav "Judul" [warna|senja]
npm run sutradara -- 12 [susun|periksa|papan|suara]   mesin sutradara; tanpa kata tambahan = yang belum beres
npm run senja                        pratinjau gaya Senja
npm run lukis -- 08                  lukis lapisan cat air (khusus puisi Senja)
npm run campur -- 08                 campur suara, musik, dan SFX
python alat/teks/waktu_kata.py 08    waktu tiap kata dari rekaman
```

Di Windows, bila `.venv` ada, pakai `.venv\Scripts\python`.

## Menjaga hasil tetap sama

- Jangan menaikkan versi di `package.json`, `package-lock.json`, atau `requirements.txt` tanpa diminta. Browser yang dipakai harus Chromium bawaan Playwright, bukan Chrome yang terpasang di komputer.
- Jangan mengubah file puisi yang sudah jadi kecuali pemilik minta. Bila diubah, jalankan `npm run cek -- buat <nomor>`. `rig.js` dan `latar.js` di `gaya/senja/` dipakai bersama puisi 08 dan 09: tambah saja, jangan ubah yang sudah ada.
- Setelah puisi baru selesai: perbarui `panduan/riwayat.md`, jalankan `npm run cek -- buat <nomor>`, lalu commit dan push. Pastikan `git status` tidak memuat file video.
- File video tidak masuk repo (GitHub menolak file di atas 100 MB); hasilnya ada di `hasil/`.
