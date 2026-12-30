// Siapkan folder puisi baru dengan mesin terbaru (dari puisi 07) tanpa adegannya.
// Pakai:  npm run baru -- 09-judul-puisi "C:\rekaman\suara.wav" "Judul Puisi" [warna|senja]
const { spawnSync } = require('child_process');
const U = require('./umum'), { path, fs } = U;
const [nama, rek, judul = '', gaya = 'warna'] = process.argv.slice(2), sj = gaya.toLowerCase() === 'senja';
if (!sj && gaya.toLowerCase() !== 'warna') U.gagal('Gaya hanya: warna atau senja');
if (!/^\d\d-[a-z0-9-]+$/.test(nama || '') || !rek) U.gagal('Pakai: npm run baru -- 08-judul-puisi <rekaman> "Judul Puisi" [warna|senja]');
if (!fs.existsSync(rek)) U.gagal('Rekaman tidak ditemukan: ' + rek);
const d = path.join(U.AKAR, 'puisi', nama), A = U.folder(sj ? '08' : '07'); if (fs.existsSync(d)) U.gagal('Sudah ada: ' + d);
const baca = f => fs.readFileSync(path.join(A, f), 'utf8'), tulis = (f, s) => fs.writeFileSync(path.join(d, f), s);
for (const s of ['suara', 'audio', 'thumbnail']) fs.mkdirSync(path.join(d, s), { recursive: true });
const r = spawnSync(U.ffmpeg(), ['-v', 'error', '-y', '-i', rek, '-ac', '1', '-c:a', 'flac', path.join(d, 'suara', 'rekaman.flac')], { encoding: 'utf8' });
if (r.error || r.status) U.gagal('Rekaman tidak bisa dibaca: ' + (r.error?.message || r.stderr));
for (const f of sj ? ['base.js'] : ['base.js', 'alat.js', 'akhir.js']) fs.copyFileSync(path.join(A, f), path.join(d, f));
// lapisan kamera (pl) puisi Warna baru ada di gaya/warna/mesin.js, jadi yang lama dibuang dari alat.js
if (!sj) { const s = fs.readFileSync(path.join(d, 'alat.js'), 'utf8'), n = s.replace(/^const pl=.*\r?\n/m, ''); if (n === s) U.gagal('alat.js puisi 07 berubah bentuk'); tulis('alat.js', n); }
// hidup.js = ekspresi dan gerak tokoh (panduan/ekspresi-gerak.md), kamera.js = alat angle (panduan/kamera.md), kedalaman.js = benda depan, cahaya, kabut (panduan/kedalaman.md); hanya puisi baru yang memuatnya
const tanpa = s => s.replace(/<script src=d[2-9]\.js><\/script>/g, '').replace('<script src=d1.js>', `<script src=../../gaya/${sj ? 'senja' : 'warna'}/hidup.js></script><script src=../../gaya/${sj ? 'senja' : 'warna'}/kamera.js></script><script src=../../gaya/${sj ? 'senja' : 'warna'}/kedalaman.js></script><script src=d1.js>`).replace('<script src=mesin.js>', '<script src=../../gaya/warna/mesin.js>');
tulis('a.html', tanpa(baca('a.html'))); tulis('t.html', tanpa(baca('t.html')));
tulis('d1.js', sj ? `// Adegan puisi ini, gaya Senja. Adegan = daftar lapisan dari jauh ke dekat. Satuan 1344x756, pusat x=672; potret hanya melihat x 462-882.
// Gambar adegan dan tokoh BARU untuk tiap puisi. Contoh lengkap: puisi/08-*/d1.js sampai d4.js. Kamus: panduan/gaya-senja.md
// Ekspresi dan gerak (gerak, babak, jalan, lari, berpelukan, putar, rautUbah): panduan/ekspresi-gerak.md. Angle dan kamera: panduan/kamera.md. Benda depan, cahaya, kabut: panduan/kedalaman.md
` + baca('d1.js').match(/const S=\{\};[\s\S]*?(?=Object\.assign)/)[0] + `// Tokoh baru: ganti warna, rambut (rb), dan pakaiannya.
TOKOH.aku={lk:[92,96],hip:-198,bh:110,la:[58,52],lw:[13.5,12.5,10.5],baju:['#7f9a94','#b5c8b4','#48645f'],garis:T1,kk:'#e2a287',sz:.9,rb:'bob',wr:['#3a2a30','#7a5040','#c99c78'],rok:['#e08f86','#f6bfa4','#a85a62']};
Object.assign(S,{
contoh:()=>[LG('senja'),lap(.4,L=>kota(L,{seed:11,t:[120,280]})),lap(.7,L=>ubin(L,{y:606})),O({siapa:'aku',x:672,y:694,raut:'senyum',d:.72}),debu(20)],
});
` : `// Adegan puisi ini. Gambar adegan BARU untuk tiap kalimat, jangan memakai ulang adegan puisi lain.
// Contoh lengkap: puisi/07-*/d1.js sampai d4.js. Tambah d2.js dst. di a.html dan t.html bila perlu.
// Ekspresi dan gerak (gerak, babak, jalan, lari, berpelukan) serta rambut tampak depan RD: panduan/ekspresi-gerak.md. Angle dan kamera: panduan/kamera.md. Benda depan, cahaya, kabut: panduan/kedalaman.md
Object.assign(S,{
contoh:o=>pl(bg(P2)+papan(P3),.15)+lantai(B3,B4,900)+pl(F('e',960,990,1.0,{f:1,mood:'calm',A:[20,150],nod:-4}),.7),
});
`);
const p = baca('rencana.py'), a = p.indexOf('OFF='), z = p.indexOf('Z=[(round('), Z = p.slice(a).replace(/^OFF=.*\r?\nZ=\[\r?\n/, '');
if (a < 0 || z < 0) U.gagal('rencana.py puisi 07 berubah bentuk');
// Kedua gaya: kamera ditulis sebagai kode dan diperiksa variasinya oleh alat/kamera.py
const zLine = "ASLI=Z\nZ=[(round(z[0]+(OFF if n else 0),2),z[1],terangi(kam(z[2]) if isinstance(z[2],str) else (z[2],{}),z),*z[3:]) for n,z in enumerate(Z)]";
const pOut = p.slice(z).replace(/^END=.*$/m, 'END=60.0').replace(/^Z=\[\(round\(.*$/m, zLine).replace('json.dumps([z[0],z[1],{},z[2],', 'json.dumps([z[0],z[1],z[2][1],z[2][0],').trimEnd() + '\narahkan(ASLI,PUNCAK,MUSIK,OFF,END,K)\n';
if (!pOut.includes('ASLI=Z') || !pOut.includes('z[2][1],z[2][0]')) U.gagal('rencana.py puisi ' + (sj ? '08' : '07') + ' berubah bentuk');
tulis('rencana.py', p.slice(0, a).replace(/# OFF.*\r?\n$/, '') + `# OFF = jeda pembuka (detik); samakan dengan "geser" di video.json. Waktu di Z memakai waktu rekaman asli (belum digeser).
OFF=0.6
# TODO: isi satu baris per gambar sampai semua kata di kata.json terpakai, lalu set END (akhir video, sekitar 5 detik setelah kata terakhir).
${sj ? p.match(/^P\.update\(.*$/m)[0] + '\n' : ''}import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..','alat'))
from kamera import kam  # kode kamera dan aturan variasinya: panduan/kamera.md
from kedalaman import terangi  # cahaya mengikuti emosi, benda di depan kamera: panduan/kedalaman.md
from sutradara import arahkan  # memeriksa emosi, ekspresi, gerak, kamera, SFX, lalu menulis arahan.json: panduan/sutradara.md
PUNCAK=[]  # nama adegan di kalimat terkuat; wajib gambar dekat (CU, ECU, DETAIL, atau TIGA)
MUSIK='Embun'  # diisi "susun" menurut giliran di riwayat.md
Z=[
(0,'contoh','ORBIT,960,560','g',960,'${sj ? 'KI BB' : 'ML MR'}','T B','Kalimat pertama puisi / dengan kata *sorotan.*',{'emosi':'tenang','kuat':.3,'raut':'tenang','gerak':'diam','sfx':[],'gambar':''}),
]
` + pOut);
const th = baca('thumb.js'), i = th.indexOf('const TH={'), j = th.indexOf('window.thumb=');
tulis('thumb.js', th.slice(0, i) + `// Satu thumbnail per video. Contoh lengkap: puisi/07-*/thumb.js\nconst TH={\n${sj ? "async utuh(){await Promise.all(perlu('contoh').map(muat));TT=1.4;PR=.5;CM=[960,540,1.03];return adeganS('contoh')+ttl([['Judul',590,440,215,EM]],-4,590,400)}" : "utuh(){return full(P2)+ttl([['JUDUL',960,560,200,Y1]],'middle',-3,960,540)}"},\n};\n` + th.slice(j));
tulis('video.json', JSON.stringify({ judul, gaya: sj ? 'senja' : 'warna', musik: '', rekaman: 'suara/rekaman.flac', campur: { musik: .66, ambang: .06, rasio: 2, geser: .6, sfx: .6 }, video: [{ id: 'utuh', file: nama.slice(3) + '-utuh.mp4', potret: false, c0: 0, c1: 60, lim: null, suaraSampai: 55, audio: 'audio/utuh.wav' }], thumbnail: { utuh: 'thumbnail-utuh-landscape.jpg' } }, null, 2) + '\n');
console.log(`Siap: puisi/${nama}
Berikutnya:
  1. Tulis naskah ke puisi/${nama}/naskah.txt
  2. python alat/teks/waktu_kata.py ${nama.slice(0, 2)}
  3. npm run sutradara -- ${nama.slice(0, 2)} susun      (rancangan emosi, kamera, ekspresi, gerak, SFX, musik)
  4. Betulkan rancangannya di rencana.py, gambar adegan di d1.js, lalu: npm run sutradara -- ${nama.slice(0, 2)}
  Langkah lengkap ada di panduan/alur-kerja.md`);
