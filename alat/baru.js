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
// hidup.js = ekspresi dan gerak tokoh (panduan/ekspresi-gerak.md); hanya puisi baru yang memuatnya
const tanpa = s => s.replace(/<script src=d[2-9]\.js><\/script>/g, '').replace('<script src=d1.js>', `<script src=../../gaya/${sj ? 'senja' : 'warna'}/hidup.js></script><script src=d1.js>`);
tulis('a.html', tanpa(baca('a.html'))); tulis('t.html', tanpa(baca('t.html')));
if (!sj) tulis('mesin.js', baca('mesin.js').replace(/const END=[\d.]+/, 'const END=SHOTS.at(-1)[0]'));
tulis('d1.js', sj ? `// Adegan puisi ini, gaya Senja. Adegan = daftar lapisan dari jauh ke dekat. Satuan 1344x756, pusat x=672; potret hanya melihat x 462-882.
// Gambar adegan dan tokoh BARU untuk tiap puisi. Contoh lengkap: puisi/08-*/d1.js sampai d4.js. Kamus: panduan/gaya-senja.md
// Ekspresi dan gerak (gerak, babak, jalan, lari, berpelukan, putar, rautUbah): panduan/ekspresi-gerak.md
` + baca('d1.js').match(/const S=\{\};[\s\S]*?(?=Object\.assign)/)[0] + `// Tokoh baru: ganti warna, rambut (rb), dan pakaiannya.
TOKOH.aku={lk:[92,96],hip:-198,bh:110,la:[58,52],lw:[13.5,12.5,10.5],baju:['#7f9a94','#b5c8b4','#48645f'],garis:T1,kk:'#e2a287',sz:.9,rb:'bob',wr:['#3a2a30','#7a5040','#c99c78'],rok:['#e08f86','#f6bfa4','#a85a62']};
Object.assign(S,{
contoh:()=>[LG('senja'),lap(.4,L=>kota(L,{seed:11,t:[120,280]})),lap(.7,L=>ubin(L,{y:606})),O({siapa:'aku',x:672,y:694,raut:'senyum',d:.72}),debu(20)],
});
` : `// Adegan puisi ini. Gambar adegan BARU untuk tiap kalimat, jangan memakai ulang adegan puisi lain.
// Contoh lengkap: puisi/07-*/d1.js sampai d4.js. Tambah d2.js dst. di a.html dan t.html bila perlu.
// Ekspresi dan gerak (gerak, babak, jalan, lari, berpelukan) serta rambut tampak depan RD: panduan/ekspresi-gerak.md
Object.assign(S,{
contoh:o=>pl(bg(P2)+papan(P3),.15)+lantai(B3,B4,900)+pl(F('e',960,990,1.0,{f:1,mood:'calm',A:[20,150],nod:-4}),.7),
});
`);
const p = baca('rencana.py'), a = p.indexOf('OFF='), z = p.indexOf('Z=[(round('), Z = p.slice(a).replace(/^OFF=.*\r?\nZ=\[\r?\n/, '');
if (a < 0 || z < 0) U.gagal('rencana.py puisi 07 berubah bentuk');
const kamSenja = `def kam(c):
    k,*q=c.split(',');x,y=map(int,q or ('960','580'))
    return {
      'I':([960,545,1.0,x,y,1.12],{}),'O':([x,y,1.12,960,545,1.0],{}),
      'G':([900,y,1.04,1020,y,1.1],{}),'H':([1020,y,1.1,900,y,1.04],{}),
      'WIDE':([960,540,1.0,960,535,1.04],{'drift':.4}),
      'CU':([x,y-40,1.34,x,y-50,1.5],{'drift':.5}),
      'ECU':([x,y-50,1.68,x,y-55,1.88],{'drift':.4}),
      'OTS':([x-90,y-10,1.55,x+40,y-20,1.68],{'drift':.4}),
      'LOW':([x,y+70,1.22,x,y-40,1.32],{}),
      'HIGH':([x,y-90,1.28,x,y+20,1.18],{}),
      'DUTCH':([x,y,1.24,x+18,y-10,1.34],{'rot0':-4.2,'rot1':4.2}),
      'TILT_UP':([x,y+110,1.3,x,y-90,1.3],{}),
      'TILT_DOWN':([x,y-90,1.3,x,y+110,1.3],{}),
      'PULL':([x,y,1.42,960,540,1.02],{'ease':'keluar'}),
      'PUSH':([960,540,1.02,x,y,1.36],{'ease':'masuk'}),
      'TRACK':([x-110,y,1.14,x+110,y,1.14],{'orb':[-.35,.35]}),
      'DRIFT':([x,y,1.1,x+12,y-8,1.18],{'drift':1.2}),
      'ORBIT':([x,y,1.18,x,y,1.22],{'orb':[-.85,.85]}),
      'DOLLY':([x,y,1.16,x,y,1.16],{'dolly':[-.65,.65]}),
    }[k]
`;
const zLine = sj
  ? "Z=[(z[0],z[1],kam(z[2]) if isinstance(z[2],str) else (z[2],{}),*z[3:]) for z in Z]\nZ=[(round(z[0]+(OFF if n else 0),2),)+z[1:] for n,z in enumerate(Z)]"
  : "Z=[(round(z[0]+(OFF if n else 0),2),)+z[1:] for n,z in enumerate(Z)]";
const pOut = sj
  ? p.slice(z).replace(/^END=.*$/m, 'END=60.0').replace(/^Z=\[\(round\(.*$/m, zLine).replace('json.dumps([z[0],z[1],{},z[2],', 'json.dumps([z[0],z[1],z[2][1],z[2][0],')
  : p.slice(z).replace(/^END=.*$/m, 'END=60.0');
tulis('rencana.py', p.slice(0, a).replace(/# OFF.*\r?\n$/, '') + `# OFF = jeda pembuka (detik); samakan dengan "geser" di video.json. Waktu di Z memakai waktu rekaman asli (belum digeser).
OFF=0.6
# TODO: isi satu baris per gambar sampai semua kata di kata.json terpakai, lalu set END (akhir video, sekitar 5 detik setelah kata terakhir).
${sj ? p.match(/^P\.update\(.*$/m)[0] + '\n' + kamSenja : ''}Z=[
(0,'contoh',${sj ? "'ORBIT,960,560'" : "[960,540,1.0,1000,540,1.12]"},'g',960,'${sj ? 'KI BB' : 'ML MR'}','T B','Kalimat pertama puisi / dengan kata *sorotan.*'),
]
` + pOut);
const th = baca('thumb.js'), i = th.indexOf('const TH={'), j = th.indexOf('window.thumb=');
tulis('thumb.js', th.slice(0, i) + `// Satu thumbnail per video. Contoh lengkap: puisi/07-*/thumb.js\nconst TH={\n${sj ? "async utuh(){await Promise.all(perlu('contoh').map(muat));TT=1.4;PR=.5;CM=[960,540,1.03];return adeganS('contoh')+ttl([['Judul',590,440,215,EM]],-4,590,400)}" : "utuh(){return full(P2)+ttl([['JUDUL',960,560,200,Y1]],'middle',-3,960,540)}"},\n};\n` + th.slice(j));
tulis('video.json', JSON.stringify({ judul, gaya: sj ? 'senja' : 'warna', musik: '', rekaman: 'suara/rekaman.flac', campur: { musik: .66, ambang: .06, rasio: 2, geser: .6 }, video: [{ id: 'utuh', file: nama.slice(3) + '-utuh.mp4', potret: false, c0: 0, c1: 60, lim: null, suaraSampai: 55, audio: 'audio/utuh.wav' }], thumbnail: { utuh: 'thumbnail-utuh-landscape.jpg' } }, null, 2) + '\n');
console.log(`Siap: puisi/${nama}
Berikutnya:
  1. Tulis naskah ke puisi/${nama}/naskah.txt
  2. python alat/teks/waktu_kata.py ${nama.slice(0, 2)}
  3. Gambar adegan di d1.js, susun rencana.py, lalu: python puisi/${nama}/rencana.py
  Langkah lengkap ada di panduan/alur-kerja.md`);
