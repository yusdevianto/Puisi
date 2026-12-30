# Mesin sutradara (puisi 12 ke atas, kedua gaya)

Satu pengatur yang menyelaraskan **emosi, gambar, ekspresi, gerak, kamera, transisi, musik, dan SFX** mengikuti kalimat yang dibacakan. Semua keputusan ada di satu tempat: `rencana.py`. Puisi 01 sampai 11 tidak memakainya dan tidak berubah.

## Perintah

| Perintah | Yang terjadi |
|---|---|
| `npm run sutradara -- 12` | Daftar yang sudah dan belum beres, lalu langkah berikutnya |
| `npm run sutradara -- 12 susun` | Membaca naskah dan waktu kata, menulis rancangan pertama ke `rencana.py`. `--ulang` merancang dari awal (yang lama disimpan di `rencana-lama.py`) |
| `npm run sutradara -- 12 periksa` | Menjalankan `rencana.py`: semua aturan wajib diperiksa, lalu ditulis `arahan.json` |
| `npm run sutradara -- 12 papan` | Satu gambar berisi kurva emosi, kamera, ekspresi, gerak, latar, dan efek sepanjang video |
| `npm run sutradara -- 12 suara` | Membuat musik dan SFX, lalu mencampurnya dengan suara. `--sfx` hanya mengulang SFX dan campurannya |

## Pembagian tugas

**Mesin merancang, Claude yang menyutradarai.** Mesin mengenali emosi dari kamus kata, jadi ia tidak paham kiasan, sindiran, atau cerita yang tersirat. Setelah `susun`, wajib:

1. Baca seluruh naskah, tentukan garis besarnya: di mana tenang, di mana naik, di mana puncaknya.
2. Betulkan `emosi` dan `kuat` yang meleset, lalu pastikan `PUNCAK` memang kalimat terkuat. Mengubah emosi berarti ikut mengubah raut, gerak, kamera, dan SFX-nya.
3. Ganti nama adegan supaya jelas, dan isi `gambar` di tiap baris: satu kalimat tentang apa yang terlihat. Adegan dan tokoh selalu baru.
4. Buang SFX yang kiasannya keliru. "Pintu hati" bukan pintu.
5. Jalankan `periksa` sampai lulus dan lihat `papan`: kurvanya harus bercerita, bukan datar.

## Satu baris di `Z`

```
(12.4,'surat','FOKUS','x',960,'TR','T','kubaca lagi *suratmu*',
 {'emosi':'rindu','kuat':.45,'raut':'rindu','gerak':'babak','sfx':['hujan','buka-halaman@suratmu'],'gambar':'Tokoh membuka surat di ambang jendela'}),
```

| Isi | Arti |
|---|---|
| `emosi` | `tenang bahagia cinta rindu haru sedih hancur sepi kecewa cemas kaget marah lelah tekad harap doa` |
| `kuat` | 0 sampai 1. Mengatur naik turunnya musik dan kerasnya SFX. Puncak .85 ke atas, awal puisi sekitar .25 |
| `raut` | Ekspresi dari `ekspresi-gerak.md` (atau `gaya-senja.md`). `'-'` = tidak ada tokoh di gambar |
| `gerak` | Gerak dari `ekspresi-gerak.md`; `'diam'` = hanya kedip dan napas |
| `sfx` | Lihat `sfx.md` |
| `depan` | Benda di depan kamera, lihat `kedalaman.md`; `'-'` = tidak ada |
| `cahaya` | Boleh kosong: mengikuti `emosi`. Untuk mengatur sendiri lihat `kedalaman.md` |
| `gambar` | Isi adegan dalam satu kalimat |

`MUSIK` di atas `Z` memakai nama dari `musik.md`. `susun` mengisinya menurut giliran di `riwayat.md`; tulis di `video.json` bagian `musik` lebih dulu bila pemilik memilih sendiri.

## Yang diperiksa otomatis

- Kamera: semua aturan di `kamera.md`.
- Ekspresi: minimal 10 jenis (lebih sedikit untuk puisi pendek), tidak sama berturut-turut, dan memang ada di gaya itu.
- Gerak: minimal sepertiga gambar bertokoh, minimal 5 jenis, gerak siap pakai paling banyak 2 kali, dan selesai sebelum gambar berganti.
- SFX: aturan di `sfx.md`.
- Benda depan dan cahaya: aturan di `kedalaman.md`.
- Gambar paling lama 7 detik.
- `npm run sutradara -- 12` juga membandingkan `d1.js` dengan arahannya: adegan yang belum digambar, serta raut, gerak, atau benda depan yang tidak dipakai di kodenya.

## Musik otomatis

`suara` menyusun musik dari kurva `kuat`: Embun dan Badai disusun ulang mengikuti emosi, sedangkan lagu piano disambung di titik yang nadanya sama lalu volumenya mengikuti emosi. Tidak perlu lagi menulis `musik.py`. Bila folder puisi punya `musik.py`, file itu yang dipakai. Dengarkan sambungan yang kemiripannya di bawah 0,6.

Volume campuran ada di `video.json` bagian `campur`: `musik` .66 dan `sfx` 0,6 (samar, permintaan pemilik; jangan dinaikkan tanpa diminta). Tanpa `sfx`, campuran sama seperti puisi lama.

## File

`alat/sutradara.py` (perancang dan pemeriksa), `alat/kedalaman.py` (cahaya dan benda depan), `alat/emosi.py` (kamus emosi dan kata ke SFX; tambah kata baru di sini), `alat/musik/otomatis.py`, `alat/sfx/`, `alat/sutradara.js` (perintah dan papan).
