#!/usr/bin/env python3
"""python3 alat/audio.py film/<nama>  -> hasil/<nama>.wav
Narasi (voice.mp3, tidak diubah) + musik dan efek buatan sendiri, masing-masing 6 dB di bawah narasi.
audio.json (opsional): {"durasi": 12, "bpm": 118, "efek": [[1.2, "pop"], [3.0, "wus"], [5.0, "ting"], [7.0, "dug"]]}
Murni Python standar (tanpa numpy) supaya workflow tidak perlu apt-get install python3-numpy."""
import json, math, os, random, subprocess, sys, wave
from array import array

R = 44100
akar = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
film = os.path.join(akar, sys.argv[1]); nama = os.path.basename(film.rstrip('/'))
cfg = json.load(open(os.path.join(film, 'audio.json')))
n = int(cfg['durasi'] * R)

def nada(f, lama, naik=0.005, luruh=6):
    keluar = array('d', bytes(8 * int(lama * R)))
    for i in range(len(keluar)):
        t = i / R
        keluar[i] = (math.sin(2*math.pi*f*t) + 0.3*math.sin(4*math.pi*f*t)) * min(1, t/naik) * math.exp(-luruh*t)
    return keluar

def taruh(trek, x, t, g=1.0):
    i = int(t * R)
    if i < len(trek):
        for j in range(min(len(x), len(trek) - i)):
            trek[i+j] += x[j] * g

rng = random.Random(1)
def efek(jenis):
    lama = int(0.4 * R)
    if jenis == 'pop':
        return array('d', (math.sin(2*math.pi*(300*(i/R) + 900*(i/R)**2)) * math.exp(-18*(i/R)) for i in range(lama)))
    if jenis == 'ting':
        a, b = nada(1568, 0.6, luruh=7), nada(2349, 0.6, luruh=9)
        return array('d', (a[i] + 0.5*b[i] for i in range(len(a))))
    if jenis == 'dug':
        return array('d', (math.sin(2*math.pi*(110*(i/R) - 80*(i/R)**2)) * math.exp(-10*(i/R)) for i in range(lama)))
    if jenis == 'wus':
        derau = [rng.gauss(0, 1) for _ in range(lama)]
        keluar = array('d', bytes(8 * lama))
        jumlah = 0.0  # rata-rata geser 24 sampel, sama seperti convolve ones(24)/24 'same'
        for i in range(lama):
            jumlah += derau[i]
            if i >= 24: jumlah -= derau[i-24]
            # 'same' memusatkan jendela: geser hasil 12 sampel ke belakang
            if i >= 12:
                t = (i - 12) / R
                keluar[i-12] = jumlah/24 * math.sin(math.pi*t/0.4)**2 * 2
        return keluar
    sys.exit(f'Efek tidak dikenal: {jenis} (pop, ting, dug, wus)')

musik, sfx = array('d', bytes(8*n)), array('d', bytes(8*n))
ketuk = 60 / cfg.get('bpm', 116)
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
bas, melodi = [45, 45, 41, 43], [69, 72, 76, 72, 74, 76, 72, 67]
for i in range(int(cfg['durasi'] / (ketuk/2)) + 1):
    t = i * ketuk / 2
    if i % 2 == 0: taruh(musik, nada(hz(bas[(i // 8) % 4]), ketuk, luruh=5), t, 0.9)
    taruh(musik, nada(hz(melodi[i % 8]), ketuk/2, luruh=11), t, 0.35)
for t, jenis in cfg.get('efek', []): taruh(sfx, efek(jenis), t)

vo = array('d', bytes(8*n))
sumber = os.path.join(film, 'voice.mp3')
if os.path.exists(sumber):
    mentah = subprocess.run(['ffmpeg', '-v', 'error', '-i', sumber, '-f', 'f32le', '-ac', '1', '-ar', str(R), '-'], capture_output=True, check=True).stdout
    x = array('f'); x.frombytes(mentah[:len(mentah) - len(mentah) % 4])
    for i in range(min(n, len(x))): vo[i] = x[i]

def rms(x):
    puncak = max((abs(v) for v in x), default=0) or 1
    aktif = [v for v in x if abs(v) > 0.02 * puncak]
    return math.sqrt(sum(v*v for v in aktif) / len(aktif)) if aktif else 0.0
acuan = rms(vo) or 0.12
for trek in (musik, sfx):
    r = rms(trek)
    if r:
        g = acuan * 10**(-6/20) / r
        for i in range(len(trek)): trek[i] *= g
campur = array('d', (vo[i] + musik[i] + sfx[i] for i in range(n)))
puncak = max((abs(v) for v in campur), default=0)
if puncak > 0.97:  # semua diturunkan bersama, perbandingan tetap
    g = 0.97 / puncak
    for i in range(n): campur[i] *= g
os.makedirs(os.path.join(akar, 'hasil'), exist_ok=True)
with wave.open(os.path.join(akar, 'hasil', nama + '.wav'), 'wb') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(R)
    w.writeframes(array('h', (int(v * 32767) for v in campur)).tobytes())
print(f'hasil/{nama}.wav  ({cfg["durasi"]} dtk, narasi: {"ada" if os.path.exists(sumber) else "belum ada"})')
