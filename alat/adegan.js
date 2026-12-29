// Lihat adegan satu per satu tanpa caption (puisi 03 ke atas).
// Pakai:  npm run adegan -- 07 landscape sikatgigi pelukan:0.8     (":0.8" = posisi waktu 0 sampai 1)
const U = require('./umum'), { path, fs } = U;
(async () => {
  const [x, arah, ...N] = process.argv.slice(2), d = U.folder(x), P = arah === 'potret' ? 1 : 0, b = await U.browser();
  const out = path.join(U.AKAR, 'hasil', 'periksa', path.basename(d)); fs.mkdirSync(out, { recursive: true });
  const p = await U.halaman(b, d, P);
  for (const n of N) {
    const [nm, q] = n.split(':');
    const e = await p.evaluate(([nm, q, D, P]) => { try { if (!S[nm]) return 'adegan tidak ada. Yang ada: ' + Object.keys(S).join(', '); TT = D * q; DUR = D; PR = q; CM = [960, 540, 1.05]; sd = 5; let s = S[nm]({}); if (P) s = g(s, `translate(${540 - 960 * 1.7778} -150) scale(1.7778)`); const w = P ? 1080 : 1920, h = P ? 1920 : 1080; document.body.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">${s}</svg>`; return ''; } catch (e) { return e.stack.slice(0, 300); } }, [nm, +(q || .55), 5, P]);
    if (e) { console.log(nm, e); continue; }
    const f = path.join(out, `adegan_${nm}_${arah}.jpg`); await p.screenshot({ path: f, type: 'jpeg', quality: 85 }); console.log(path.relative(U.AKAR, f));
  }
  await b.close();
})();
