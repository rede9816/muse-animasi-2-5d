#!/usr/bin/env python3
"""python3 alat/audio.py film/<nama>  -> hasil/<nama>.wav
Narasi (voice.mp3, tidak diubah) + musik dan efek buatan sendiri, masing-masing 6 dB di bawah narasi.
audio.json (opsional): {"durasi": 12, "bpm": 118, "efek": [[1.2, "pop"], [3.0, "wus"], [5.0, "ting"], [7.0, "dug"]]}"""
import json, os, subprocess, sys, wave
import numpy as np

R = 44100
akar = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
film = os.path.join(akar, sys.argv[1]); nama = os.path.basename(film.rstrip('/'))
cfg = json.load(open(os.path.join(film, 'audio.json')))
n = int(cfg['durasi'] * R)

def nada(f, lama, naik=0.005, luruh=6):
    t = np.arange(int(lama * R)) / R
    return (np.sin(2*np.pi*f*t) + 0.3*np.sin(4*np.pi*f*t)) * np.minimum(1, t/naik) * np.exp(-luruh*t)

def taruh(trek, x, t, g=1.0):
    i = int(t * R)
    if i < len(trek): m = min(len(x), len(trek) - i); trek[i:i+m] += x[:m] * g

rng = np.random.default_rng(1)
def efek(jenis):
    t = np.arange(int(0.4 * R)) / R
    if jenis == 'pop': return np.sin(2*np.pi*(300*t + 900*t*t)) * np.exp(-18*t)
    if jenis == 'ting': return nada(1568, 0.6, luruh=7) + 0.5*nada(2349, 0.6, luruh=9)
    if jenis == 'dug': return np.sin(2*np.pi*(110*t - 80*t*t)) * np.exp(-10*t)
    if jenis == 'wus': d = np.convolve(rng.standard_normal(len(t)), np.ones(24)/24, 'same'); return d * np.sin(np.pi*t/0.4)**2 * 2
    sys.exit(f'Efek tidak dikenal: {jenis} (pop, ting, dug, wus)')

musik, sfx = np.zeros(n), np.zeros(n)
ketuk = 60 / cfg.get('bpm', 116)
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
bas, melodi = [45, 45, 41, 43], [69, 72, 76, 72, 74, 76, 72, 67]
for i in range(int(cfg['durasi'] / (ketuk/2)) + 1):
    t = i * ketuk / 2
    if i % 2 == 0: taruh(musik, nada(hz(bas[(i // 8) % 4]), ketuk, luruh=5), t, 0.9)
    taruh(musik, nada(hz(melodi[i % 8]), ketuk/2, luruh=11), t, 0.35)
for t, jenis in cfg.get('efek', []): taruh(sfx, efek(jenis), t)

vo = np.zeros(n)
sumber = os.path.join(film, 'voice.mp3')
if os.path.exists(sumber):
    mentah = subprocess.run(['ffmpeg', '-v', 'error', '-i', sumber, '-f', 'f32le', '-ac', '1', '-ar', str(R), '-'], capture_output=True, check=True).stdout
    x = np.frombuffer(mentah, np.float32); vo[:min(n, len(x))] = x[:n]

def rms(x):
    aktif = x[np.abs(x) > 0.02 * (np.abs(x).max() or 1)]
    return np.sqrt(np.mean(aktif**2)) if len(aktif) else 0.0
acuan = rms(vo) or 0.12
for trek in (musik, sfx):
    if rms(trek): trek *= acuan * 10**(-6/20) / rms(trek)
campur = vo + musik + sfx
puncak = np.abs(campur).max()
if puncak > 0.97: campur *= 0.97 / puncak          # semua diturunkan bersama, perbandingan tetap
os.makedirs(os.path.join(akar, 'hasil'), exist_ok=True)
with wave.open(os.path.join(akar, 'hasil', nama + '.wav'), 'wb') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(R); w.writeframes((campur * 32767).astype(np.int16).tobytes())
print(f'hasil/{nama}.wav  ({cfg["durasi"]} dtk, narasi: {"ada" if os.path.exists(sumber) else "belum ada"})')
