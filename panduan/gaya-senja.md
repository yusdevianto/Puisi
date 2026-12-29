# Gaya kedua: Senja

Pemilik memilih gaya dengan menyebut namanya:

| Nama | Tampilan | Panduan | Contoh |
|---|---|---|---|
| **Warna** (gaya pertama) | 2D datar, hanya kuning, biru, pink | `gaya.md` | `contoh-gaya.png` |
| **Senja** (gaya kedua) | Cat air saat matahari terbenam, garis tinta cokelat | file ini | `contoh-gaya-senja.jpg` |

Aturan lain (kamera, pergantian gambar, tokoh baru di tiap puisi, musik, thumbnail, tanpa judul) sama untuk kedua gaya. Batas 3 warna hanya berlaku untuk Warna.

## Ciri Senja

- Langit ungu muda ke pink, oranye, lalu kuning; matahari krem besar dengan sinar melebar; awan bergumpal ungu dan oranye bertepi krem.
- Cat air: warna bergradasi, noda cat, pigmen lebih pekat di tepi, tekstur kertas. Tidak ada bidang warna polos.
- Garis tinta cokelat tua (navy untuk pakaian biru) yang tebal tipisnya berubah. Garis latar lebih tipis dan putus-putus.
- Tokoh: kepala agak besar, mata kecil, pipi merona, lipatan baju, cahaya krem di sisi yang menghadap matahari, bayangan panjang di lantai.
- Caption pratinjau: huruf sambung krem (`font/Senja.ttf`, Playwrite DE VA, lisensi OFL) dengan bayangan cokelat lembut.

## Kode

- `gaya/senja/kuas.js`: kuas. `kur("x,y x,y !x,y")` membuat bentuk (`!` = sudut tajam), `Lukis.cat()` sapuan cat air, `Lukis.garis()` garis tinta, `tempel()` meletakkan lukisan di SVG 1920x1080.
- `gaya/senja/pratinjau.js`: adegan contoh. Tiap bagian yang bergerak dilukis terpisah.
- `npm run senja` membuat video 3 detik di `hasil/gaya-senja/`; `npm run senja -- gambar 2.8` satu gambar.
- Lukisan disimpan di `hasil/gaya-senja/lukisan` dan hanya dilukis ulang bila kodenya berubah.

## Status

Baru ada pratinjau, belum dipakai untuk puisi utuh. `npm run baru` masih menyiapkan gaya Warna. Untuk puisi Senja pertama: muat `kuas.js` di `a.html`, lukis bagian adegan lebih dulu, lalu pakai `tempel()` di dalam `pl()` supaya kamera, transisi, dan waktu caption tetap memakai mesin yang ada.
