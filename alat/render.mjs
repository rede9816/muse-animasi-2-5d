#!/usr/bin/env node
// node alat/render.mjs film/contoh            -> hasil/contoh.mp4 (bisa dilanjutkan kalau terputus)
// node alat/render.mjs film/contoh --cek      -> hasil/contoh-cek.jpg (1 gambar per shot)
// node alat/render.mjs film/contoh --cek 0,45 -> frame tertentu
import fs from 'node:fs'; import path from 'node:path'; import http from 'node:http'; import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process'; import { pathToFileURL, fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer-core';

const AKAR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const argv = process.argv.slice(2), filmDir = argv[0]?.replace(/\/$/, '');
const mati = (p) => { console.error('GAGAL: ' + p); process.exit(1); };
if (!filmDir || !fs.existsSync(path.join(AKAR, filmDir, 'film.js'))) mati('Pakai: node alat/render.mjs film/<nama> (harus ada film.js)');
const nama = path.basename(filmDir), hasil = path.join(AKAR, 'hasil'), bingkaiDir = path.join(hasil, nama + '-frame');
fs.mkdirSync(bingkaiDir, { recursive: true });

if (/Math\.random|Date\.now/.test(fs.readFileSync(path.join(AKAR, filmDir, 'film.js'), 'utf8'))) mati('film.js memakai Math.random/Date.now. Pakai acak(benih) dari engine/pena.js supaya gambar tidak berkedip.');
// frame lama hanya dipakai ulang kalau isi engine + film sama
const h = crypto.createHash('sha1');
const hash = (p) => fs.statSync(p).isDirectory() ? fs.readdirSync(p).sort().forEach((n) => hash(path.join(p, n))) : h.update(p).update(fs.readFileSync(p));
hash(path.join(AKAR, 'engine')); hash(path.join(AKAR, filmDir, 'film.js'));
const sidik = h.digest('hex'), capFile = path.join(bingkaiDir, 'versi.txt');
if (!fs.existsSync(capFile) || fs.readFileSync(capFile, 'utf8') !== sidik) { for (const f of fs.readdirSync(bingkaiDir)) fs.rmSync(path.join(bingkaiDir, f)); fs.writeFileSync(capFile, sidik); }

const TIPE = { '.js': 'text/javascript', '.mjs': 'text/javascript', '.html': 'text/html', '.ttf': 'font/ttf', '.png': 'image/png', '.jpg': 'image/jpeg', '.json': 'application/json', '.woff2': 'font/woff2' };
const server = http.createServer((q, s) => {
  if (q.method === 'POST' && q.url.startsWith('/frame/')) {
    const f = Number(q.url.slice(7)), potong = [];
    q.on('data', (c) => potong.push(c));
    q.on('end', () => { const tmp = path.join(bingkaiDir, String(f).padStart(5, '0') + '.jpg.' + process.pid + '.tmp'); fs.writeFileSync(tmp, Buffer.concat(potong)); fs.renameSync(tmp, path.join(bingkaiDir, String(f).padStart(5, '0') + '.jpg')); s.writeHead(200); s.end(); });
    return;
  }
  const p = path.join(AKAR, decodeURIComponent(q.url.split('?')[0]));
  if (!p.startsWith(AKAR + path.sep) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) { s.writeHead(404); return s.end(); }
  s.writeHead(200, { 'content-type': TIPE[path.extname(p)] || 'application/octet-stream' }); fs.createReadStream(p).pipe(s);
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const url = `http://127.0.0.1:${server.address().port}/engine/index.html?film=${filmDir}`;

// Chrome: env CHROME, lalu Chrome/Chromium bawaan sistem (runner GitHub punya
// google-chrome), terakhir default puppeteer. puppeteer-core tidak mengunduh
// Chromium, jadi npm install jauh lebih ringan.
const cariChrome = () => {
  if (process.env.CHROME && fs.existsSync(process.env.CHROME)) return process.env.CHROME;
  for (const c of ['/usr/bin/google-chrome', '/usr/bin/google-chrome-stable', '/usr/bin/chromium', '/usr/bin/chromium-browser', '/opt/google/chrome/chrome'])
    if (fs.existsSync(c)) return c;
  return undefined;
};
// Frame dirender paralel oleh beberapa page dalam satu browser. Tiap frame
// deterministik (acak berbenih), jadi hasil sama seperti render berurutan.
const JUMLAH_PAGE = Math.max(1, Math.min(8, Number(process.env.RENDER_PAGES) || 4));
let browser, total;
async function bukaPage() {
  const page = await browser.newPage();
  page.on('pageerror', (e) => console.error('halaman:', e.message)); page.on('console', (m) => m.type() === 'error' && console.error('konsol:', m.text()));
  await page.goto(url, { waitUntil: 'load' });
  await page.waitForFunction('window.FILM || window.GALAT', { timeout: 180000 });
  const galat = await page.evaluate('window.GALAT'); if (galat) mati(galat);
  return page;
}
async function buka() {
  browser = await puppeteer.launch({ headless: true, executablePath: cariChrome(), protocolTimeout: 240000, args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--disable-dev-shm-usage', '--disable-extensions', '--mute-audio', '--no-first-run'] });
  const page = await bukaPage();
  total = await page.evaluate('FILM.frame');
  return page;
}
const jalur = (f) => path.join(bingkaiDir, String(f).padStart(5, '0') + '.jpg');
// pekerja = { page }; page yang gagal dibuka ulang sendiri, page lain jalan terus
async function satu(pekerja, f) {
  if (fs.existsSync(jalur(f))) return;
  for (let coba = 1; ; coba++) {
    try { await pekerja.page.evaluate((n) => window.FILM.bingkai(n), f); if (!fs.existsSync(jalur(f))) throw new Error('frame tidak terkirim'); return; }
    catch (e) { if (coba === 3) mati(`frame ${f}: ${e.message}`); console.log(`frame ${f} gagal, page dibuka ulang (${coba})`); await pekerja.page.close().catch(() => {}); pekerja.page = await bukaPage(); }
  }
}
// Render daftar frame dengan JUMLAH_PAGE pekerja yang menarik antrean bersama.
async function renderSemua(daftar, pageAwal, lapor) {
  const antre = [...daftar]; let selesai = 0; const mulai = Date.now();
  const pekerja = [{ page: pageAwal }];
  for (let i = 1; i < Math.min(JUMLAH_PAGE, daftar.length); i++) pekerja.push({ page: await bukaPage() });
  console.log(`Render ${daftar.length} frame dengan ${pekerja.length} page paralel`);
  await Promise.all(pekerja.map(async (p) => {
    while (antre.length) {
      const f = antre.shift();
      await satu(p, f);
      selesai++;
      if (lapor && selesai % 30 === 0) console.log(`${selesai}/${daftar.length}  ${((Date.now() - mulai) / 1000).toFixed(0)} dtk`);
    }
  }));
}
const ffmpeg = (a) => execFileSync('ffmpeg', ['-v', 'error', '-y', ...a], { stdio: 'inherit' });
const pageAwal = await buka();

if (argv.includes('--cek')) {
  const daftar = argv[argv.indexOf('--cek') + 1];
  const film = (await import(pathToFileURL(path.join(AKAR, filmDir, 'film.js')))).default;
  const fs_ = daftar ? daftar.split(',').map(Number) : film.shot.map((s) => Math.round((s.mulai + (s.sampai - s.mulai) * 0.6) * 30));
  const tmp = path.join(hasil, nama + '-cek'); fs.rmSync(tmp, { recursive: true, force: true }); fs.mkdirSync(tmp, { recursive: true });
  await renderSemua([...new Set(fs_.map((f) => Math.min(f, total - 1)))], pageAwal, false);
  for (const [i, f] of fs_.entries()) fs.copyFileSync(jalur(Math.min(f, total - 1)), path.join(tmp, String(i).padStart(3, '0') + '.jpg'));
  ffmpeg(['-framerate', '1', '-i', path.join(tmp, '%03d.jpg'), '-vf', `scale=360:640,tile=4x${Math.ceil(fs_.length / 4)}`, '-frames:v', '1', path.join(hasil, nama + '-cek.jpg')]);
  console.log('Lihat hasil/' + nama + '-cek.jpg (frame ' + fs_.join(', ') + ')');
} else {
  await renderSemua(Array.from({ length: total }, (_, f) => f), pageAwal, true);
  const wav = path.join(hasil, nama + '.wav'), suara = fs.existsSync(wav) ? ['-i', wav] : [];
  ffmpeg(['-framerate', '30', '-i', path.join(bingkaiDir, '%05d.jpg'), ...suara, '-frames:v', String(total), '-vf', 'scale=in_range=full:out_range=tv,format=yuv420p', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '19', '-pix_fmt', 'yuv420p', ...(suara.length ? ['-c:a', 'aac', '-b:a', '192k', '-shortest'] : []), '-movflags', '+faststart', path.join(hasil, nama + '.mp4')]);
  console.log('Selesai: hasil/' + nama + '.mp4' + (suara.length ? '' : ' (tanpa suara: jalankan alat/audio.py dulu)'));
}
await browser.close(); server.close();
