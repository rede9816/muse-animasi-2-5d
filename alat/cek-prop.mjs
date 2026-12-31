// node alat/cek-prop.mjs [film/<nama>]  -> memeriksa mutu semua prop (pustaka + `props` milik film)
import path from 'node:path'; import { pathToFileURL } from 'node:url';
import { DATA, periksa } from '../engine/aset/prop.js';
let data = DATA;
if (process.argv[2]) data = { ...DATA, ...((await import(pathToFileURL(path.resolve(process.argv[2], 'film.js')))).default.props || {}) };
const salah = Object.entries(data).flatMap(([n, b]) => periksa(n, b));
if (salah.length) { console.error('PROP BELUM LAYAK:\n  ' + salah.join('\n  ')); process.exit(1); }
console.log(`${Object.keys(data).length} prop lolos standar.`);
