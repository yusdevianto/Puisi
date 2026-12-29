// Buat ulang thumbnail dari thumb.js.  Pakai:  npm run thumbnail -- 07
const U = require('./umum'), { path, fs } = U;
(async () => {
  const d = U.folder(process.argv[2]), T = U.rencana(d).thumbnail;
  if (!T || !fs.existsSync(path.join(d, 't.html'))) U.gagal('Puisi ini belum punya thumb.js/t.html. Contoh: puisi/07-rumah-yang-sering-kita-lupa-syukuri');
  const b = await U.browser(), out = path.join(U.AKAR, 'hasil', path.basename(d), 'thumbnail'); fs.mkdirSync(out, { recursive: true });
  for (const [id, file] of Object.entries(T)) {
    const p = await U.halaman(b, d, id !== 'utuh', 't.html'); await p.evaluate(x => thumb(x), id);
    await p.screenshot({ path: path.join(out, file), type: 'jpeg', quality: 94 }); await p.close(); console.log(path.relative(U.AKAR, path.join(out, file)));
  }
  await b.close();
})();
