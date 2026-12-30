// Fungsi bersama semua alat: membuka browser, memuat puisi, mencari ffmpeg.
const fs = require('fs'), path = require('path'), { pathToFileURL } = require('url');
const AKAR = path.resolve(__dirname, '..');

// Urutan: variabel FFMPEG -> ffmpeg-static (dari npm install) -> ffmpeg di PATH.
function ffmpeg() {
  if (process.env.FFMPEG) return process.env.FFMPEG;
  try { const f = require('ffmpeg-static'); if (f && fs.existsSync(f)) return f; } catch {}
  return 'ffmpeg';
}

// Terima "07", "07-rumah-..." atau path folder.
function folder(x) {
  if (!x) gagal('Sebutkan puisinya, misalnya: 07');
  if (fs.existsSync(path.join(x, 'video.json'))) return path.resolve(x);
  const P = path.join(AKAR, 'puisi'), d = fs.readdirSync(P).filter(n => n === x || n.startsWith(x + '-'));
  if (d.length !== 1) gagal(`Puisi "${x}" tidak ditemukan. Yang ada:\n  ` + fs.readdirSync(P).join('\n  '));
  return path.join(P, d[0]);
}
const rencana = d => JSON.parse(fs.readFileSync(path.join(d, 'video.json'), 'utf8'));
// Di video.json, lim null = tanpa batas (video sampai akhir).
const batas = h => h.lim == null ? 1e9 : h.lim;
function gagal(p) { console.error(p); process.exit(1); }

async function browser() {
  const { chromium } = require('playwright');
  // Sengaja memakai Chromium bawaan Playwright yang versinya terkunci, bukan Chrome di komputer.
  try { return await chromium.launch(); }
  catch (e) { gagal('Browser belum terpasang. Jalankan: npx playwright install chromium\n\n' + e.message.split('\n')[0]); }
}
async function halaman(b, d, potret, html = 'a.html', waktu) {
  const p = await b.newPage({ viewport: potret ? { width: 1080, height: 1920 } : { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
  p.on('pageerror', e => { console.error('ERROR di halaman:', e.message.slice(0, 300)); process.exitCode = 1; });
  await p.goto(pathToFileURL(path.join(d, html)).href);
  const sj = require('./lukis').senja(d), f = await p.evaluate(async h => (await document.fonts.load(h)).length, sj ? '60px Tulis' : '700 60px Lem');
  if (!f) gagal(`Font ${sj ? 'Senja' : 'Lemonada'} tidak termuat. Pastikan folder font lengkap.`);
  if (sj) { b.lukisan ||= {}; b.lukisan[d] ||= require('./lukis').lukis(b, d, pekerja(), waktu); await p.evaluate(M => pasang(M), await b.lukisan[d]); }   // gaya Senja: lukisan dibuat sekali, dipakai semua halaman
  return p;
}
// Jalankan fungsi untuk tiap butir dengan beberapa halaman sekaligus.
async function paralel(n, isi, kerja) { let i = 0; await Promise.all(Array.from({ length: n }, async () => { while (i < isi.length) { const k = i++; await kerja(isi[k], k); } })); }
const pekerja = () => +process.env.HALAMAN || Math.max(1, Math.min(4, require('os').cpus().length));
module.exports = { AKAR, ffmpeg, folder, rencana, batas, gagal, browser, halaman, paralel, pekerja, path, fs };
