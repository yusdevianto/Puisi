// Pratinjau gaya kedua "Senja" (cat air). Pakai:
//   npm run senja                 video 3 detik ke hasil/gaya-senja/
//   npm run senja -- gambar 2.8   satu gambar pada detik 2.8
// Lukisan dibuat sekali lalu disimpan di hasil/gaya-senja/lukisan; dilukis ulang hanya bila kodenya berubah.
const { spawn } = require('child_process'), { createHash } = require('crypto'), os = require('os');
const { pathToFileURL } = require('url'), U = require('./umum'), { path, fs } = U, F = 30, D = 3;
const G = path.join(U.AKAR, 'gaya', 'senja'), H = path.join(U.AKAR, 'hasil', 'gaya-senja'), L = path.join(H, 'lukisan');
(async () => {
  fs.mkdirSync(L, { recursive: true });
  const b = await U.browser(), buka = async () => { const p = await b.newPage({ viewport: { width: 1920, height: 1080 } }); p.on('pageerror', e => U.gagal('ERROR di halaman: ' + e.message)); await p.goto(pathToFileURL(path.join(G, 'pratinjau.html')).href); return p; };
  const P = await Promise.all(Array.from({ length: U.pekerja() }, buka)), nama = await P[0].evaluate(() => DAFTAR);
  // kunci tiap lukisan: isi kuas + isi fungsinya
  const kuas = fs.readFileSync(path.join(G, 'kuas.js'), 'utf8'), isi = await P[0].evaluate(() => Object.fromEntries(DAFTAR.map(n => [n, LK[n] + LK.sinar + LK._jepit + [T1, T2, NV, KULIT]])));
  const besar = ['kota', 'lantai', 'langit', 'kertas', 's0', 's1', 'matahari'], M = {}; nama.sort((x, y) => (besar.indexOf(y) >= 0) - (besar.indexOf(x) >= 0));
  let i = 0; const T0 = Date.now();
  await Promise.all(P.map(async p => { while (i < nama.length) { const n = nama[i++], k = createHash('sha1').update(kuas + isi[n]).digest('hex').slice(0, 10), f = path.join(L, `${n}-${k}`);
    if (!fs.existsSync(f + '.json')) { const { png, ...v } = await p.evaluate(n => lukis(n), n); fs.writeFileSync(f + '.png', Buffer.from(png, 'base64')); fs.writeFileSync(f + '.json', JSON.stringify(v)); }
    M[n] = { ...JSON.parse(fs.readFileSync(f + '.json', 'utf8')), u: pathToFileURL(f + '.png').href }; } }));
  console.log(`Lukisan siap (${((Date.now() - T0) / 1000).toFixed(1)} dtk)`);
  await Promise.all(P.map(p => p.evaluate(M => pasang(M), M)));
  const [mode, ...w] = process.argv.slice(2);
  if (mode === 'gambar') { for (const t of w.length ? w : ['2.8']) { await P[0].evaluate(([t, D]) => frame(t, D), [+t, D]); const f = path.join(H, `gambar-${t}.png`); await P[0].screenshot({ path: f }); console.log(path.relative(U.AKAR, f)); } return b.close(); }
  const n = F * D, out = path.join(H, 'pratinjau-gaya-senja.mp4'), buf = []; let k = 0;
  await Promise.all(P.map(async p => { while (k < n) { const j = k++; await p.evaluate(([t, D]) => frame(t, D), [j / F, D]); buf[j] = await p.screenshot({ type: 'jpeg', quality: 97 }); } })); await b.close();
  const f = spawn(U.ffmpeg(), ['-v', 'error', '-y', '-f', 'image2pipe', '-c:v', 'mjpeg', '-framerate', String(F), '-i', '-', '-vf', 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p', '-c:v', 'libx264', '-crf', '15', '-preset', 'slow', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-movflags', '+faststart', out], { stdio: ['pipe', 'inherit', 'inherit'] });
  for (const x of buf) f.stdin.write(x); f.stdin.end(); const kode = await new Promise(r => f.on('close', r)); if (kode) U.gagal('ffmpeg gagal: ' + kode);
  console.log(`SELESAI ${path.relative(U.AKAR, out)} (${((Date.now() - T0) / 1000).toFixed(1)} dtk)`);
})();
