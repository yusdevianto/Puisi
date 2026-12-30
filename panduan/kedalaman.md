# Kedalaman dan cahaya (puisi 12 ke atas, kedua gaya)

Disetujui pemilik 30 Desember 2026 untuk Warna dan Senja: **benda di depan kamera**, **cahaya mengikuti emosi**, serta **udara dan jarak**. Puisi lama tidak diubah.

Contoh sebelum dan sesudah: `contoh-kedalaman/warna.jpg` dan `contoh-kedalaman/senja.jpg`. Alatnya di `gaya/{warna,senja}/kedalaman.js`, aturannya di `alat/kedalaman.py`.

## 1. Benda di depan kamera

Tulis `'depan':'ranting'` di arahan baris `Z`, lalu gambar di adegannya sebagai lapisan **terakhir**. Mesin memburamkannya. Di potret, benda sudut otomatis pindah ke tepi yang terlihat dan mengecil.

| `depan` | Alat | Gaya |
|---|---|---|
| `ranting` | `rantingDepan(sisi)`, sudut atas | keduanya |
| `bunga` | `bungaDepan(sisi)`, sudut bawah | keduanya |
| `tirai` | `tiraiDepan(sisi)`, mengintip ke dalam kamar atau kenangan | keduanya |
| `pagar` | `pagarDepan()` sepanjang bawah layar | Warna |
| `kusen` | `...kusenDepan()`, tepi kiri dan kanan | Senja |
| `lain` | Gambar sendiri: `diSudut(isi, sisi, atas)` (Senja: `diSudut(L=>{...}, sisi, atas)`), atau lapisan di `DEPAN` | keduanya |

Di potret, layar hanya memuat bagian tengah: `tiraiDepan` di dua sisi hanya untuk adegan yang tokohnya berdekatan di tengah; selain itu pakai satu sisi saja.

`sisi` -1 kiri, 1 kanan. `atas` 1 atas, 0 bawah. Pilihan `{z:.8}` mengecilkan. Benda depan harus masuk akal di tempat itu: tirai di dalam rumah, ranting di luar. Warnanya gelap, supaya mata tetap ke tokoh.

Aturan yang diperiksa otomatis (puisi 12 gambar ke atas):

- Paling sedikit sepersepuluh dan paling banyak 35% gambar, tidak berturut-turut.
- Tidak untuk kamera `CU ECU DETAIL TIGA BAHU INTIP MATA FOKUS FOKUS_BALIK TEMBUS NAIK ATAS PANTUL OTS`: sudah punya benda depan, atau zoomnya membuat benda itu menutupi layar.

## 2. Cahaya mengikuti emosi

Terpasang sendiri dari `emosi` dan `kuat`; tidak perlu digambar.

| Cahaya | Emosi | Yang terlihat |
|---|---|---|
| `gelap` | sedih, hancur, sepi, cemas, kecewa, marah | Tepi gelap, tokoh tetap terang |
| `temaram` | rindu, lelah, doa | Tepi sedikit redup |
| `hangat` | bahagia, cinta, haru, harap | Cahaya hangat di sekitar tokoh |
| tidak ada | tenang, kaget | Seperti semula |

Titik yang tetap terang mengikuti titik kamera. Bila wajah tokoh tidak di sana, tulis sendiri: `'cahaya':'gelap,1130,520'`, atau dengan kekuatan `'cahaya':'gelap,1130,520,.8'`. `'cahaya':'-'` mematikannya, misalnya untuk adegan yang memang sudah digambar sangat gelap.

Cahaya otomatis itu halus. Untuk puncak yang lega, **langitnya juga digambar hangat**: Warna `langitHangat(x,y)` sebagai ganti `bg` dan `sun`; Senja `terangTepi(orang({...}),12,14)` memberi garis cahaya di tepi tokoh (0,16 bila cahaya dari belakang atas).

## 3. Udara dan jarak

Pakai di adegan luar yang luas: latar jauh lebih pudar, latar dekat lebih tegas.

- **Warna:** `pl(jauhkan(suarkota(840,P2,Y3,8),.6),.3)`, lalu `pl(kabut(800),.36)` di kakinya. Warna pudar bawaan `P4`; samakan dengan langitnya.
- **Senja:** `jauh(lap(.2,L=>bukit(...)),.7)`, lalu `kabut(.23,466,.6)`. Beri dua atau tiga lapis bukit, makin jauh makin besar angkanya. `debu(40)` untuk debu cahaya.

## Yang harus dihindari

- Buram di semua adegan, dan efek 3D penuh: merusak ciri kedua gaya.
- **Warna:** garis cahaya di tepi tokoh (memutus garis navy) dan gradasi lembut. Gelap dan terang harus bertingkat datar.
- Menggelapkan wajah. Yang gelap adalah tepi dan latarnya.
- Lapisan latar di `d` .45 ke atas pada Warna: gelapnya diletakkan tepat sebelum lapisan `d` .45 pertama, jadi latar harus di bawah itu.

## Memeriksa

`npm run adegan` tidak menampilkan cahaya dan letak benda depan yang benar. Pakai `npm run lembar`, landscape **dan** potret: wajah tidak tertutup benda depan, caption tetap terbaca.
