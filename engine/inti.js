// inti.js: mesin film. Jangan diubah per film. Film hanya menulis film/<nama>/film.js.
import * as THREE from 'three';
import { acak } from './pena.js';
import * as silang from './aset/silang.js';
import * as tokoh from './aset/tokoh.js';
import { rumput, daun, awan } from './aset/alam.js';
import { hp, balon } from './aset/benda.js';
import { TEMPAT, WAKTU } from './tempat.js';
import { DATA, jadiAset, periksa } from './aset/prop.js';
import { TATA } from './tata.js';

export const L = 1080, T = 1920, FPS = 30;
const ASET = { ...jadiAset(DATA), tokoh, rumput, daun, awan, hp, balon, silang };
export const klem = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const lerp = (a, b, k) => a + (b - a) * k;
export const halus = (t, a, b) => { const u = klem((t - a) / (b - a)); return u * u * (3 - 2 * u); };
/** muncul dengan pantulan: 0 -> sedikit lewat -> 1 */
export const pop = (t, mulai, lama = 0.35) => { const u = klem((t - mulai) / lama); if (!u) return 0; const v = u - 1; return 1 + v * v * (3.2 * v + 2.2); };

export async function buat(film, kanvas) {
  const kurang = Object.entries(film.props || {}).flatMap(([n, b]) => periksa(n, b));
  if (kurang.length) throw new Error('Prop belum layak:\n' + kurang.join('\n'));
  const milik = { ...jadiAset(film.props || {}), ...film.aset }, cari = (n) => milik[n] || ASET[n];
  const gl = new THREE.WebGLRenderer({ antialias: true }); // tanpa preserveDrawingBuffer: hasil WebGL langsung digambar ke kanvas 2D dalam tugas yang sama
  gl.setSize(L, T, false); gl.shadowMap.enabled = true; gl.shadowMap.type = THREE.PCFSoftShadowMap;
  const adegan = new THREE.Scene(), kamera = new THREE.PerspectiveCamera(40, L / T, 0.1, 200), g = kanvas.getContext('2d');
  kanvas.width = L; kanvas.height = T;
  const hemi = new THREE.HemisphereLight('#cfe8ff', '#7a6a55', 1.7), surya = new THREE.DirectionalLight('#fff0cf', 2.0);
  surya.position.set(4, 7, 5); surya.castShadow = true; surya.shadow.mapSize.set(1024, 1024); surya.shadow.bias = -0.0006;
  Object.assign(surya.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8 }); adegan.add(hemi, surya);

  // ---- tekstur kartu dengan cache terbatas (anti kehabisan memori) ----
  const cache = new Map(), BATAS = 160;
  const tekstur = (nama, p) => {
    const a = cari(nama);
    if (!a) throw new Error(`Aset "${nama}" tidak ada. Pilihan: ${Object.keys({ ...ASET, ...milik }).join(', ')}`);
    const kunci = nama + JSON.stringify(p, (k, v) => (typeof v === 'number' ? Math.round(v * 20) / 20 : v));
    let t = cache.get(kunci);
    if (t) { cache.delete(kunci); cache.set(kunci, t); return t; }
    const c = document.createElement('canvas'); [c.width, c.height] = a.ukuran; a.gambar(c.getContext('2d'), p);
    t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
    cache.set(kunci, t);
    if (cache.size > BATAS) { const [k0, t0] = cache.entries().next().value; t0.dispose(); cache.delete(k0); }
    return t;
  };
  const bahanKartu = (t) => new THREE.MeshLambertMaterial({ map: t, alphaTest: 0.5, side: THREE.DoubleSide, emissive: '#ffffff', emissiveMap: t, emissiveIntensity: 0.45 });
  const buatKartu = (t, w, h) => { const geo = new THREE.PlaneGeometry(w, h); geo.translate(0, h / 2, 0); const m = new THREE.Mesh(geo, bahanKartu(t)); m.castShadow = true; m.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: t, alphaTest: 0.5 }); return m; };

  // ---- dunia: tiap lokasi dibuat sekali, hanya yang dipakai shot ini yang terlihat ----
  let kini;   // lokasi yang sedang dibangun
  const tambah = (m) => { kini.grup.add(m); return m; };
  const gerak = { push: (fn) => kini.gerak.push(fn) };
  const toon = (c) => new THREE.MeshLambertMaterial({ color: c });
  const gradasi = (atas, bawah) => { const c = document.createElement('canvas'); c.width = 8; c.height = 512; const q = c.getContext('2d'), gr = q.createLinearGradient(0, 0, 0, 512); gr.addColorStop(0, atas); gr.addColorStop(0.62, bawah); q.fillStyle = gr; q.fillRect(0, 0, 8, 512); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; };
  const dummy = new THREE.Object3D();
  const sebar = (nama, p, w, h, posisi, angin = 0.08) => {
    const im = new THREE.InstancedMesh((() => { const q = new THREE.PlaneGeometry(w, h); q.translate(0, h / 2, 0); return q; })(), bahanKartu(tekstur(nama, p)), posisi.length);
    im.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: im.material.map, alphaTest: 0.5 }); im.castShadow = true; im.frustumCulled = false; tambah(im);
    gerak.push((t) => { posisi.forEach((q, i) => { dummy.position.set(q.x, q.y, q.z); dummy.rotation.set(q.rx || 0, q.ry || 0, (q.rz || 0) + Math.sin(t * 1.8 + q.x * 1.7 + q.z) * angin); dummy.scale.setScalar(q.s || 1); dummy.updateMatrix(); im.setMatrixAt(i, dummy.matrix); }); im.instanceMatrix.needsUpdate = true; });
  };
  const dunia = {
    THREE, gerak, tambah,
    langit(atas = '#4f9ff0', bawah = '#d8f1ff') { kini.latar = gradasi(atas, bawah); kini.kabut = new THREE.Fog(bawah, 18, 60); },
    cahaya(o) { Object.assign(kini.sinar, o); },
    tanah(warna = '#7cc45a', ukuran = 80) {
      const c = document.createElement('canvas'); c.width = c.height = 512; const q = c.getContext('2d'), r = acak(3); q.fillStyle = warna; q.fillRect(0, 0, 512, 512);
      for (let i = 0; i < 2600; i++) { q.fillStyle = r() > 0.5 ? 'rgba(255,250,200,.13)' : 'rgba(40,20,80,.11)'; q.beginPath(); q.ellipse(r() * 512, r() * 512, 2 + r() * 7, 2 + r() * 4, r() * 3, 0, 7); q.fill(); }
      const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(ukuran / 4, ukuran / 4);
      const m = new THREE.Mesh(new THREE.PlaneGeometry(ukuran, ukuran), new THREE.MeshLambertMaterial({ map: t })); m.rotation.x = -Math.PI / 2; m.receiveShadow = true; return tambah(m);
    },
    padangRumput({ x = [-6, 6], z = [-6, 3], jumlah = 350, tinggi = 0.35, benih = 11, hindari = [] } = {}) {
      const r = acak(benih);
      for (let v = 0; v < 3; v++) {
        const pos = [];
        for (let i = 0; i < jumlah / 3; i++) { const p = { x: lerp(x[0], x[1], r()), y: 0, z: lerp(z[0], z[1], r()), s: 0.6 + r() * 0.8, ry: (r() - 0.5) * 0.8 }; if (!hindari.some(([hx, hz, hr]) => Math.hypot(p.x - hx, p.z - hz) < hr)) pos.push(p); }
        sebar('rumput', { benih: v + 2, bunga: v === 2 ? 1 : 0 }, tinggi, tinggi, pos);
      }
    },
    pohon({ x = 0, z = -3, tinggi = 3, warna = '#4aa84a', benih = 5 } = {}) {
      const r = acak(benih), h = tinggi * 0.5;
      const batang = new THREE.Mesh(new THREE.CylinderGeometry(tinggi * 0.045, tinggi * 0.075, h, 10), toon('#8a5a38')); batang.position.set(x, h / 2, z); batang.castShadow = true; tambah(batang);
      for (const s of [-1, 1]) { const d = new THREE.Mesh(new THREE.CylinderGeometry(tinggi * 0.018, tinggi * 0.03, h * 0.6, 8), toon('#8a5a38')); d.position.set(x + s * tinggi * 0.09, h * 0.95, z); d.rotation.z = -s * 0.7; tambah(d); }
      const R = tinggi * 0.27;
      for (let v = 0; v < 3; v++) {
        const pos = [];
        for (let i = 0; i < 70; i++) { const a = r() * 6.283, b = Math.acos(2 * r() - 1), q = Math.cbrt(r()) * R; pos.push({ x: x + Math.sin(b) * Math.cos(a) * q * 1.15, y: h + R * 0.7 + Math.cos(b) * q * 0.85 - R * 0.4, z: z + Math.sin(b) * Math.sin(a) * q * 0.8, rz: (r() - 0.5) * 2, ry: (r() - 0.5), s: 0.8 + r() * 0.5 }); }
        sebar('daun', { benih: v + 1, warna: [warna, '#5fbf4f', '#3d9450'][v] }, R * 0.75, R * 0.75, pos, 0.05);
      }
    },
    air({ x = 0, z = -4, lebar = 8, dalam = 4, warna = '#2f9fe0' } = {}) {
      const u = { uT: { value: 0 }, uC: { value: new THREE.Color(warna) }, uS: { value: new THREE.Vector2(lebar, dalam) } };
      const m = new THREE.Mesh(new THREE.PlaneGeometry(lebar, dalam, 96, 64), new THREE.ShaderMaterial({
        uniforms: u, transparent: true,
        vertexShader: 'uniform float uT; varying vec2 v; varying float h; void main(){ v=uv; vec3 p=position; h=sin(p.x*2.1+uT*1.7)*.5+sin(p.y*3.3-uT*2.2+p.x)*.5; p.z+=h*.045; gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}',
        fragmentShader: `uniform float uT; uniform vec3 uC; uniform vec2 uS; varying vec2 v; varying float h;
          void main(){ vec2 p=v*uS;
            vec3 c=mix(uC*.72,uC*1.12,v.y);                                   // dalam -> dangkal
            c=mix(c,uC*1.35+.08,smoothstep(.35,.45,h));                       // pita cahaya kartun
            float w=sin(p.x*5.+sin(p.y*4.+uT*1.5)*1.6)+sin(p.y*6.-uT*1.3+sin(p.x*3.)*1.4);
            c=mix(c,vec3(.86,.97,1.),smoothstep(1.62,1.72,w)*.85);            // garis pantulan
            vec2 e=min(v,1.-v)*uS; float tepi=min(e.x,e.y)+sin((p.x+p.y)*7.+uT*3.)*.035;
            c=mix(vec3(1.),c,smoothstep(.09,.13,tepi));                       // busa tepi
            gl_FragColor=vec4(c,.96);
            #include <colorspace_fragment>
          }`,
      }));
      m.rotation.x = -Math.PI / 2; m.position.set(x, 0.03, z); tambah(m); gerak.push((t) => { u.uT.value = t; });
    },
    batu({ x, z, r = 0.25, warna = '#a9a5b8', benih = 1 }) {
      const q = acak(benih), geo = new THREE.IcosahedronGeometry(r, 1), p = geo.attributes.position, skala = new Map();
      for (let i = 0; i < p.count; i++) { const k = [p.getX(i), p.getY(i), p.getZ(i)].map((n) => n.toFixed(3)).join(); if (!skala.has(k)) skala.set(k, 0.75 + q() * 0.5); const s = skala.get(k); p.setXYZ(i, p.getX(i) * s, p.getY(i) * s * 0.7, p.getZ(i) * s); }
      geo.computeVertexNormals(); const m = new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ color: warna, flatShading: true })); m.position.set(x, r * 0.35, z); m.castShadow = m.receiveShadow = true; tambah(m);
    },
    awan({ jumlah = 5, benih = 4 } = {}) {
      const r = acak(benih);
      for (let i = 0; i < jumlah; i++) { const k = buatKartu(tekstur('awan', { benih: i + 1 }), 5, 2.5); k.material.fog = false; k.material.emissiveIntensity = 0.6; k.material.color.set('#999999'); k.castShadow = false; const x0 = (i - jumlah / 2) * 5 + r() * 2; k.position.set(x0, 5 + r() * 5, -20); tambah(k); gerak.push((t) => { k.position.x = x0 + t * 0.12; }); }
    },
    kotak(u, p, warna, o = {}) { const m = benda(new THREE.BoxGeometry(...u), p, warna, o); if (o.miring) m.rotation.x = o.miring; return m; },
    silinder([a, b, t], p, warna, o = {}) { return benda(new THREE.CylinderGeometry(a, b, t, 24), p, warna, o); },
    bola(r, p, warna, o = {}) { return benda(new THREE.SphereGeometry(r, 24, 16), p, warna, o); },
    /** motif: kayu, ubin, aspal, tanah */
    lantai(motif, warna, [w, h] = [9, 9], [x, y, z] = [0, 0.005, 0.8]) {
      const c = document.createElement('canvas'); c.width = c.height = 512; const q = c.getContext('2d'), r = acak(5); q.fillStyle = warna; q.fillRect(0, 0, 512, 512);
      if (motif === 'kayu') for (let i = 0; i < 8; i++) { q.fillStyle = r() > 0.5 ? 'rgba(255,230,180,.14)' : 'rgba(60,20,40,.12)'; q.fillRect(i * 64, 0, 64, 512); q.fillStyle = 'rgba(40,10,30,.4)'; q.fillRect(i * 64, 0, 4, 512); q.fillRect(i * 64, r() * 512, 64, 4); }
      else if (motif === 'ubin') for (let i = 0; i < 16; i++) { const a = i % 4, b = i >> 2; q.fillStyle = (a + b) % 2 ? 'rgba(40,20,70,.16)' : 'rgba(255,255,255,.12)'; q.fillRect(a * 128, b * 128, 128, 128); q.strokeStyle = 'rgba(40,20,60,.35)'; q.lineWidth = 4; q.strokeRect(a * 128, b * 128, 128, 128); }
      else for (let i = 0; i < 2200; i++) { q.fillStyle = r() > 0.5 ? 'rgba(255,245,220,.16)' : 'rgba(20,10,40,.18)'; q.fillRect(r() * 512, r() * 512, 3 + r() * 5, 3 + r() * 4); }
      const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(w / 2, h / 2);
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshLambertMaterial({ map: t })); m.rotation.x = -Math.PI / 2; m.position.set(x, y, z); m.receiveShadow = true; return tambah(m);
    },
    gedung({ x, z, y = 0, lebar = 2, tinggi = 3, warna = '#5f7fb8', malam = false, benih = 1 }) {
      const c = document.createElement('canvas'); c.width = 256; c.height = 512; const q = c.getContext('2d'), r = acak(benih + 100); q.fillStyle = warna; q.fillRect(0, 0, 256, 512);
      const e = document.createElement('canvas'); e.width = 256; e.height = 512; const k = e.getContext('2d'); k.fillStyle = '#000'; k.fillRect(0, 0, 256, 512);
      for (let j = 0; j < 8; j++) for (let i = 0; i < 4; i++) { const on = malam && r() > 0.45; q.fillStyle = '#231a2b'; q.fillRect(22 + i * 58, 26 + j * 60, 40, 40); q.fillStyle = on ? '#ffd97a' : '#bfe6ff'; q.fillRect(26 + i * 58, 30 + j * 60, 32, 32); if (on) { k.fillStyle = '#b98a30'; k.fillRect(26 + i * 58, 30 + j * 60, 32, 32); } }
      const tx = (cv) => { const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; return t; };
      const m = new THREE.Mesh(new THREE.BoxGeometry(lebar, tinggi, 1), new THREE.MeshLambertMaterial({ map: tx(c), emissive: '#ffffff', emissiveMap: tx(e) })); m.position.set(x, y + tinggi / 2, z); tambah(m);
      benda(new THREE.BoxGeometry(lebar + 0.14, 0.14, 1.14), [x, y + tinggi, z], '#f4ead8');
    },
    lampuJalan({ x, z, nyala = false }) { this.silinder([0.035, 0.05, 2.4], [x, 1.2, z], '#3a3f55'); this.kotak([0.45, 0.06, 0.12], [x - Math.sign(x) * 0.2, 2.4, z], '#3a3f55'); this.bola(0.11, [x - Math.sign(x) * 0.4, 2.33, z], '#ffe9a8', { nyala: nyala ? 1 : 0.1 }); },
    gunung({ x, z, r = 10, tinggi = 8, warna = '#6f9a7a' }) {
      const a = benda(new THREE.ConeGeometry(r, tinggi, 9), [x, tinggi / 2 - 0.2, z], warna, { datar: true }); const b = benda(new THREE.ConeGeometry(r * 0.28, tinggi * 0.28, 9), [x, tinggi * 0.86 - 0.17, z], '#f6f8ff', { datar: true }); a.material.fog = b.material.fog = false; a.castShadow = b.castShadow = false;
    },
    kelapa({ x, z, tinggi = 3 }) {
      for (let i = 0; i < 7; i++) this.silinder([0.075, 0.1, tinggi / 7 + 0.02], [x + (i / 7) ** 2 * 0.5, tinggi / 14 + i * tinggi / 7, z], i % 2 ? '#a8764a' : '#8a5a38');
      const atas = [x + 0.42, tinggi, z];
      for (let i = 0; i < 7; i++) { const a = i / 7 * 6.283, d = new THREE.Mesh(new THREE.SphereGeometry(0.5, 16, 8), toon(i % 2 ? '#3f9a4a' : '#56b85a')); d.scale.set(1.9, 0.09, 0.42); d.position.set(atas[0] + Math.cos(a) * 0.8, atas[1] - 0.12, atas[2] - Math.sin(a) * 0.8); d.rotation.set(0, a, -0.3, 'YXZ'); d.castShadow = true; tambah(d); gerak.push((t) => { d.rotation.z = -0.3 + Math.sin(t * 1.5 + i) * 0.06; }); }
      for (const s of [-1, 1]) this.bola(0.13, [atas[0] + s * 0.12, tinggi - 0.18, z + 0.1], '#7a5230');
    },
    bintang() { const r = acak(9); for (let i = 0; i < 90; i++) { const m = benda(new THREE.SphereGeometry(0.04 + r() * 0.04, 6, 4), [-18 + r() * 36, 3 + r() * 16, -24], '#ffffff', { nyala: 1 }); m.material.fog = false; m.castShadow = false; } },
  };
  function benda(geo, p, warna, o = {}) {
    const m = new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ color: warna, flatShading: !!o.datar, emissive: o.nyala ? warna : '#000000', emissiveIntensity: o.nyala || 0 }));
    m.position.set(...p); m.castShadow = m.receiveShadow = true;
    if (o.kedip !== undefined) gerak.push((t) => { m.material.emissiveIntensity = Math.sin(t * 6 + o.kedip * 3) > -0.3 ? 1 : 0.15; });
    return tambah(m);
  }
  /** prop sebagai benda di dunia (hiasan lokasi) */
  dunia.prop = (nama, { x = 0, y = 0, z = 0, tinggi = 0.6 }) => { const m = buatKartu(tekstur(nama, {}), tinggi, tinggi); m.position.set(x, y, z); return tambah(m); };
  if (!film.bebas && film.shot.every((q) => q.tata)) {
    const salah = [];
    film.shot.forEach((q, i) => {
      const l = q.sampai - q.mulai, a = film.shot[i - 1];
      if (!TATA[q.tata]) salah.push(`shot ${i + 1}: tata "${q.tata}" tidak ada (${Object.keys(TATA).join(', ')})`);
      if (l < 1 || l > 4.5) salah.push(`shot ${i + 1}: lamanya ${l.toFixed(1)} dtk, harus 1-4,5`);
      if (a && a.tata === q.tata) salah.push(`shot ${i + 1}: tata "${q.tata}" sama dengan shot sebelumnya`);
      for (const siapa of ['tokoh', 'teman']) {
        const o = q[siapa];
        if (o && o.gerak && !['jalan', 'jalan-masuk', 'jalan-keluar', 'jalan-dekat', 'jalan-depan', 'jalan-belakang'].includes(o.gerak)) salah.push(`shot ${i + 1}: gerak "${o.gerak}" tidak ada (jalan, jalan-masuk, jalan-keluar, jalan-dekat, jalan-depan, jalan-belakang)`);
        if (o && o.arah !== undefined && o.arah !== 1 && o.arah !== -1) salah.push(`shot ${i + 1}: arah harus 1 (ke kanan) atau -1 (ke kiri)`);
      }
    });
    const n = new Set(film.shot.map((q) => (q.tempat || 'taman').split(':')[0])).size, perlu = Math.min(5, Math.ceil(film.durasi / 6));
    if (n < perlu) salah.push(`hanya ${n} tempat, minimal ${perlu}`);
    for (const [, , t] of film.subtitle || []) if (t.split(' ').length > 6) salah.push(`subtitle terlalu panjang (maks 6 kata): ${t}`);
    if (salah.length) throw new Error('Film belum layak:\n' + salah.join('\n'));
  }
  const lokasi = new Map();
  for (const sh of film.shot) {
    const kunci = sh.tempat || 'taman';
    if (lokasi.has(kunci)) continue;
    const [nama, waktu = 'siang'] = kunci.split(':'), bangun = film.tempat?.[nama] || TEMPAT[nama];
    if (!bangun || !WAKTU[waktu]) throw new Error(`Tempat "${kunci}" tidak ada. Tempat: ${Object.keys(TEMPAT).join(', ')}. Waktu: ${Object.keys(WAKTU).join(', ')}`);
    kini = { grup: new THREE.Group(), gerak: [], sinar: { surya: '#fff0cf', kuat: 2, sekitar: 1.7 } };
    adegan.add(kini.grup); lokasi.set(kunci, kini); bangun(dunia, waktu);
  }

  // ---- aktor: dipakai ulang per id ----
  const aktor = new Map();
  const panggung = {
    /** kartu(id, aset, parameter, {x,y,z,tinggi,putar}) : y = posisi kaki/bawah, tinggi dalam meter */
    kartu(id, nama, p = {}, o = {}) {
      const t = tekstur(nama, p), [w, h] = cari(nama).ukuran, tg = o.tinggi ?? 1.5;
      if (!(tg > 0.001)) return;
      let m = aktor.get(id);
      if (!m) { m = buatKartu(t, w / h, 1); aktor.set(id, m); adegan.add(m); }
      if (m.material.map !== t) { m.material.map = m.material.emissiveMap = m.customDepthMaterial.map = t; }
      m.visible = true; m.scale.set(tg, tg, 1); m.position.set(o.x || 0, o.y || 0, o.z || 0); m.rotation.z = o.putar || 0;
    },
  };

  const komposisi = (s, i, t) => {
    const T_ = TATA[s.tata], lt = t - s.mulai, k = halus(t, s.mulai, s.sampai), bicara = (film.subtitle || []).some(([a, b]) => t >= a && t <= b) ? Math.max(0, Math.sin(t * 19)) : 0;
    // gerak jalan sebagai DATA di tokoh/teman: { gerak:'jalan'|'jalan-masuk'|'jalan-keluar'|'jalan-dekat'|'jalan-depan'|'jalan-belakang', arah:1|-1, dari, ke }
    // 'jalan' melintasi posisi tata, 'jalan-masuk' masuk dari luar frame ke posisi tata,
    // 'jalan-dekat' mendekat lalu berhenti di posisi tata, 'jalan-keluar' pergi dari posisi tata.
    // 'jalan-depan' dari jauh (kecil) mendekati kamera membesar berhenti di posisi tata,
    // 'jalan-belakang' dari posisi tata menjauhi kamera mengecil. Untuk dua gerak kedalaman
    // ini dari/ke adalah z dunia (meter, negatif = jauh); arah opsional membuatnya diagonal.
    // Untuk gerak samping dari/ke adalah x dunia. Tanpa gerak, gambar sama seperti dulu.
    const orang = (id, slot, o, fase) => {
      if (!slot || o === false) return;
      const { gerak: mode, arah: arahData, dari: dariData, ke: keData, ...pose } = o;
      if (!mode) {
        const masuk = 0.82 + 0.18 * pop(lt, 0, 0.3);
        panggung.kartu(id, 'tokoh', { ...pose, bicara: id === 'k' ? bicara : 0, kedip: (t + fase) % 2.9 < 0.12 ? 1 : 0 }, { x: slot.x, y: -0.025 * slot.tinggi, tinggi: slot.tinggi * masuk * (1 + 0.008 * Math.sin(t * 3 + fase)) });
        return;
      }
      const arah = arahData === -1 ? -1 : 1;
      // mulai/berhenti halus: kecepatan di ujung separuh kecepatan rata-rata,
      // di tengah 1,25x. kuat = amplop langkah (mengecil saat mulai/berhenti).
      const u = klem(lt / (s.sampai - s.mulai)), k = 0.5 * u + 0.5 * (u * u * (3 - 2 * u));
      const kuat = Math.min(1, 0.35 + 0.65 * (3 * u * (1 - u) / 0.75));
      // fase langkah dari jarak tempuh: satu langkah = kaki menapak sejauh 2x ayunan
      // (74px dari 900px tinggi tokoh, sama dengan amplitudo kaki di tokoh.js).
      // Kedalaman memakai ayunan efektif lebih besar supaya frekuensi langkahnya
      // wajar (jarak kedalaman lebih panjang dari jarak samping).
      const ayunan = 74 / 900 * slot.tinggi, ayunanDalam = 112 / 900 * slot.tinggi;
      const faseLangkah = (jarak, a = ayunan) => Math.round((jarak / (2 * a) * Math.PI) % (2 * Math.PI) / (Math.PI / 60)) * (Math.PI / 60);
      // badan tertinggi saat kaki berpapasan, terendah saat kaki terpisah (tumpuan ganda)
      const bobDari = (langkah) => (0.5 + 0.5 * Math.cos(2 * langkah)) * 0.014 * slot.tinggi * kuat;
      if (mode === 'jalan-depan' || mode === 'jalan-belakang') {
        // gerak kedalaman: z berubah, perspektif kamera yang membesarkan/mengecilkan
        // tokoh dan menurunkan/menaikkan kakinya mengikuti lantai. Tinggi kartu tetap.
        const depan = mode === 'jalan-depan' ? 1 : -1;
        // jalan santai jarak pendek (Bee: terlalu cepat, kejauhan): rentang dipendekkan ~45%
        const rentangZ = depan > 0 ? [-1.25, 0.25] : [0, -1.35];
        const zDari = typeof dariData === 'number' ? dariData : rentangZ[0], zKe = typeof keData === 'number' ? keData : rentangZ[1];
        const z = lerp(zDari, zKe, k);
        // arah yang ditulis eksplisit = diagonal: x ikut bergeser, tiba/pergi menyamping
        const xDari = arahData === undefined || depan < 0 ? slot.x : slot.x - arah * 0.2;
        const xKe = arahData === undefined || depan > 0 ? slot.x : slot.x + arah * 0.2;
        const x = lerp(xDari, xKe, k);
        const langkah = faseLangkah(Math.hypot(z - zDari, x - xDari), ayunanDalam);
        panggung.kartu(id, 'tokoh',
          { tangan: 'jalan', ...pose, langkah, arah: 1, depan, kuat, lirik: pose.lirik ?? 0, bicara: id === 'k' ? bicara : 0, kedip: (t + fase) % 2.9 < 0.12 ? 1 : 0 },
          { x, y: -0.025 * slot.tinggi + bobDari(langkah), z, tinggi: slot.tinggi, putar: Math.sin(langkah) * 0.015 * kuat });
        return;
      }
      const rentang = { jalan: [slot.x - arah * 0.32, slot.x + arah * 0.32], 'jalan-masuk': [slot.x - arah * 0.6, slot.x], 'jalan-dekat': [slot.x - arah * 0.3, slot.x], 'jalan-keluar': [slot.x, slot.x + arah * 0.6] }[mode];
      const dari = typeof dariData === 'number' ? dariData : rentang[0], ke = typeof keData === 'number' ? keData : rentang[1];
      const x = lerp(dari, ke, k);
      const langkah = faseLangkah(Math.abs(x - dari));
      panggung.kartu(id, 'tokoh',
        { tangan: 'jalan', ...pose, langkah, arah, kuat, lirik: pose.lirik ?? arah, bicara: id === 'k' ? bicara : 0, kedip: (t + fase) % 2.9 < 0.12 ? 1 : 0 },
        // miring ringan ke arah jalan + goyangan badan mengikuti langkah
        { x, y: -0.025 * slot.tinggi + bobDari(langkah), tinggi: slot.tinggi, putar: (-arah * 0.022 + Math.sin(langkah) * 0.016) * kuat });
    };
    orang('k', T_.tokoh, s.tokoh === false ? false : { ...(s.tokoh || {}) }, 0);
    orang('t', T_.teman, { gaya: 'pendek', baju: '#ff8a2a', celana: '#55586a', ...(s.teman || {}) }, 1.3);
    const daftar = [].concat(s.prop || []);
    daftar.slice(0, T_.prop.length).forEach((n, j) => {
      const q = T_.prop[j], u = pop(lt, 0.15 + j * 0.3), y = q.y + (q.y > 0 ? Math.sin(t * 2.4 + j) * 0.025 : 0);
      panggung.kartu('p' + j + n, n, {}, { x: q.x, y, z: q.z, tinggi: q.tinggi * u, putar: Math.sin(t * 1.7 + j) * 0.04 });
      if (s.silang && j === 0 && lt > 0.6) panggung.kartu('silang', 'silang', {}, { x: q.x, y, z: q.z + 0.06, tinggi: q.tinggi * pop(lt, 0.6, 0.25) });
    });
    const sisi = i % 2 ? -1 : 1, m = (a, b) => a.map((v, j) => lerp(v, b[j], k) * (j === 0 ? sisi : 1));
    return { pos: m(T_.dari, T_.ke), lihat: [T_.lihat[0] * sisi, T_.lihat[1], T_.lihat[2]], fov: 40 };
  };
  const stiker = (teks, lt) => {
    const u = pop(lt, 0.2, 0.3); if (!u) return;
    g.save(); g.translate(L / 2, 290); g.rotate(-0.055); g.scale(u, u); g.font = '110px Luckiest'; const w = Math.min(960, g.measureText(teks).width + 90);
    const kotakBulat = (dy, warna) => { g.fillStyle = warna; g.beginPath(); g.roundRect(-w / 2, -88 + dy, w, 176, 40); g.fill(); };
    kotakBulat(16, '#231a2b'); kotakBulat(0, '#ff4d5e'); g.strokeStyle = '#fff'; g.lineWidth = 9; g.beginPath(); g.roundRect(-w / 2 + 12, -76, w - 24, 152, 30); g.stroke();
    g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#fff'; g.fillText(teks, 0, 10, w - 70); g.restore();
  };
  // subtitle karaoke: maksimal 3 kata per baris, kata yang sedang dibaca diberi kotak kuning
  const subtitle = (sub, t) => {
    const [a, b, teks, y0 = 1470] = sub, kata = teks.replace(/\*/g, '').split(' '), jum = kata.join('').length;
    let lalu = 0, aktif = kata.length - 1; for (let i = 0; i < kata.length; i++) { lalu += kata[i].length; if ((t - a) / (b - a) <= lalu / jum) { aktif = i; break; } }
    g.font = '900 78px Poppins'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.lineJoin = 'round';
    for (let r = 0, n = 0; r * 3 < kata.length; r++) {
      const baris = kata.slice(r * 3, r * 3 + 3), lebar = baris.map((w) => g.measureText(w).width), celah = 34, total = lebar.reduce((x, y) => x + y, 0) + celah * (baris.length - 1), sk = Math.min(1, 960 / total);
      g.save(); g.translate(L / 2, y0 + r * 112); g.scale(sk, sk); let x = -total / 2;
      baris.forEach((w, j) => {
        if (n === aktif) { g.fillStyle = '#ffd92e'; g.beginPath(); g.roundRect(x - 16, -56, lebar[j] + 32, 112, 24); g.fill(); g.fillStyle = '#231a2b'; }
        else { g.strokeStyle = '#231a2b'; g.lineWidth = 18; g.strokeText(w, x, 4); g.fillStyle = '#fff'; }
        g.fillText(w, x, 4); x += lebar[j] + celah; n++;
      });
      g.restore();
    }
  };

  // ---- satu frame ----
  const kameraPada = (kunci, t) => {
    let i = 0; while (i < kunci.length - 2 && t > kunci[i + 1].t) i++;
    const a = kunci[i], b = kunci[Math.min(i + 1, kunci.length - 1)], k = a === b ? 0 : halus(t, a.t, b.t), m = (p, q) => p.map((v, j) => lerp(v, q[j], k));
    return { pos: m(a.pos, b.pos), lihat: m(a.lihat, b.lihat), fov: lerp(a.fov || 40, b.fov || 40, k) };
  };
  return {
    frame: Math.round(film.durasi * FPS),
    gambar(f) {
      const t = f / FPS, s = film.shot.find((q) => t >= q.mulai && t < q.sampai) || film.shot[film.shot.length - 1];
      for (const m of aktor.values()) m.visible = false;
      const l = lokasi.get(s.tempat || 'taman');
      for (const q of lokasi.values()) q.grup.visible = q === l;
      adegan.background = l.latar || null; adegan.fog = l.kabut || null; surya.color.set(l.sinar.surya); surya.intensity = l.sinar.kuat; hemi.intensity = l.sinar.sekitar;
      for (const fn of l.gerak) fn(t);
      const i = film.shot.indexOf(s), otomatis = s.tata ? komposisi(s, i, t) : null;
      s.isi?.(panggung, t, t - s.mulai);
      const k = s.kamera ? kameraPada(s.kamera, t) : otomatis;
      kamera.fov = k.fov; kamera.position.set(...k.pos); kamera.lookAt(...k.lihat); kamera.updateProjectionMatrix();
      gl.render(adegan, kamera);
      g.drawImage(gl.domElement, 0, 0, L, T);
      const v = g.createRadialGradient(L / 2, T / 2, T * 0.3, L / 2, T / 2, T * 0.68); v.addColorStop(0, 'rgba(20,0,50,0)'); v.addColorStop(1, 'rgba(20,0,50,.3)'); g.fillStyle = v; g.fillRect(0, 0, L, T);
      // transisi bergantian: sapuan warna / kilat
      const lt = t - s.mulai;
      if (s.mulai > 0 && lt < 0.22) {
        const u = 1 - lt / 0.22;
        if (i % 2) { g.fillStyle = `rgba(255,250,235,${0.75 * u})`; g.fillRect(0, 0, L, T); }
        else { g.fillStyle = '#ffd92e'; g.save(); g.translate(L / 2, T / 2); g.rotate(-0.2); g.fillRect(-L + (1 - u) * 2 * L, -T, L * u, T * 2); g.restore(); }
      }
      if (s.stiker) stiker(s.stiker, lt);
      const sub = (film.subtitle || []).find(([a, b]) => t >= a && t <= b);
      // shot jalan: subtitle diturunkan supaya kaki yang melangkah tidak tertutup teks
      if (sub) subtitle(s.tokoh?.gerak || s.teman?.gerak ? [sub[0], sub[1], sub[2], (sub[3] ?? 1470) + 140] : sub, t);
    },
  };
}
