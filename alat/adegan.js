// Lihat adegan satu per satu tanpa caption (puisi 03 ke atas).
// Pakai:  npm run adegan -- 07 landscape sikatgigi pelukan:0.8     (":0.8" = posisi waktu 0 sampai 1)
const U = require('./umum'), { path, fs } = U;
(async () => {
  const [x, arah, ...N] = process.argv.slice(2), d = U.folder(x), P = arah === 'potret' ? 1 : 0, b = await U.browser();
  const out = path.join(U.AKAR, 'hasil', 'periksa', path.basename(d)); fs.mkdirSync(out, { recursive: true });
  const G = [], H = N.length > 4 ? await Promise.all(Array.from({ length: U.pekerja() }, () => U.halaman(b, d, P))) : [await U.halaman(b, d, P)]; let k = 0;
  await Promise.all(H.map(async p => {
  while (k < N.length) {
    const kk = k++, n = N[kk], [nm, q] = n.split(':');
    const e = await p.evaluate(async ([nm, q, D, P]) => { try { if (!S[nm]) return 'adegan tidak ada. Yang ada: ' + Object.keys(S).join(', '); TT = D * q; DUR = D; PR = q; CM = [960, 540, 1.05]; sd = 5; let s; if (typeof adeganS !== 'undefined') { await Promise.all(perlu(nm).map(muat)); s = adeganS(nm); } else s = S[nm]({}); if (P) s = g(s, `translate(${540 - 960 * 1.7778} -150) scale(1.7778)`); const w = P ? 1080 : 1920, h = P ? 1920 : 1080; document.body.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">${s}</svg>`; return ''; } catch (e) { return e.stack.slice(0, 300); } }, [nm, +(q || .55), 5, P]);
    if (e) { console.log(nm, e); continue; }
    const f = path.join(out, `adegan_${nm}_${arah}.jpg`); await p.screenshot({ path: f, type: 'jpeg', quality: 85 }); if (N.length < 5) console.log(path.relative(U.AKAR, f)); else G[kk] = [nm, fs.readFileSync(f).toString('base64')];
  }
  }));
  // lebih dari 4 adegan: dikumpulkan dalam lembar 12 gambar
  for (let i = 0; i < G.length; i += 12) { const h = await b.newPage({ viewport: { width: P ? 1560 : 1920, height: 900 } }); await h.setContent('<body style="margin:0;background:#fff;font:700 15px sans-serif;display:flex;flex-wrap:wrap">' + G.slice(i, i + 12).filter(Boolean).map(g => `<div style="width:${P ? 256 : 476}px;padding:2px"><img src="data:image/jpeg;base64,${g[1]}" style="width:100%;display:block">${g[0]}</div>`).join(''), { waitUntil: 'load' }); const f = path.join(out, `petak_${arah}_${i / 12 + 1}.jpg`); await h.screenshot({ path: f, fullPage: true, type: 'jpeg', quality: 85 }); console.log(path.relative(U.AKAR, f)); }
  await b.close();
})();
