# PUISI

Pembuat video ilustrasi dari rekaman pembacaan puisi. Ada dua gaya gambar: **Warna** (2D datar kuning, biru, pink) dan **Senja** (cat air matahari terbenam). Semua dengan caption bergaya seni, kamera sinematik, musik, dan SFX bebas hak cipta. Sebuah mesin sutradara menyelaraskan semuanya dengan emosi puisi.

Repo ini berisi semua bahan untuk sembilan puisi yang sudah jadi (kode gambar, naskah, rekaman suara, audio final, thumbnail), 12 pilihan musik, font, dan panduan supaya Claude di komputer mana pun bekerja dengan gaya yang sama.

## Pasang di komputer baru (Windows)

Cara paling mudah: buka folder ini di Claude Code, lalu tulis **"pasang proyek ini dan jalankan cek"**. Kalau mau sendiri:

1. Pasang [Node.js](https://nodejs.org) versi 22 LTS dan [Git](https://git-scm.com/download/win).
2. Buka PowerShell, lalu:

   ```
   git clone https://github.com/yusdevianto/puisi.git
   cd puisi
   npm.cmd ci
   npm.cmd run pasang
   npm.cmd run cek
   ```

   Repo ini privat, jadi GitHub akan meminta login akun yang punya akses.

3. Hasil yang benar: `SAMA: 36 gambar cocok dengan aslinya`. Pemeriksaan pertama perlu beberapa menit karena gaya Senja dilukis dulu.

Sudah pernah memasang? Ambil versi terbaru dengan `git pull`, lalu `npm.cmd ci`.

Untuk **membuat puisi baru** perlu juga [Python](https://www.python.org/downloads/) 3.12 atau 3.13 (centang "Add python.exe to PATH"), lalu:

```
python -m venv .venv
.venv\Scripts\python -m pip install -r requirements.txt
```

macOS dan Linux memakai perintah yang sama, dengan `npm` dan `.venv/bin/python`.

## Membuat video

| Keinginan | Perintah |
|---|---|
| Semua video puisi 07 | `npm.cmd run render -- 07` |
| Hanya cuplikan 1 | `npm.cmd run render -- 07 c1` |
| Semua puisi | `npm.cmd run render -- semua` |
| Thumbnail | `npm.cmd run thumbnail -- 07` |

Hasilnya masuk ke folder `hasil`.

Untuk puisi baru, buka folder ini di Claude Code dan kirim rekaman beserta naskahnya, misalnya: *"buat puisi baru dari rekaman ini, gaya Senja, 1 video utuh dan 3 cuplikan"*. Tulis "gaya Warna" atau "gaya Senja"; bila tidak disebut, yang dipakai Warna. Claude membaca `CLAUDE.md` dan folder `panduan` secara otomatis.

## Seberapa sama hasilnya?

- **Puisi yang sudah ada:** suaranya disalin persis dari video asli. Gambar, gerakan, dan caption dihitung ulang oleh kode yang sama dengan browser yang versinya dikunci, jadi seharusnya tampak sama. File videonya sendiri tidak identik byte demi byte, karena proses kompresi berbeda di tiap komputer.
- **Satu perbedaan kecil yang diketahui:** di Cuplikan 1 "Puisi Menangis", lebar gelembung chat berbeda sedikit, karena repo mengikuti versi video utuhnya.
- **Gaya Senja** dilukis sekali di awal, jadi render pertamanya lebih lama (sekitar 10 sampai 15 menit untuk melukis).
- **Puisi baru:** gaya, warna, font, dan aturannya sama, tetapi adegannya memang digambar baru untuk tiap puisi.

## Isi folder

| Folder | Isi |
|---|---|
| `puisi/` | Satu folder per puisi: kode gambar, naskah, `video.json`, rekaman, audio final, thumbnail |
| `musik/` | 7 piano sedih, 5 backsound rotasi, 3 pilihan awal |
| `sfx/` | SFX siap pakai beserta sumber dan lisensinya |
| `gaya/` | Mesin kedua gaya: kuas cat air, tokoh, latar, ekspresi, kamera |
| `alat/` | Program render, thumbnail, campur suara, dan penyusun musik, SFX, dan mesin sutradara |
| `panduan/` | Aturan gaya, alur kerja, musik, dan riwayat |
| `font/` | Lemonada (lisensi OFL) |
| `arsip/` | Preview pertama dan dua video uji 5 detik |

## Hak cipta

Musik dan sampel alat musik: CC0 atau domain publik (rincian di `panduan/musik.md`). SFX: CC0 atau buatan sendiri (rincian di `sfx/sumber-dan-lisensi.md`). Font Lemonada: SIL Open Font License. Puisi "Renungan Indah" karya W.S. Rendra masih dilindungi hak cipta, jadi sebaiknya repo ini tetap privat.
