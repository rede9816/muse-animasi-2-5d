#!/usr/bin/env node
// node alat/render.mjs film/contoh            -> hasil/contoh.mp4 (bisa dilanjutkan kalau terputus)
// node alat/render.mjs film/contoh --cek      -> hasil/contoh-cek.jpg (1 gambar per shot)
// node alat/render.mjs film/contoh --cek 0,45 -> frame tertentu
import fs from 'node:fs'; import path from 'node:path'; import http from 'node:http'; import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process'; import { pathToFileURL, fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer';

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
  const p = path.join(AKAR, decodeURIComponent(q.url.split('?')[0]));
  if (!p.startsWith(AKAR + path.sep) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) { s.writeHead(404); return s.end(); }
  s.writeHead(200, { 'content-type': TIPE[path.extname(p)] || 'application/octet-stream' }); fs.createReadStream(p).pipe(s);
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const url = `http://127.0.0.1:${server.address().port}/engine/index.html?film=${filmDir}`;

let browser, page, total;
async function buka() {
  await browser?.close().catch(() => {});
  browser = await puppeteer.launch({ headless: true, executablePath: process.env.CHROME || undefined, protocolTimeout: 240000, args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--disable-dev-shm-usage'] });
  page = await browser.newPage(); page.on('pageerror', (e) => console.error('halaman:', e.message)); page.on('console', (m) => m.type() === 'error' && console.error('konsol:', m.text()));
  await page.goto(url, { waitUntil: 'load' });
  await page.waitForFunction('window.FILM || window.GALAT', { timeout: 180000 });
  const galat = await page.evaluate('window.GALAT'); if (galat) mati(galat);
  total = await page.evaluate('FILM.frame');
}
const jalur = (f) => path.join(bingkaiDir, String(f).padStart(5, '0') + '.jpg');
async function satu(f) {
  if (fs.existsSync(jalur(f))) return;
  for (let coba = 1; ; coba++) {
    try { const d = await page.evaluate((n) => window.FILM.bingkai(n), f); fs.writeFileSync(jalur(f) + '.tmp', Buffer.from(d.split(',')[1], 'base64')); fs.renameSync(jalur(f) + '.tmp', jalur(f)); return; }
    catch (e) { if (coba === 3) mati(`frame ${f}: ${e.message}`); console.log(`frame ${f} gagal, browser dibuka ulang (${coba})`); await buka(); }
  }
}
const ffmpeg = (a) => execFileSync('ffmpeg', ['-v', 'error', '-y', ...a], { stdio: 'inherit' });
await buka();

if (argv.includes('--cek')) {
  const daftar = argv[argv.indexOf('--cek') + 1];
  const film = (await import(pathToFileURL(path.join(AKAR, filmDir, 'film.js')))).default;
  const fs_ = daftar ? daftar.split(',').map(Number) : film.shot.map((s) => Math.round((s.mulai + (s.sampai - s.mulai) * 0.6) * 30));
  const tmp = path.join(hasil, nama + '-cek'); fs.rmSync(tmp, { recursive: true, force: true }); fs.mkdirSync(tmp, { recursive: true });
  for (const [i, f] of fs_.entries()) { await satu(Math.min(f, total - 1)); fs.copyFileSync(jalur(Math.min(f, total - 1)), path.join(tmp, String(i).padStart(3, '0') + '.jpg')); }
  ffmpeg(['-framerate', '1', '-i', path.join(tmp, '%03d.jpg'), '-vf', `scale=360:640,tile=4x${Math.ceil(fs_.length / 4)}`, '-frames:v', '1', path.join(hasil, nama + '-cek.jpg')]);
  console.log('Lihat hasil/' + nama + '-cek.jpg (frame ' + fs_.join(', ') + ')');
} else {
  const mulai = Date.now();
  for (let f = 0; f < total; f++) {
    if (f && f % 150 === 0) await buka();          // browser disegarkan supaya memori tidak menumpuk
    await satu(f);
    if (f % 30 === 0) console.log(`${f}/${total}  ${((Date.now() - mulai) / 1000).toFixed(0)} dtk`);
  }
  const wav = path.join(hasil, nama + '.wav'), suara = fs.existsSync(wav) ? ['-i', wav] : [];
  ffmpeg(['-framerate', '30', '-i', path.join(bingkaiDir, '%05d.jpg'), ...suara, '-frames:v', String(total), '-vf', 'scale=in_range=full:out_range=tv,format=yuv420p', '-c:v', 'libx264', '-preset', 'medium', '-crf', '19', '-pix_fmt', 'yuv420p', ...(suara.length ? ['-c:a', 'aac', '-b:a', '192k', '-shortest'] : []), '-movflags', '+faststart', path.join(hasil, nama + '.mp4')]);
  console.log('Selesai: hasil/' + nama + '.mp4' + (suara.length ? '' : ' (tanpa suara: jalankan alat/audio.py dulu)'));
}
await browser.close(); server.close();
