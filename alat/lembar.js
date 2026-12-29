// Lembar kontak: satu gambar kecil per adegan, untuk diperiksa SEBELUM render.
// Pakai:  npm run lembar -- 07 potret          (atau: landscape)
//         npm run lembar -- 07 potret 0 60     (hanya detik 0 sampai 60)
//         npm run lembar -- 07 landscape t 12.5 40 (waktu tertentu saja, ukuran penuh)
const U = require('./umum'), { path, fs } = U;
(async () => {
  const [x, arah = 'landscape', a, ...r] = process.argv.slice(2), d = U.folder(x), P = arah === 'potret' ? 1 : 0;
  const b = await U.browser(), out = path.join(U.AKAR, 'hasil', 'periksa', path.basename(d)); fs.mkdirSync(out, { recursive: true });
  const H = await Promise.all(Array.from({ length: U.pekerja() }, () => U.halaman(b, d, P)));
  let T;
  if (a === 't') T = r.map(Number);
  else {
    const S = await H[0].evaluate(() => SHOTS.map(s => typeof s[0] === 'number' ? s[0] : s.a)), dari = a == null ? -1 : +a, ke = r[0] == null ? 1e9 : +r[0];
    T = S.slice(0, -1).map((s, i) => s + (S[i + 1] - s) * .8).filter(t => t > dari && t < ke);
  }
  const G = []; let i = 0;
  await Promise.all(H.map(async p => { while (i < T.length) { const k = i++; await p.evaluate(([t, P]) => frame(t, P, -5, 1e6, 1e9), [T[k], P]); G[k] = (await p.screenshot({ type: 'jpeg', quality: 88 })).toString('base64'); } }));
  if (a === 't') T.forEach((t, k) => { const f = path.join(out, `${arah}_${t}.jpg`); fs.writeFileSync(f, Buffer.from(G[k], 'base64')); console.log(path.relative(U.AKAR, f)); });
  else {
    const kol = P ? 8 : 5, lb = P ? 230 : 380, per = P ? 24 : 25, p = await b.newPage({ viewport: { width: kol * (lb + 6), height: 800 } });
    for (let q = 0; q * per < G.length; q++) {
      await p.setContent(`<body style="margin:0;background:#fff;font:700 15px sans-serif;display:flex;flex-wrap:wrap">` + G.slice(q * per, q * per + per).map((g, k) => `<div style="width:${lb}px;padding:3px"><img src="data:image/jpeg;base64,${g}" style="width:100%;display:block">${T[q * per + k].toFixed(1)} dtk</div>`).join(''), { waitUntil: 'load' });
      const f = path.join(out, `lembar_${arah}_${q + 1}.jpg`); await p.screenshot({ path: f, fullPage: true, type: 'jpeg', quality: 85 }); console.log(path.relative(U.AKAR, f));
    }
  }
  await b.close();
})();
