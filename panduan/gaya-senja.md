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

| File | Isi |
|---|---|
| `gaya/senja/kuas.js` | Kuas cat air dan garis tinta. **Jangan diubah**: semua lukisan harus dilukis ulang |
| `gaya/senja/rig.js` | Tokoh: `orang({siapa, x, y, s, pose, raut, v, A, B, T, d})` |
| `gaya/senja/latar.js` | Langit, kota, lantai, dinding, perabot, pohon, hujan, cahaya |
| `gaya/senja/mesin.js` | Kamera, transisi, caption, dan `frame()` |
| `alat/lukis.js` | Melukis semua lapisan sekali, disimpan di `hasil/lukisan/` |
| `gaya/senja/pratinjau.js` | Pratinjau 3 detik (`npm run senja`) |

Contoh lengkap: `puisi/08-ternyata-aku-salah-memercayaimu/`.

## Membuat puisi Senja baru

1. `npm run baru` masih menyiapkan gaya Warna. Setelah dijalankan, hapus `alat.js`, `mesin.js`, `akhir.js` dari folder puisi, salin `a.html`, `t.html`, dan `thumb.js` dari puisi 08, lalu isi `"gaya": "senja"` di `video.json`.
2. Satu adegan = fungsi yang mengembalikan **daftar lapisan**, dari jauh ke dekat: `nama:()=>[LG(...), lap(.4, L=>{...}), O({...}), hujan(...)]`. `lap(d, lukis, gerak)`: `d` parallax, `lukis` digambar sekali, `gerak(t)` mengembalikan transform. `hidup(d, t=>svg)` untuk yang berubah tiap saat.
3. Satuan adegan **1344x756**, pusat x=672. Potret hanya melihat x 462 sampai 882.
4. `npm run lukis -- 08` melukis yang belum ada (sekitar 10 menit untuk 75 adegan; sesudahnya hanya yang berubah). Perintah lembar, adegan, thumbnail, dan render menjalankannya otomatis.
5. Posisi caption di `rencana.py`: `A` atas, `BB` bawah, `KI KIt KIb` kiri atas/tengah/bawah, `KA KAt KAb` kanan. Jangan memakai posisi yang sama dua kali dalam satu gambar.

- `siapa`: `dia` (gadis), `ia` (laki-laki), `lain` (perempuan lain). Untuk puisi berikutnya buat pakaian dan rambut baru (`TOKOH` dan bentuk rambut di `rig.js`).
- `pose`: berdiri, jalan, lari, duduk, lantai, peluklutut, berlutut, bersila. `v`: samping (bawaan), `depan`, `belakang`. `tua:1` memutihkan rambut (tampak belakang).
- `raut`: tenang, senyum, bahagia, sedih, pejam, nangis, bicara, kaget, marah, damai, isak.
- `orang()` memberi `.tg` dan `.tj` (letak tangan) untuk benda yang dipegang.

## Pelajaran

- Dinding tanpa lantai: isi `y:900` supaya tidak ada pita putih di bawah.
- Cahaya (`nyala`) memakai gradasi lembut; lingkaran bertumpuk tampak seperti cincin.
- Kecepatan di server 4 inti: cuplikan sekitar 1,5 menit.

## Status

Dipakai pertama kali untuk puisi 08.
