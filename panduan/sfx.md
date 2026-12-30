# SFX (puisi 12 ke atas, kedua gaya)

SFX membuat penonton merasa berada di dalam gambar. Suara puisi yang utama, lalu musik, dan SFX paling belakang: **samar, sedikit, tetapi tepat**. Pemilik sudah menolak SFX yang menonjol karena memecah fokus dari suara dan musik. Ukurannya: SFX terasa kalau dicari, tidak menarik perhatian sendiri.

## Cara menulis

Di `rencana.py`, bagian `sfx` tiap baris (lihat `sutradara.md`):

| Tulisan | Arti |
|---|---|
| `'hujan'` | Suara latar, sepanjang gambar itu. Gambar berurutan dengan latar yang sama menyambung tanpa putus |
| `'pintu-buka@pintu'` | Efek berbunyi tepat saat kata "pintu" dibacakan |
| `'dentum@0'`, `'kaca-pecah@1.5'` | Detik ke-0 atau 1,5 sejak gambar muncul |
| `'naik@-3'` | 3 detik sebelum gambar berakhir. Khusus kelompok transisi, `'desir@-0.3'` berarti 0,3 detik sebelum gambar muncul |
| `'hujan*0.6'`, `'isak@1*0.5'` | Lebih pelan (di bawah 1) atau lebih keras |

## Aturan

1. **Benda dan tindakan yang terlihat saja.** Bunyikan yang tampak di gambar atau disebut kalimatnya. Kiasan tidak dibunyikan harfiah: "hatiku pecah" memakai `dentum-lembut` atau diam, bukan kaca pecah.
2. **Satu tempat, satu suara latar.** Paling banyak 2 sekaligus. Pertahankan selama tempatnya sama; hilangkan saat pindah ke dalam pikiran.
3. **Efek sekali bunyi rata-rata paling banyak satu tiap 10 detik**, dan paling banyak 3 dalam satu gambar. Efek yang sama tidak diulang dalam 8 detik.
4. **Efek sinematik hanya untuk puncak dan perpindahan:** `naik` lalu `dentum` di kalimat paling menghancurkan, `cahaya` di doa atau lega, `mimpi` dan `gema-balik` saat masuk kenangan, `desir` bersama transisi sapuan.
5. **Beri keheningan.** Sesudah pukulan besar, biarkan satu atau dua gambar tanpa efek. Diam sering lebih kuat.
6. Efek keras (`guntur`, `pintu-banting`, `kaca-pecah`, `klakson`) diletakkan di jeda, bukan di atas kata.
7. Tangis, tawa, dan bisik memakai suara orang lain: pelankan (`*0.5`) supaya tidak terdengar seperti pembacanya.
8. Efek berirama (`detak-jam`, `jantung`) tidak dipakai bersama musik berirama cepat lebih dari satu gambar.

Yang diperiksa otomatis: nama dan kata yang salah tulis, jumlah terlalu ramai, pengulangan rapat, dan puisi yang sama sekali tanpa SFX. Sisanya tanggung jawab sutradara.

SFX dilembutkan di wilayah nada suara manusia dan mengecil lagi saat ada kata. Kerasnya diatur `campur.sfx` di `video.json` (bawaan 0,6; jangan dinaikkan tanpa diminta pemilik) dan mengikuti `kuat` tiap gambar.

## Daftar

Berkasnya di `sfx/`, bisa langsung diputar.

<!-- daftar -->
**107 suara: 22 suara latar dan 85 efek sekali bunyi.**

### Suara latar

| Kelompok | Nama |
|---|---|
| Alam | `angin` lembut, `angin-kencang` melolong, `badai` hujan dengan guntur, `gerimis` rintik halus, `hujan` tenang dan merata, `hujan-deras` lebat, `ombak` di pantai, `sungai` mengalir kecil |
| Hewan | `burung-pagi` kicau pagi, `jangkrik` malam sunyi, `kodok` malam di sawah |
| Tempat | `anak-bermain` taman atau halaman sekolah, `api-unggun` api berderak, `kafe` obrolan samar, `keramaian` orang banyak, `kereta-dalam` di dalam gerbong, `kipas-angin` kamar panas dan sepi, `kota` jalan raya |
| Buatan | `bawah-air` teredam seperti di dalam air, `bintang` udara malam berkelip, sunyi dan luas, `gemuruh` gemuruh rendah yang gelisah, `udara` udara ruangan sunyi |

### Efek sekali bunyi

| Kelompok | Nama |
|---|---|
| Alam | `cipratan` jatuh ke air, `guntur` dekat, keras, `guntur-jauh` bergemuruh jauh, `tetes-air` satu tetes |
| Hewan | `anjing` menggonggong, `ayam-berkokok` subuh, `camar` pantai, `gagak` suram, `kucing` mengeong, `sayap-burung` burung terbang |
| Tempat | `kembang-api` perayaan |
| Rumah | `aduk-gelas` kopi atau teh diaduk, `air-mendidih` di dapur, `denting-gelas` gelas beradu, `detak-jam` menunggu, `jam-dentang` jam besar berdentang, `kaca-pecah` berkeping, `keran` air mengalir, `ketuk-pintu` diketuk, `korek-api` dinyalakan, `kunci` gemerincing, `laci` dibuka, `menggoreng` di dapur, `pintu-banting` dibanting, `pintu-buka` berderit, `pintu-tutup` pelan, `piring` makan bersama, `tuang-air` dituang ke cangkir |
| Benda | `bel-pintu` tamu datang, `bel-sepeda` masa kecil, `buka-halaman` buku atau surat, `gunting` memotong, `kamera` memotret, `koin` uang jatuh, `lonceng` menara, `lonceng-angin` teras yang tenang, `mengetik` papan ketik, `menulis` pena di kertas, `notifikasi` pesan masuk, `ponsel-getar` di atas meja, `remas-kertas` surat diremas, `resleting` koper atau jaket, `robek-kertas` surat disobek, `telepon-berdering` telepon lama |
| Tubuh | `denging` telinga berdenging setelah kabar buruk, `jantung` detak jantung tenang, 4 detak, `jantung-cepat` detak jantung cemas, 7 detak |
| Manusia | `bayi-menangis` bayi, `hela-napas` lelah atau lega, `isak` tangis pelan, `napas` tenang, `sorak` kemenangan, `tawa-anak` ceria, `tawa-kecil` hangat, `tepuk-tangan` penonton, `terkesiap` terkejut |
| Langkah | `daun-kering` di daun kering, `langkah` di lantai, `langkah-air` di genangan, `langkah-kerikil` di jalan berkerikil, `lari` berlari |
| Perjalanan | `kapal` pelabuhan, `kereta-lewat` melintas, `klakson` jalan macet, `klakson-kereta` berangkat, `mobil-lewat` satu mobil, `mobil-nyala` mesin dinyalakan, `motor-lewat` satu motor, `pesawat` melintas di atas, `sepeda` dikayuh, `sirene` ambulans |
| Transisi | `desir` desir lembut, transisi halus, `desir-cepat` desir cepat, sapuan kamera, `desir-panjang` desir panjang, melewati waktu, `masuk` udara tersedot masuk, kamera menembus |
| Tekanan | `dentum` dentum rendah, kalimat paling berat, `dentum-lembut` dentum halus seperti dada tertekan, `naik` ketegangan naik 3 detik, berhenti tepat sebelum puncak, `naik-panjang` ketegangan naik 6 detik, `runtuh` nada jatuh, harapan runtuh |
| Kenangan | `gema-balik` gema terbalik, ingatan kembali, `mimpi` denting naik, masuk ke mimpi atau kenangan |
| Cahaya | `cahaya` paduan nada hangat mengembang, doa dan lega, `kilau` kilau halus, harapan atau keajaiban, `lonceng-halus` satu denting lembut, kata yang penting |
<!-- /daftar -->

## Menambah suara

`python alat/sfx/tambah.py` (petunjuknya muncul bila dijalankan tanpa isi), lalu `python alat/sfx/panduan_sfx.py`. **Hanya CC0, domain publik, atau rekaman sendiri**; periksa lisensi di halaman aslinya, jangan percaya judul saja. Bila katanya sering muncul di puisi, tambahkan juga di `alat/emosi.py` supaya dikenali `susun`.
