# Alur kerja puisi baru

Contoh nomor 08. Kerjakan berurutan; semua perintah dijalankan dari folder utama repo.

## 1. Siapkan folder

```
npm run baru -- 08-judul-puisi "rekaman.wav" "Judul Puisi"
```

Mesin terbaru disalin dari puisi 07 tanpa adegannya. Tulis naskah ke `naskah.txt`: persis seperti yang dibacakan, satu frasa per baris, baris kosong antarkalimat, `***` antarbait. Judul yang tidak dibacakan jangan ditulis.

## 2. Waktu tiap kata

```
python alat/teks/waktu_kata.py 08
```

Hasilnya `kata.json` (`[kata, jenis jeda, mulai, selesai]`, dalam waktu rekaman asli). Bila tidak ada naskah, skrip membuat `naskah-kasar.txt`; rapikan, simpan sebagai `naskah.txt`, lalu jalankan lagi. Periksa keluaran `kosong`: harus kosong. `--ulang` mendengarkan rekaman dari awal.

## 3. Rencana gambar

Isi `Z` di `rencana.py`, satu baris per gambar:

```
(waktu mulai, 'adegan', [x0,y0,zoom0, x1,y1,zoom1], 'transisi', fokus potret, 'posisi landscape', 'posisi potret', 'kalimat')
```

- Waktu mulai diletakkan di jeda sebelum kata pertama kalimat itu, selisih maksimal 7 detik.
- `' / '` memulai caption baru, `*kata*` memberi sorotan. Semua kata di `kata.json` harus terpakai berurutan; skrip menolak bila ada yang meleset atau terpotong.
- Set `END` (akhir video): sekitar 5 detik setelah kata terakhir.
- Kode posisi dan transisi ada di `mesin.md`.

Jalankan `python puisi/08-judul-puisi/rencana.py`. Skrip menulis `urut.js` dan `lines.js`, lalu mencetak jumlah gambar serta durasi terpanjang (harus 7 atau kurang).

## 4. Gambar adegan

Tulis adegan di `d1.js`, `d2.js`, dan seterusnya (daftarkan di `a.html` dan `t.html`). Lihat satu per satu:

```
npm run adegan -- 08 landscape namaadegan
npm run adegan -- 08 potret namaadegan:0.8
```

## 5. Periksa sebelum render

```
npm run lembar -- 08 landscape
npm run lembar -- 08 potret
```

Buka gambar di `hasil/periksa/` dan periksa **semuanya**: benda pas di tangan, wajah tidak tertutup caption, caption tidak bertumpuk, tidak ada tepi kosong, isi cocok dengan kalimatnya. Perbaiki dulu, baru render.

## 6. Musik

Tentukan giliran dari `riwayat.md` dan `musik.md`, lalu buat `musik.py` di folder puisi:

- **Musik rotasi:** contoh `puisi/06-*/musik.py`. Bagi puisi menjadi bagian `(mulai, akhir, emosi awal, emosi akhir)` dengan emosi 0 sampai 1.
- **Piano sedih:** contoh `puisi/07-*/musik.py`. Lagu yang lebih pendek dari puisinya disambung di titik yang sama nadanya (`alat/musik/cari_sambungan.py`).

Jalankan, lalu isi `video` di `video.json` (lihat bagian berikut) dan campur:

```
python puisi/08-judul-puisi/musik.py
npm run campur -- 08
```

Kekerasan akhir sekitar -14 LUFS.

## 7. video.json

| Kolom | Arti |
|---|---|
| `c0`, `c1` | Awal dan akhir potongan dalam detik video |
| `lim` | Caption berhenti di detik ini. Cuplikan tengah: sama dengan `c1`. Video sampai akhir: `null` |
| `suaraSampai` | Narasi dibisukan mulai detik ini, supaya kalimat berikutnya tidak ikut terdengar |
| `campur.geser` | Jeda pembuka, harus sama dengan `OFF` di `rencana.py` |
| `campur.musik` | Volume musik (0,66 sudah pas) |

## 8. Render dan kirim

```
npm run render -- 08 c1
```

Kirim tiap video begitu selesai, cuplikan dulu lalu yang utuh. Isi `thumb.js` dan jalankan `npm run thumbnail -- 08`, lalu salin hasilnya ke `puisi/08-*/thumbnail/`.

## 9. Simpan

1. Ubah audio final menjadi m4a (`ffmpeg -i audio/c1.wav -c:a aac -b:a 256k audio/c1.m4a`) dan sesuaikan `audio` di `video.json`, karena `.wav` tidak masuk repo.
2. Perbarui `riwayat.md`.
3. `npm run cek -- buat`, lalu commit dan push.
