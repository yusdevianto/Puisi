# Angle dan gerakan kamera (puisi 12 ke atas, kedua gaya)

Disetujui pemilik 30 Desember 2026 untuk Warna dan Senja. Alasannya: di puisi 04 sampai 11 hampir semua gambar hanya zoom pelan, sehingga video terasa monoton. Puisi lama tidak diubah.

Contoh jadi: `contoh-kamera/warna.jpg` dan `contoh-kamera/senja.jpg`. Kodenya: `contoh-kamera/warna.js` dan `contoh-kamera/senja.js` (satu adegan per kode, untuk ditiru caranya, bukan disalin; tokoh dan tempat tetap baru di tiap puisi).

## Aturan wajib

`rencana.py` memeriksanya lewat `alat/kamera.py` dan berhenti bila belum terpenuhi:

1. Kamera ditulis sebagai **kode**, dan kode yang sama tidak dipakai dua kali berturut-turut.
2. Kamera dasar (`I O G H`) paling banyak 35% dari semua gambar.
3. Minimal **6 dari 8 angle** dan **4 dari 6 gerakan** dipakai (lebih sedikit untuk puisi di bawah 24 gambar).
4. Kalimat terkuat ditulis di `PUNCAK=['namaadegan', ...]` dan wajib gambar dekat: `CU`, `ECU`, `DETAIL`, atau `TIGA`.
5. `TEMBUS` selalu diikuti adegan bertransisi `'t'`.

Pilih angle dari **arti kalimatnya**, bukan sekadar mengejar jumlah. Selingi jauh, sedang, dan dekat.

## Cara menulis

Kolom ketiga di `Z`: `'KODE'` atau `'KODE,x,y'`. `x,y` = titik yang dituju, satuan 1920x1080 untuk kedua gaya (titik Senja dikali 1,43). Bawaan 960,580.

```
(12.4,'surat','FOKUS','x',960,'TR','T','...'),
(17.0,'jendelanya','TEMBUS,1090,565','x',1090,'BL','B','...'),
(21.5,'kamarnya','DRIFT,1000,560','t',1010,'TR','T','...'),
```

## 8 angle

Angle harus **digambar** di adegannya. Kode kamera hanya menambah gerak dan keburaman yang pas; `BAWAH` pada adegan yang digambar lurus dari depan tidak akan terlihat dari bawah.

| Kode | Cocok untuk | Cara menggambar | Alat di `kamera.js` |
|---|---|---|---|
| `BAWAH,x` | Berani, bangkit, megah | Tokoh besar terpotong di bawah, dagu naik, gedung menyempit ke atas | `gedungMiring` |
| `ATAS,x,y` | Damai, kenangan berdua, pasrah | Alas memenuhi layar, tanpa langit, tokoh berbaring | `tikar`, `tidur` (Warna), `putar` (Senja), `bungaA` |
| `BAHU` | Percakapan, perpisahan | Punggung raksasa di `d` 0,95 ke atas, lawan bicara di `d` .7 | `blk` (Warna), `v:'belakang'` (Senja) |
| `INTIP,x,y` | Rahasia, kesepian | Celah pintu di `d` 1 | `celahPintu` |
| `MATA,x,y` | Penonton menjadi tokoh | Hanya tangan tokoh yang terlihat | `fotoTangan` |
| `DETAIL,x,y` | Puncak emosi | Satu wajah, tangan, atau benda memenuhi layar | `mukaDekat` |
| `JAUH` | Kecil di dunia yang luas | Tokoh sekitar 0,3 ukuran biasa | |
| `PANTUL,x,y` | Kenangan, isi hati | Tokoh hanya terlihat kakinya, wajahnya di air | `genangan` |

## 6 gerakan

| Kode | Yang terjadi | Syarat adegan |
|---|---|---|
| `FOKUS`, `FOKUS_BALIK` | Benda depan tajam lalu fokus pindah ke tokoh, atau sebaliknya | Benda di `d` 0,95 ke atas, tokoh di `d` .5 sampai .8, tidak saling menutupi |
| `NAIK,x,y` | Mulai dekat di tokoh, terbuka ke seluruh tempat | Tokoh digambar kecil, `x,y` di badannya |
| `TEMBUS,x,y` | Kamera masuk menembus jendela atau pintu | `x,y` di tengah jendela. Adegan berikutnya bagian dalamnya, transisi `'t'` |
| `IKUT` | Kamera berjalan di samping tokoh | Tokoh `jalan({...})` di tempat, dunia digulirkan dengan `gulir`; lapisan dekat lebih cepat |
| `TIGA,x,y` | Jauh, sedang, dekat dalam satu gambar | `x,y` tepat di wajah. Gambar minimal 4 detik |
| transisi `'s'` | Sapuan cepat ke adegan berikutnya | Untuk dua orang atau dua tempat yang bertentangan; paling banyak 3 kali per puisi |

## Kode lain

`WIDE CU ECU OTS LOW HIGH DUTCH TILT_UP TILT_DOWN PULL PUSH TRACK DRIFT ORBIT DOLLY` kini bisa dipakai di kedua gaya. Artinya ada di tabel `gaya-senja.md`.

## Kedalaman dan fokus

Keburaman mengikuti `d` lapisan: di bawah .45 latar, .45 sampai .9 tokoh, .9 ke atas depan. Hanya `BAHU INTIP MATA IKUT FOKUS FOKUS_BALIK` yang memakainya. Jangan menaruh lantai atau dinding di `d` .45 sampai .9 bila ingin ikut buram.

## Memeriksa

- `npm run adegan` **tidak** menampilkan kamera. Pakai `npm run lembar`, dan untuk gerakan lihat beberapa saat: `npm run lembar -- 12 landscape t 33 34.6 36`.
- **Potret:** kolom "fokus potret" harus `x` subjeknya (jendela untuk `TEMBUS`, wajah untuk `BAHU` dan `FOKUS`), karena layar potret hanya memuat bagian tengah. Dekatkan benda dan tokohnya.
- Caption tidak boleh menutupi wajah. Pada `DETAIL`, `CU`, dan `TIGA` taruh di paling atas atau bawah.
- Senja: naikkan `ss` tokoh yang di-zoom besar (`NAIK`, `TIGA`, `TEMBUS` sekitar 3 sampai 4), dan `ss:1` untuk tokoh yang memang digambar raksasa.
- `gulir` Senja: panjang ulangan `P` minimal 1524 dan jarak benda membagi `P` rata.

## Mesin

Puisi Warna 12 ke atas memakai `gaya/warna/mesin.js` bersama, tidak lagi menyalin `mesin.js`. Opsi baru di `SHOTS[i][2]` untuk kedua mesin: `fokus:[awal,akhir]` (0 latar, 1 tokoh, 2 depan), `buram`, `potong:[[bagian,x,y,zoom],...]`, `pot` (sisa zoom di potret, bawaan .38), serta `klip` pada lapisan Senja. Tanpa opsi itu hasilnya sama seperti sebelumnya. Bila mengubah kamera, ubah kedua mesin.
