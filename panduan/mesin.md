# Mesin gambar

File ini tentang gaya **Warna**. Mesin gaya Senja ada di `gaya-senja.md`; `rencana.py`, `video.json`, dan pelajaran rendernya sama.

Setiap adegan adalah fungsi JavaScript yang mengembalikan SVG untuk satu saat. Browser menggambarnya 30 kali per detik, lalu ffmpeg menyusunnya menjadi video. Tidak ada gambar dari AI atau stok.

## File di tiap puisi (bentuk terbaru, puisi 04 ke atas)

| File | Isi |
|---|---|
| `rencana.py` | Satu tempat untuk urutan gambar, kamera, transisi, dan caption. Menulis `urut.js` dan `lines.js`; jangan menyunting keduanya dengan tangan |
| `d1.js` ... | Adegan: `nama:o=>` mengembalikan SVG, didaftarkan ke `S` |
| `base.js` | Palet dan bentuk dasar (`p`, `ol`, `ln`, `c`, `g`, `petal`, `cloud`) |
| `alat.js` | Tokoh dan benda (`F`, `kel`, `kucing`, `rumahS`, `ranjang`, `lampu`, ...) |
| `mesin.js` | Kamera dan transisi (puisi Warna 12 ke atas memakai `gaya/warna/mesin.js` bersama) |
| `akhir.js` | Caption, kredit, dan `frame(t, potret, c0, c1, lim)` |
| `thumb.js` | Thumbnail |
| `video.json` | Daftar video, potongan waktu, dan audio |

Puisi 01 sampai 03 memakai bentuk lama tanpa `rencana.py`. Untuk puisi baru, selalu mulai dari puisi 07 lewat `npm run baru` (Senja: dari puisi 08).

## Menulis adegan

- Kanvas 1920x1080. `TT` = detik sejak adegan mulai, `DUR` = lamanya, `PR` = kemajuan 0 sampai 1.
- `pl(isi, d)` = lapisan parallax; `d` 0,1 untuk latar jauh sampai sekitar 0,9 untuk yang dekat. Latar harus melebihi kanvas (`bg()` sudah aman).
- `F('e', x, y, zoom, {pose, mood, A:[bahu, siku], f:1, nod, ns})` = tokoh, kaki di titik x,y, menghadap kiri; `f:1` menghadap kanan. `mood`: calm, happy, sad, cry, talk, open, angry. `pose:'sit'` untuk duduk.
- `tg(o)` memberi letak tangan supaya benda pas di genggaman.
- Puisi 12 ke atas juga memuat `gaya/warna/hidup.js` (Senja: `gaya/senja/hidup.js`): 16 ekspresi, `gerak`, `babak`, `jalan`, `lari`, `berpelukan`. Lihat `ekspresi-gerak.md`.
- Puisi 12 ke atas juga memuat `gaya/warna/kamera.js` (Senja: `gaya/senja/kamera.js`): alat angle seperti `gedungMiring`, `celahPintu`, `fotoTangan`, `genangan`, `gulir`. Lihat `kamera.md`.
- Puisi 12 ke atas juga memuat `kedalaman.js` di gaya masing-masing: benda depan, cahaya, dan kabut. Lihat `kedalaman.md`.
- Tokoh baru: tambah warna pakaian dan bentuk rambut di `alat.js` (`fig`, `headR`), serta rambut tampak depan di `RD`.
- Lapisan Senja boleh punya `ada(t)`: hanya tampil bila hasilnya benar. Dipakai untuk memutar gambar antara.
- Angka acak pakai `R()` dengan `sd=...` di awal, **jangan `Math.random()` atau `Date`**, supaya setiap gambar selalu sama.

## Kode di rencana.py

- **Transisi:** `c` potong langsung, `x` larut, `y` kilat kuning, `g` gelap, `w` geser, `k` kertas tersingkap, `z` menembus, `o` lingkaran, `h` hati, `a` awan naik, `b` sapuan burung, `p` kelopak bunga, `s` sapuan cepat, `t` masuk menembus jendela (setelah kamera `TEMBUS`).
- **Posisi landscape:** `TL TR ML MR BL BR T B LL RR XL XR BW MLw LLw TLs TRs MX MY LX`. Dua caption dalam satu gambar: `TLs LL`. Kata panjang mengecil di kotak sempit; pakai `MX`, `MY`, atau `LX`.
- **Posisi potret:** `T` atas, `B` bawah. Dua caption: `T B`. Posisi yang sama dua kali bisa bertumpuk.

## Pelajaran teknis

- Potret hanya melihat bagian adegan x 660-1260 dan y 85-1165. Letakkan tokoh utama di sana, dan geser dengan "fokus potret" bila perlu.
- Cahaya kuning transparan di atas biru menjadi abu-abu; pakai biru muda.
- Garis yang digambar bertahap: `stroke-dasharray "1 3"`, bukan `"1 1"`.
- `clipPath` memerlukan `id` yang unik di dalam satu adegan.
- `lim` di `video.json` juga mengatur lamanya memudar di akhir: `0` memudar 1,8 detik, `null` atau angka 0,9 detik.
- Render memakai 4 halaman browser sekaligus. Bila komputer berat: `HALAMAN=2`. Kecepatan di server 4 inti: cuplikan kurang dari 1 menit, video utuh 6 menit sekitar 6 menit.
- PC pemilik (Windows) berhasil merender puisi 08 dengan CPU dan `HALAMAN=8`: cuplikan sekitar 1 menit 10 detik, video utuh 4:41 sekitar 6,5 menit.
- Render dengan kartu grafis (NVENC) belum pernah berhasil dipakai di proyek ini. Yang paling berat adalah menggambar, jadi keuntungannya kecil.
