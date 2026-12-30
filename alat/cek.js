// Pastikan komputer ini menghasilkan gambar yang sama dengan aslinya.
// Pakai:  npm run cek             (membandingkan dengan alat/referensi)
//         npm run cek -- 09       (satu puisi saja)
//         npm run cek -- buat 09  (menulis referensi puisi baru, atau puisi yang memang diubah)
const { execFileSync } = require('child_process');
const U = require('./umum'), { path, fs } = U, REF = path.join(__dirname, 'referensi');
(async () => {
  const A = process.argv.slice(2), buat = A[0] === 'buat', saja = A.filter(x => /^\d\d$/.test(x));
  if (buat && !saja.length) U.gagal('Sebutkan puisinya, misalnya: npm run cek -- buat 09'); fs.mkdirSync(REF, { recursive: true });
  try { console.log(execFileSync(U.ffmpeg(), ['-version'], { encoding: 'utf8' }).split('\n')[0]); } catch (e) { U.gagal('ffmpeg tidak bisa dijalankan: ' + e.message); }
  const b = await U.browser(); console.log('Chromium', b.version()); const J = [];
  for (const n of fs.readdirSync(path.join(U.AKAR, 'puisi')).sort()) {
    if (saja.length && !saja.includes(n.slice(0, 2))) continue;
    const d = path.join(U.AKAR, 'puisi', n), V = U.rencana(d).video;
    if (!buat && !fs.existsSync(path.join(REF, `${n.slice(0, 2)}_${V[0].id}_1.png`))) { console.log(`- puisi ${n.slice(0, 2)} belum punya referensi, dilewati`); continue; }
    for (const h of [V.find(v => v.potret), V.find(v => !v.potret)]) if (h) [.31, .74].forEach((q, i) => J.push({ d, h, t: h.c0 + (h.c1 - h.c0) * q, f: path.join(REF, `${n.slice(0, 2)}_${h.id}_${i + 1}.png`) }));
  }
  const banding = await b.newPage(); let buruk = 0, maks = 0;
  await U.paralel(U.pekerja(), J, async ({ d, h, t, f }) => {
    const p = await U.halaman(b, d, h.potret, 'a.html', J.filter(j => j.d === d).map(j => j.t)); await p.evaluate(x => frame(...x), [t, h.potret ? 1 : 0, h.c0, h.c1, U.batas(h)]);
    // disimpan setengah ukuran supaya repo tetap ringan
    const g = await p.screenshot({ type: 'png', scale: 'css' }); await p.close();
    const r = await banding.evaluate(async ([a, r]) => {
      const muat = async s => { const i = new Image(); i.src = 'data:image/png;base64,' + s; await i.decode(); return i; };
      const A = await muat(a), w = A.width / 2, h = A.height / 2, c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d', { willReadFrequently: true });
      x.imageSmoothingQuality = 'high'; x.drawImage(A, 0, 0, w, h); if (!r) return c.toDataURL('image/png').split(',')[1];
      const p = x.getImageData(0, 0, w, h).data; x.drawImage(await muat(r), 0, 0); const q = x.getImageData(0, 0, w, h).data; let n = 0;
      for (let i = 0; i < p.length; i += 4) if (Math.max(Math.abs(p[i] - q[i]), Math.abs(p[i + 1] - q[i + 1]), Math.abs(p[i + 2] - q[i + 2])) > 24) n++;
      return 100 * n / (w * h);
    }, [g.toString('base64'), buat ? null : fs.readFileSync(f).toString('base64')]);
    if (buat) return fs.writeFileSync(f, Buffer.from(r, 'base64'));
    maks = Math.max(maks, r); if (r > .5) { buruk++; console.log(`BEDA ${path.basename(f)}: ${r.toFixed(2)}% piksel`); }
  });
  await b.close();
  if (buat) return console.log(`${J.length} gambar referensi ditulis`);
  console.log(buruk ? `${buruk} dari ${J.length} gambar berbeda dari aslinya.` : `SAMA: ${J.length} gambar cocok dengan aslinya (beda terbesar ${maks.toFixed(3)}% piksel).`);
  if (buruk) process.exitCode = 1;
})();
