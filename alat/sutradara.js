// Pintu masuk mesin sutradara.  npm run sutradara -- 12 [susun|periksa|suara|status|papan]
// "suara" = musik + SFX + campur sekaligus. "papan" = satu gambar berisi kurva emosi, kamera, ekspresi, musik, dan SFX.
const { spawnSync } = require('child_process');
const U = require('./umum'), { path, fs } = U;
const a = process.argv.slice(2), [x, k = 'status'] = a.filter(q => !q.startsWith('--'));
if (!x) U.gagal('Pakai: npm run sutradara -- 12 [susun|periksa|suara|status|papan]');
const py = [path.join(U.AKAR, '.venv', 'Scripts', 'python.exe'), path.join(U.AKAR, '.venv', 'bin', 'python')].find(f => fs.existsSync(f)) || (process.platform === 'win32' ? 'python' : 'python3');
const jalan = (c, b) => { const r = spawnSync(c, b, { stdio: 'inherit', cwd: U.AKAR }); if (r.error) U.gagal(r.error.message); if (r.status) process.exit(r.status); };
(async () => {
  if (k !== 'papan') jalan(py, [path.join(__dirname, 'sutradara.py'), ...a]);
  if (k === 'suara') jalan(process.execPath, [path.join(__dirname, 'campur.js'), x]);
  if (k !== 'papan') return;
  const d = U.folder(x), f = path.join(d, 'arahan.json'); if (!fs.existsSync(f)) U.gagal('arahan.json belum ada. Jalankan rencana.py dulu.');
  const A = JSON.parse(fs.readFileSync(f, 'utf8')), G = A.gambar, e = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'), W = 1760, per = Math.max(60, Math.min(90, A.END)), n = Math.ceil(A.END / per), H = 330;
  const wr = { tenang: '#7fb3e6', bahagia: '#ffc93c', cinta: '#ff7fb0', rindu: '#b58be0', haru: '#ff9f80', sedih: '#4f7fd0', hancur: '#30408f', sepi: '#8a93b8', kecewa: '#9a6fb0', cemas: '#e08a3c', kaget: '#ff6b5e', marah: '#d8433f', lelah: '#8f8a9e', tekad: '#2f9e8f', harap: '#ffd86b', doa: '#c9b6ff' };
  let s = '';
  for (let r = 0; r < n; r++) {
    const a0 = r * per, X = t => 70 + (t - a0) / per * (W - 90), y = 70 + r * H, L = G.filter(g => g.t1 > a0 && g.t0 < a0 + per); let kv = '';
    for (let t = 0; t <= per; t += 5) s += `<text x="${X(a0 + t)}" y="${y - 8}" class="k" text-anchor="middle">${Math.floor((a0 + t) / 60)}:${String((a0 + t) % 60 | 0).padStart(2, '0')}</text>`;
    L.forEach((g, i) => {
      const x0 = X(Math.max(a0, g.t0)), x1 = X(Math.min(a0 + per, g.t1)), w = x1 - x0, b = w / 6.6 | 0, h = 80 * g.kuat, p = (t, q) => e(t).slice(0, Math.max(0, q));
      s += `<rect x="${x0}" y="${y + 84 - h}" width="${w - 2}" height="${h}" rx="3" fill="${wr[g.emosi] || '#aaa'}"/>${g.puncak ? `<text x="${x0 + w / 2}" y="${y + 80 - h}" text-anchor="middle" font-size="16">★</text>` : ''}`;
      [[g.emosi, 102, 700], [g.kamera.split(',')[0], 122, 400], [g.raut, 142, 400], [g.gerak, 162, 400], [g.teks.replace(/[*]/g, ''), 184, 400]].forEach(([t, dy, wt], j) => s += `<text x="${x0 + 2}" y="${y + dy}" font-weight="${wt}" ${j === 4 ? 'fill="#777"' : ''}>${p(t, b)}</text>`);
      g.sfx.forEach((q, j) => { const v = q.latar; s += v ? `<rect x="${x0}" y="${y + 196}" width="${w}" height="16" fill="#cfe8df"/>${i && L[i - 1].sfx.some(z => z.nama === q.nama) ? '' : `<text x="${x0 + 3}" y="${y + 208}">${e(q.nama)}</text>`}` : `<circle cx="${X(q.t)}" cy="${y + 224}" r="4" fill="#d8433f"/><text x="${X(q.t) + 6}" y="${y + 228 + (i % 3) * 14}">${e(q.nama)}</text>`; });
    });
    ['Emosi', '', 'Kamera', 'Ekspresi', 'Gerak', 'Kalimat', 'Latar', 'Efek'].forEach((t, i) => t && (s += `<text x="4" y="${y + [102, 0, 122, 142, 162, 184, 208, 228][i]}" class="k">${t}</text>`));
  }
  const b = await U.browser(), p = await b.newPage({ viewport: { width: W, height: 40 + n * H }, deviceScaleFactor: 2 });
  await p.setContent(`<body style="margin:0;background:#fff"><svg width="${W}" height="${40 + n * H}" font-family="sans-serif" font-size="11.5" fill="#222"><style>.k{fill:#888}</style><text x="4" y="26" font-size="18" font-weight="700">${e(U.rencana(d).judul)} · musik ${e(A.musik)}</text>${s}</svg>`);
  const o = path.join(U.AKAR, 'hasil', 'periksa', path.basename(d), 'papan-sutradara.jpg'); fs.mkdirSync(path.dirname(o), { recursive: true });
  await p.screenshot({ path: o, type: 'jpeg', quality: 88 }); await b.close(); console.log(path.relative(U.AKAR, o));
})();
