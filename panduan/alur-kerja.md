# Alur kerja puisi baru

Contoh nomor 10. Kerjakan berurutan; semua perintah dijalankan dari folder utama repo.

## 1. Siapkan folder

```
npm run baru -- 10-judul-puisi "rekaman.wav" "Judul Puisi" warna
```

Kata terakhir adalah gayanya: `warna` (bawaan, mesin puisi 07) atau `senja` (mesin puisi 08, baca `gaya-senja.md`). Adegan lama tidak ikut tersalin. Tulis naskah ke `naskah.txt`: persis seperti yang dibacakan, satu frasa per baris, baris kosong antarkalimat, `***` antarbait. Judul yang tidak dibacakan jangan ditulis.

## 2. Waktu tiap kata

```
python alat/teks/waktu_kata.py 10
```

Hasilnya `kata.json` (`[kata, jenis jeda, mulai, selesai]`, dalam waktu rekaman asli). Bila tidak ada naskah, skrip membuat `naskah-kasar.txt`; rapikan, simpan sebagai `naskah.txt`, lalu jalankan lagi. Periksa keluaran `kosong`: harus kosong. `--ulang` mendengarkan rekaman dari awal.

## 3. Rencana gambar

Mulai dengan `npm run sutradara -- 10 susun`: `Z`, `PUNCAK`, `MUSIK`, dan `END` terisi rancangan pertama, lengkap dengan emosi, ekspresi, gerak, kamera, dan SFX. Lalu betulkan sebagai sutradara menurut `sutradara.md`. Yang di bawah ini berlaku saat menyunting `Z`, satu baris per gambar:

```
(waktu mulai, 'adegan', 'KODE,x,y', 'transisi', fokus potret, 'posisi landscape', 'posisi potret', 'kalimat', {arahan})
```

- Waktu mulai diletakkan di jeda sebelum kata pertama kalimat itu, selisih maksimal 7 detik.
- `' / '` memulai caption baru, `*kata*` memberi sorotan. Semua kata di `kata.json` harus terpakai berurutan; skrip menolak bila ada yang meleset atau terpotong.
- Set `END` (akhir video): sekitar 5 detik setelah kata terakhir.
- Kode posisi dan transisi ada di `mesin.md`.

Jalankan `python puisi/10-judul-puisi/rencana.py`. Skrip menulis `urut.js` dan `lines.js`, lalu mencetak jumlah gambar serta durasi terpanjang (harus 7 atau kurang).

Skrip berhenti bila emosi, ekspresi, gerak, kamera, atau SFX belum memenuhi aturan. Lihat hasil keseluruhannya dengan `npm run sutradara -- 10 papan` sebelum menggambar.

## 4. Gambar adegan

Tulis adegan di `d1.js`, `d2.js`, dan seterusnya (daftarkan di `a.html` dan `t.html`). Lihat satu per satu:

```
npm run adegan -- 10 landscape namaadegan
npm run adegan -- 10 potret namaadegan:0.8
```

## 5. Periksa sebelum render

```
npm run lembar -- 10 landscape
npm run lembar -- 10 potret
```

Buka gambar di `hasil/periksa/` dan periksa **semuanya**: benda pas di tangan, wajah tidak tertutup caption, caption tidak bertumpuk, tidak ada tepi kosong, isi cocok dengan kalimatnya. Perbaiki dulu, baru render.

## 6. Musik dan SFX

Isi `video` di `video.json` (bagian 7), lalu satu perintah membuat musik, SFX, dan campurannya:

```
npm run sutradara -- 10 suara
```

Kekerasan akhir sekitar -14 LUFS. Bila hanya SFX yang diubah: `npm run sutradara -- 10 suara --sfx`.

### Cara lama: musik ditulis sendiri

Bila musik otomatis kurang pas, buat `musik.py` di folder puisi; `suara` akan memakainya. Tentukan giliran dari `riwayat.md` dan `musik.md`, lalu ikuti contoh:

- **Musik rotasi:** contoh `puisi/06-*/musik.py`. Bagi puisi menjadi bagian `(mulai, akhir, emosi awal, emosi akhir)` dengan emosi 0 sampai 1.
- **Piano sedih:** contoh `puisi/07-*/musik.py`. Lagu yang lebih pendek dari puisinya disambung di titik yang sama nadanya (`alat/musik/cari_sambungan.py`).

Jalankan, lalu isi `video` di `video.json` (lihat bagian berikut) dan campur:

```
python puisi/10-judul-puisi/musik.py
npm run campur -- 10
```

Kekerasan akhir sekitar -14 LUFS.

## 7. video.json

Isi satu baris `video` untuk tiap cuplikan dan satu untuk yang utuh.

| Kolom | Arti |
|---|---|
| `c0`, `c1` | Awal dan akhir potongan dalam detik video |
| `lim` | Caption berhenti di detik ini. Cuplikan tengah: sama dengan `c1`. Video sampai akhir: `null` |
| `crf` | Boleh kosong. `24` untuk video sekitar 10 menit supaya filenya lebih kecil |
| `suaraSampai` | Narasi dibisukan mulai detik ini, supaya kalimat berikutnya tidak ikut terdengar |
| `campur.geser` | Jeda pembuka, harus sama dengan `OFF` di `rencana.py` |
| `campur.musik` | Volume musik (0,66 sudah pas) |
| `campur.sfx` | Volume SFX (bawaan 0,6: samar, jangan dinaikkan tanpa diminta). Tanpa kolom ini, SFX tidak dipakai |

## 8. Render dan kirim

```
npm run render -- 10 c1
```

Bila komputer pemilik tersedia, render di sana; bila tidak, di server. Bila render dihentikan lalu diulang, pastikan proses ffmpeg yang lama sudah mati, karena bisa merusak file baru. Sebelum mengirim, putar seluruh isi video utuh dengan `ffmpeg -v error -i video.mp4 -f null -`; harus tanpa pesan.

Kirim tiap video begitu selesai, cuplikan dulu lalu yang utuh. Isi `thumb.js` dan jalankan `npm run thumbnail -- 10`, lalu salin hasilnya ke `puisi/10-*/thumbnail/`.

## 9. Simpan

1. Ubah audio final menjadi m4a (`ffmpeg -i audio/c1.wav -c:a aac -b:a 256k audio/c1.m4a`) dan sesuaikan `audio` di `video.json`, karena `.wav` tidak masuk repo.
2. Perbarui `riwayat.md`.
3. `npm run cek -- buat 10`, lalu commit dan push.
