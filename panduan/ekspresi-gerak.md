# Ekspresi dan gerak tokoh

Disetujui pemilik 30 Desember 2026 untuk kedua gaya. Tujuannya: **video tidak monoton**. Berlaku untuk puisi 12 ke atas; puisi 01 sampai 11 tidak diubah.

Kodenya di `gaya/warna/hidup.js` dan `gaya/senja/hidup.js`. `npm run baru` sudah memuatnya otomatis, jadi langsung bisa dipakai di `d1.js`.

## Aturan wajib

Puisi 10 dan 11 hanya memakai 6 sampai 8 ekspresi dan hampir semua tokohnya diam. Fitur yang ada tidak cukup kalau tidak dipakai, jadi saat menyusun adegan:

1. **Ekspresi mengikuti kalimat.** Tulis dulu emosi tiap kalimat di rencana, baru pilih wajahnya. Satu puisi memakai **minimal 10 ekspresi berbeda**, dan ekspresi yang sama tidak dipakai di dua gambar berturut-turut.
2. **Minimal sepertiga gambar bertokoh memakai gerak berurutan** (`gerak`, `babak`, `jalan`, `lari`, `berpelukan`, `putar`). Sisanya tetap hidup lewat kedip, napas, atau wajah yang berubah.
3. **Minimal 5 jenis gerak berbeda** dalam satu puisi. Gerak siap pakai yang sama paling banyak 2 kali, dan jangan berdekatan.
4. **Selingi close-up wajah yang berubah** (menahan, lalu menangis) di kalimat paling emosional.
5. Gerak harus cocok dengan kalimat. Jangan melompat di kalimat sedih, dan beri jeda tenang setelah gerakan besar.
6. Gerakan selesai sebelum gambar berganti: `mulai` ditambah lama gerak harus lebih pendek daripada lama gambar.
7. Tokoh, pakaian, dan adegan tetap baru di tiap puisi. Yang dipakai ulang hanya cara bergeraknya; ubah `tempo`, arah, jarak, atau susun sendiri dengan `babak`.

Periksa dengan `npm run adegan -- 12 landscape nama:0.2 nama:0.5 nama:0.8`, karena satu gambar saja tidak memperlihatkan gerak.

## Gerak siap pakai

| Nama | Isi | Lama | Cocok untuk |
|---|---|---|---|
| `lompat` | Ancang-ancang, melompat, mendarat, tangan di atas | 1,8 dtk | Kabar baik, kemenangan, masa kecil |
| `lutut` | Kaget, jatuh berlutut, menutup wajah | 2,9 dtk | Kehilangan, runtuh |
| `toleh` | Melangkah pergi, berhenti, menoleh ke belakang | 2 sampai 3,3 dtk | Perpisahan, ragu |
| `seka` | Menangis, menyeka air mata, tersenyum | 3,2 dtk | Menguatkan diri |
| `langit` | Menunduk berdoa, lalu tangan terangkat ke langit | 3 dtk | Doa, berserah |
| `bangkit` | Memeluk lutut, lalu kepala terangkat penuh harap | 3,4 dtk | Harapan |
| `putar` (hanya Senja) | Berputar dengan tangan terbuka | 1,6 dtk | Bebas, bahagia |
| `jalan`, `lari`, `lawanAngin` | Kaki dan lengan berayun terus | selama gambar | Perjalanan, mengejar, bertahan |
| `berpelukan` | Satu tokoh berlari lalu memeluk yang lain | `temu` + 0,4 dtk | Pulang, bertemu lagi |

Lama di atas untuk `tempo:1`, belum termasuk `mulai` (bawaan 0,4 detik).

## Gaya Warna

16 ekspresi: `tenang senyum tertawa bahagia rindu haru sedih tersedu kecewa cemas kaget marah tekad lelah malu lega`. Tambahan: `damai pejam nangis bicara`. Nama lama (`calm`, `happy`, dan lainnya) tetap jalan.

```js
gerak('lutut',{who:'e',x:960,y:990,z:1.1,mulai:.5,tempo:1})        // f:1 menghadap kanan
lari({who:'e',x:500+TT*180,y:990,z:1,f:1})                         // x boleh memakai TT
lawanAngin({who:'e',x:960,y:990,z:1})                             // juga jalan({...})
berpelukan('e','r',960,990,1,{temu:1.6,jarak:620,mood:['haru','senyum']})
babak({who:'e',x:960,y:990,z:1},[[0,{mood:'tenang'}],[1.2,{mood:'cemas',A:[60,120],nod:8}],[2.6,{mood:'lega',depan:1,lama:.8}]])
```

- `babak` = daftar `[detik, pose]`; semua sudut dan wajah berubah mulus. Isi pose: `mood`, `A`/`B` (`[bahu, siku]` lengan), `K` (`[[paha, betis, tumit], ...]` kaki), `lean` (badan), `nod` (kepala), `depan:1` (wajah menghadap penonton), `toleh:-1` (kepala ke belakang), `wind`, `loncat`, `lama` (detik peralihan).
- Di sini `nod` dan `lean` **positif = menunduk atau condong ke depan**. Di `fig` lama, `nod` positif = mendongak.
- **Tokoh baru wajib diberi rambut tampak depan** di `d1.js`, misalnya `RD.ani=RD.bob;` atau bentuk baru `RD.ani=[warna, ()=>rambut belakang, ()=>poni]`. Contohnya di `RD` dalam `hidup.js`. Tanpa itu dipakai rambut bob atau pendek, yang bisa berbeda dari tampak samping.

## Gaya Senja

6 ekspresi baru: `tertawa tersedu menahan takut geram sayang`, menambah 23 yang ada di `gaya-senja.md`.

```js
gerak('seka',{siapa:'aku',x:672,y:700,s:1.2,mulai:.5})
putar({siapa:'aku',x:672,y:700,s:1.2,kali:2})
pindah(lari({siapa:'aku',x:672,y:700,s:1.1}),t=>[-300+t*110,0])     // menggeser tokoh
berpelukan('aku','ia',672,{temu:1.6,jarak:480,raut:['terharu','sayang'],y:700,s:1.1})
rautUbah({siapa:'aku',x:672,y:1250,s:2.8,v:'depan',tanpaKaki:1},[[0,'tenang'],[1.2,'menahan'],[2.6,'tersedu']])
babak({siapa:'aku',x:672,y:700},[[0,{raut:'lelah'}],[1.2,{raut:'harap',nod:-10,A:[80,130],lama:.8}]])
```

- Semuanya mengembalikan daftar lapisan, jadi langsung ditaruh di daftar adegan.
- Tiap gerakan dilukis sebagai beberapa gambar antara: satu adegan sekitar 25 sampai 90 lukisan, atau **sekitar setengah menit melukis di server 4 inti**, sekali saja karena disimpan. Kurangi dengan `babak(o, L, {halus:4})`. Pakai `rautUbah` bila hanya wajah yang berubah.
- Rok: sudut `rokK` dan panjang `rokP` mengikuti kaki secara otomatis di gerak siap pakai. Dalam `babak` buatan sendiri, isi keduanya bila tokoh ber-rok menekuk lutut.
- `depanTangan:1` menaruh tangan di atas wajah (menyeka, menutup muka).

## Potret

Video potret hanya melihat bagian tengah. Untuk `berpelukan` dan `lari`, pelari baru tampak saat mendekati tengah: kecilkan `jarak` atau jaga posisinya di tengah.
