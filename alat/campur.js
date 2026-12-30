// Campur suara, musik.wav, dan sfx.wav (bila ada) menjadi audio/<id>.wav (musik mengecil sendiri saat ada suara).
// Pakai:  npm run campur -- 08           lalu isi "audio" di video.json dengan audio/<id>.wav
// Puisi 01 sampai 07 sudah punya audio final (.m4a), jadi tidak perlu ini kecuali musiknya mau diubah.
const { spawnSync } = require('child_process');
const U = require('./umum'), { path, fs } = U;
const [x, ...pilih] = process.argv.slice(2), d = U.folder(x), R = U.rencana(d), C = R.campur;
const rek = path.join(d, R.rekaman), mus = path.join(d, 'musik.wav');
if (!fs.existsSync(mus)) U.gagal(`musik.wav belum ada. Buat dulu: python puisi/${path.basename(d)}/musik.py`);
const jalan = a => { const r = spawnSync(U.ffmpeg(), a, { encoding: 'utf8', maxBuffer: 1e8 }); if (r.error || r.status) U.gagal('ffmpeg gagal: ' + (r.error?.message || r.stderr.slice(-800))); return r.stderr; };
// Narasi digeser "geser" detik (jeda pembuka), sama dengan OFF di rencana.py
const vo = path.join(d, 'audio', '_vo.wav'); fs.mkdirSync(path.dirname(vo), { recursive: true });
jalan(['-v', 'error', '-y', '-i', rek, '-af', `adelay=${Math.round(C.geser * 1000)}:all=1`, '-c:a', 'pcm_s16le', vo]);
// SFX (puisi 12 ke atas): dipakai bila "campur.sfx" diisi di video.json. Puisi lama tidak memuatnya, jadi campurannya tetap sama.
const sfx = path.join(d, 'sfx.wav'), X = C.sfx > 0; if (X && !fs.existsSync(sfx)) U.gagal(`sfx.wav belum ada. Buat dulu: npm run sutradara -- ${path.basename(d).slice(0, 2)} suara`);
const f = n => String(+n.toFixed(3));
for (const h of R.video) {
  if (pilih.length && !pilih.includes(h.id)) continue;
  const L = h.c1 - h.c0, V = h.suaraSampai - h.c0, out = path.join(d, 'audio', h.id + '.wav');
  jalan(['-v', 'error', '-y', '-ss', f(h.c0), '-t', f(L), '-i', vo, '-ss', f(h.c0), '-t', f(L), '-i', mus, ...(X ? ['-ss', f(h.c0), '-t', f(L), '-i', sfx] : []), '-filter_complex',
    `[0]aresample=48000,afade=t=in:d=0.08,afade=t=out:st=${f(V - .15)}:d=0.15,apad=whole_dur=${f(L)},asplit${X ? '=3[v][k][k2]' : '[v][k]'};` +
    `[1]volume=${C.musik},afade=t=in:d=0.8,afade=t=out:st=${f(L - 1.5)}:d=1.5[m];` +
    `[m][k]sidechaincompress=threshold=${C.ambang}:ratio=${C.rasio}:attack=60:release=700[d];[v]pan=stereo|c0=c0|c1=c0[vs];` +
    (X ? `[2]lowpass=f=5000,equalizer=f=2200:t=o:w=2.4:g=-6,volume=${C.sfx},afade=t=in:d=0.3,afade=t=out:st=${f(L - 1.2)}:d=1.2[e];[e][k2]sidechaincompress=threshold=${C.ambang}:ratio=3:attack=25:release=600[es];` : '') +   // SFX samar: wilayah nada suara manusia dikurangi, dan mengecil jelas saat ada kata
    `[vs][d]${X ? '[es]amix=inputs=3' : 'amix=inputs=2'}:normalize=0,volume=0.74,alimiter=limit=0.85:level=0[o]`, '-map', '[o]', '-ar', '48000', '-t', f(L), out]);
  const u = jalan(['-hide_banner', '-i', out, '-af', 'ebur128=peak=true', '-f', 'null', '-']);
  console.log(h.id, 'jadi', path.relative(U.AKAR, out), (u.match(/ I: +.*LUFS/g) || []).pop()?.trim(), (u.match(/Peak: +.*dBFS/g) || []).pop());
}
fs.unlinkSync(vo);
