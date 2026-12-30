// Render video. Pakai:  npm run render -- 07            (semua video puisi 07)
//                       npm run render -- 07 c1 utuh    (sebagian)
//                       npm run render -- semua         (semua puisi)
const { spawn } = require('child_process');
const U = require('./umum'), { path, fs } = U, F = 30;

async function satu(d, h) {
  const n = Math.round((h.c1 - h.c0) * F), P = h.potret ? 1 : 0, lim = U.batas(h);
  const aud = path.join(d, h.audio), out = path.join(U.AKAR, 'hasil', path.basename(d), h.file);
  if (!fs.existsSync(aud)) U.gagal(`Audio belum ada: ${aud}\nBuat dulu dengan: npm run campur -- ${path.basename(d).slice(0, 2)}`);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  const salin = /\.m4a$/i.test(aud);             // audio final disalin apa adanya, tidak dikompres ulang
  const f = spawn(U.ffmpeg(), ['-v', 'error', '-y', '-f', 'image2pipe', '-c:v', 'mjpeg', '-framerate', String(F), '-i', '-', '-i', aud,
    '-map', '0:v', '-map', '1:a', '-vf', 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p', '-c:v', 'libx264', '-crf', String(h.crf || 17), '-preset', 'veryfast',
    '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709',
    ...(salin ? ['-c:a', 'copy'] : ['-c:a', 'aac', '-b:a', '256k', '-t', String(n / F)]), '-movflags', '+faststart', out], { stdio: ['pipe', 'inherit', 'inherit'] });
  f.on('error', e => U.gagal('ffmpeg tidak bisa dijalankan: ' + e.message + '\nJalankan "npm install" lagi, atau isi variabel FFMPEG.'));
  let mati = false; f.stdin.on('error', () => { mati = true; });
  const tutup = new Promise(r => f.on('close', r));
  const b = await U.browser(), T0 = Date.now(), buf = new Map(); let nx = 0, wr = 0, sibuk = false;
  const detik = () => ((Date.now() - T0) / 1000 | 0) + ' dtk';
  const tulis = async () => {
    if (sibuk) return; sibuk = true;
    while (buf.has(wr) && !mati) {
      const j = buf.get(wr); buf.delete(wr); wr++;
      if (!f.stdin.write(j)) await Promise.race([new Promise(r => f.stdin.once('drain', r)), tutup]);
      if (wr % 600 === 0) console.log(`  ${wr}/${n} gambar, ${detik()}`);
    }
    sibuk = false;
  };
  console.log(`${path.basename(d)} / ${h.id}: ${n} gambar`);
  await Promise.all(Array.from({ length: U.pekerja() }, async () => {
    const p = await U.halaman(b, d, P);
    while (nx < n && !mati) {
      const k = nx++;
      while (buf.size > 60 && !mati) await new Promise(r => setTimeout(r, 20));
      await p.evaluate(x => frame(...x), [h.c0 + k / F, P, h.c0, h.c1, lim]);
      buf.set(k, await p.screenshot({ type: 'jpeg', quality: 96 })); tulis();
    }
  }));
  while (wr < n && !mati) { await tulis(); await new Promise(r => setTimeout(r, 20)); }
  f.stdin.end(); const kode = await tutup; await b.close();
  if (kode || mati) U.gagal(`ffmpeg berhenti dengan kode ${kode}`);
  console.log(`  SELESAI ${path.relative(U.AKAR, out)} (${detik()})`);
}
(async () => {
  const [x, ...pilih] = process.argv.slice(2);
  const D = x === 'semua' ? fs.readdirSync(path.join(U.AKAR, 'puisi')).sort().map(U.folder) : [U.folder(x)];
  for (const d of D) {
    const V = U.rencana(d).video, salah = pilih.filter(i => !V.some(h => h.id === i));
    if (salah.length) U.gagal(`Tidak ada video "${salah}" di ${path.basename(d)}. Pilihan: ${V.map(h => h.id).join(', ')}`);
    for (const h of V) if (!pilih.length || pilih.includes(h.id)) await satu(d, h);
  }
})();
