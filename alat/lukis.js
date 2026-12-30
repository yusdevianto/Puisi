// Lukis semua lapisan adegan gaya Senja lalu simpan di hasil/lukisan/<puisi>. Hanya yang berubah yang dilukis ulang.
// Dijalankan sendiri oleh render, lembar, adegan, dan thumbnail. Bisa juga: npm run lukis -- 08
const { createHash } = require('crypto'), { pathToFileURL } = require('url'), fs = require('fs'), path = require('path');
const AKAR = path.resolve(__dirname, '..');
const senja = d => /senja\/mesin\.js/.test(fs.readFileSync(path.join(d, 'a.html'), 'utf8'));
// waktu (opsional): hanya lukis adegan di sekitar detik-detik itu, dipakai oleh cek
async function lukis(b, d, n, waktu) {
  const H = path.join(AKAR, 'hasil', 'lukisan', path.basename(d)), daftar = path.join(H, 'daftar.json'); fs.mkdirSync(H, { recursive: true });
  const G = path.join(AKAR, 'gaya', 'senja'), kode = [...fs.readdirSync(G).filter(f => f.endsWith('.js')).map(f => path.join(G, f)), ...fs.readdirSync(d).filter(f => /^(d\d+|urut)\.js$/.test(f)).map(f => path.join(d, f))];
  const tanda = createHash('sha1').update(kode.map(f => fs.readFileSync(f)).join('\n')).digest('hex');
  const kuas = createHash('sha1').update(fs.readFileSync(path.join(G, 'kuas.js'))).digest('hex').slice(0, 6);
  if (fs.existsSync(daftar)) { const D = JSON.parse(fs.readFileSync(daftar, 'utf8')); if (D.tanda === tanda) return isi(D, H); }
  const T0 = Date.now(), url = pathToFileURL(path.join(d, 'a.html')).href, M = {}; let k = 0, baru = 0, nama;
  await Promise.all(Array.from({ length: n }, async () => {
    const p = await b.newPage(); p.on('pageerror', e => { console.error('ERROR di halaman:', e.message.slice(0, 300)); process.exitCode = 1; }); await p.goto(url); nama ||= await p.evaluate(W => W ? [...new Set(['_kertas', ...W.flatMap(t => { const i = idx(t); return [i - 1, i, i + 1].map(j => SHOTS[j] && SHOTS[j][1]); })])].filter(n => n && DAFTAR().includes(n)) : DAFTAR(), waktu || null);
    while (k < nama.length) {
      const a = nama[k++]; let K; try { K = await p.evaluate(a => rekam(a), a); } catch (e) { console.error('GAGAL', a, e.message.slice(0, 400)); process.exitCode = 1; continue; }
      M[a] = [];
      for (let i = 0; i < K.length; i++) {
        if (!K[i]) { M[a].push(null); continue; } const f = `${K[i]}-${kuas}`, J = path.join(H, f + '.json');
        if (!fs.existsSync(J)) { let q; try { q = await p.evaluate(([a, i]) => lukis(a, i), [a, i]); } catch (e) { console.error('GAGAL', a, i, e.message.slice(0, 200)); process.exitCode = 1; M[a].push(null); continue; } const { b: isi, e, ...v } = q; fs.writeFileSync(path.join(H, `${f}.${e}`), Buffer.from(isi, 'base64')); fs.writeFileSync(J, JSON.stringify({ ...v, f: `${f}.${e}` })); baru++; }
        M[a].push(JSON.parse(fs.readFileSync(J, 'utf8')));
      }
      await p.evaluate(a => { REK[a] = null; }, a);
    }
    await p.close();
  }));
  const D = { tanda, M }; if (!process.exitCode && !waktu) fs.writeFileSync(daftar, JSON.stringify(D)); console.log(`Lukisan siap: ${baru} baru (${((Date.now() - T0) / 1000).toFixed(0)} dtk)`); return isi(D, H);
}
const isi = (D, H) => Object.fromEntries(Object.entries(D.M).map(([n, A]) => [n, A.map(s => s && { ...s, u: pathToFileURL(path.join(H, s.f)).href })]));
module.exports = { senja, lukis };
if (require.main === module) (async () => { const U = require('./umum'), d = U.folder(process.argv[2]), b = await U.browser(); await lukis(b, d, U.pekerja()); await b.close(); })();
