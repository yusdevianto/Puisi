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

Contoh lengkap: `puisi/08-*/` (4:41) dan `puisi/09-*/` (10:28, 177 adegan).

## Membuat puisi Senja baru

1. `npm run baru -- 10-judul "rekaman.wav" "Judul" senja` menyiapkan folder lengkap dengan satu adegan contoh. Lanjutkan sesuai `alur-kerja.md`.
2. Satu adegan = fungsi yang mengembalikan **daftar lapisan**, dari jauh ke dekat: `nama:()=>[LG(...), lap(.4, L=>{...}), O({...}), hujan(...)]`. `lap(d, lukis, gerak)`: `d` parallax, `lukis` digambar sekali, `gerak(t)` mengembalikan transform. `hidup(d, t=>svg)` untuk yang berubah tiap saat.
3. Satuan adegan **1344x756**, pusat x=672. Potret hanya melihat x 462 sampai 882.
4. `npm run lukis -- 08` melukis yang belum ada (sekitar 10 menit untuk 75 adegan, 15 menit untuk 177; sesudahnya hanya yang berubah). Perintah lembar, adegan, thumbnail, dan render menjalankannya otomatis untuk **semua** adegan, jadi mulai melukis sejak adegan pertama selesai.
5. Posisi caption di `rencana.py`: `A` atas, `BB` bawah, `KI KIt KIb` kiri atas/tengah/bawah, `KA KAt KAb` kanan. Jangan memakai posisi yang sama dua kali dalam satu gambar.

- `siapa`: tokoh di `TOKOH` (`rig.js`). Yang sudah dipakai: `dia`, `ia`, `lain` (puisi 08); `na`, `nb`, `nl`, `ra`, `si`, `te` (puisi 09). **Buat tokoh baru di `d1.js` puisi itu**, contohnya `TOKOH.aku` yang disiapkan `npm run baru`:
  - `rb` bentuk rambut: `panjang` (bisa memakai `bando:'#warna'`), `bob`, `pendek` (laki-laki); `wr` tiga warna rambut.
  - `baju`, `rok`, `celana`: tiga warna (dasar, terang, gelap). `kardigan:1` baju terbuka di depan, `kerah:1` berkerah, `cw:1` badan laki-laki, `kk` warna kaki, `sz` ukuran.
  - Bentuk rambut atau pakaian lain: tambahkan pilihan baru di `rig.js` tanpa mengubah yang lama, lalu `npm run cek -- 08 09`.
- `pose`: berdiri, jalan, lari, duduk, lantai, peluklutut, berlutut, bersila. `v`: samping (bawaan), `depan`, `belakang`. `tua:1` memutihkan rambut (tampak belakang).
- `raut`:
  - **Dasar (11):** `tenang`, `senyum`, `bahagia`, `sedih`, `pejam`, `nangis`, `bicara`, `kaget`, `marah`, `damai`, `isak`.
  - **Upgrade ekspresif (12):** `lega` (tarik napas panjang), `rindu` (lirik lembut), `cemas` (alis berkerut + keringat), `lelah` (kelopak sayu + kantung mata), `takjub` (mata berbinar + kilau + mulut "o"), `malu` (pipi merona penuh), `kecewa` (kelopak berat + bibir turun), `terharu` (mata berkaca-kaca + senyum), `bingung` (alis miring + tanda `?`), `tekad` (fokus mantap), `pasrah` (mata setengah tenang), `harap` (berbinar naik + senyum optimis).
- **Gerakan tubuh hidup (opsional, tidak mengubah puisi lama):**
  - `kedip: 1` — kedip mata alami otomatis tiap ~3,4 detik (ringan, tanpa melukis ulang cat air).
  - `napas: 1.6` — penguat gerak napas dada & bahu.
  - `ayun: 3` — ayunan lembut rok/kuncir mengikuti emosi & angin.
  - `gestur`: `usapAirMata`, `pelukDada`, `lambai`, `tengadah`, `tunjukJauh`, `napasPanjang`.
  - `jalanHidup({...})` — siklus jalan 2 fase kaki bergantian + ayunan lengan berlawanan + bob kepala + kedip otomatis.
- **Gerak berurutan dan 6 ekspresi tambahan** (`tertawa`, `tersedu`, `menahan`, `takut`, `geram`, `sayang`) untuk puisi 12 ke atas: lihat `ekspresi-gerak.md`.
- `orang()` memberi `.tg` dan `.tj` (letak tangan) untuk benda yang dipegang.

## Angle & Gerakan Kamera Sinematik (Upgrade)

**Puisi 12 ke atas:** baca `kamera.md` untuk 8 angle, 6 gerakan baru, dan aturan variasinya. Tabel di bawah tetap berlaku; `kam()` kini ada di `alat/kamera.py`.

`mesin.js` mendukung opsi kamera opsional di elemen ke-3 `SHOTS` (`SHOTS[i][2]`): `{rot0, rot1, drift, orb:[a,b], dolly:[a,b], ease}`. Bila kosong (`{}`), perilaku identik 100% dengan puisi 08–11.

| Kode `kam()` | Efek & Kapan Dipakai |
|---|---|
| `I` / `O` / `G` / `H` | Zoom in, zoom out, pan kanan, pan kiri standar |
| `WIDE` | Establishing wide shot (`1.0 → 1.04`) — awal bait, kesepian, skala alam luas |
| `CU` / `ECU` | Close-up wajah (`1.38 → 1.54`) / Extreme close-up detail tangan/mata (`1.72 → 1.92`) |
| `OTS` | Over-the-shoulder — melihat rumah, masa depan, atau tokoh lain |
| `LOW` / `HIGH` | Mendongak naik (harapan, megah) / Menunduk turun (rentan, lelah, kecil) |
| `DUTCH` | Miring ±4,5° (`rot0/rot1`) — gelisah, bingung, pikiran berat |
| `TILT_UP` / `TILT_DOWN` | Sapu vertikal kaki→langit (doa/cita-cita) atau langit→tokoh (merenung) |
| `PULL` / `PUSH` | Pull-back reveal (`1.42 → 1.02`) atau slow push-in (`1.02 → 1.38`) untuk klimaks |
| `TRACK` | Lateral tracking sejajar tokoh berjalan + parallax lebih terasa |
| `DRIFT` | Ayunan kamera bernapas organik (`drift: 1`) — hangat, intim, nostalgia |
| **`ORBIT`** | Mengitari titik fokus dengan parallax berlapis (`orb: [-0.8, 0.8]`) — kesan 3D hidup |
| **`DOLLY`** | Dolly zoom / efek Vertigo (`dolly: [-0.7, 0.7]`) — latar membesar/mengecil berlawanan arah tokoh saat sadar/kaget/kehilangan |

## Pelajaran

- Dinding tanpa lantai: isi `y:900` supaya tidak ada pita putih di bawah.
- Cahaya (`nyala`) memakai gradasi lembut; lingkaran bertumpuk tampak seperti cincin.
- Warna di `L.cat` dan `L.isi` harus 6 digit (`#ffffff`, bukan `#fff`).
- Video sekitar 10 menit: pasang `"crf": 24` pada video utuh di `video.json` supaya filenya tidak terlalu besar.
- Kecepatan di server 4 inti: cuplikan sekitar 1,5 menit, video utuh 4:41 sekitar 9 menit.

## Status

Dipakai untuk puisi 08 dan 09.
