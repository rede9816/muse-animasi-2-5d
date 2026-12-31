#!/usr/bin/env python3
"""python3 alat/waktu.py film/<nama> : baca jeda di voice.mp3, cetak daftar subtitle awal dari naskah.txt (satu kalimat per baris)."""
import json, os, re, subprocess, sys
d = sys.argv[1]; suara = os.path.join(d, 'voice.mp3')
lama = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', suara], capture_output=True, text=True, check=True).stdout)
log = subprocess.run(['ffmpeg', '-i', suara, '-af', 'silencedetect=noise=-35dB:d=0.18', '-f', 'null', '-'], capture_output=True, text=True).stderr
diam = list(zip([float(x) for x in re.findall(r'silence_start: ([\d.]+)', log)], [float(x) for x in re.findall(r'silence_end: ([\d.]+)', log)]))
ucap, p = [], 0.0
for a, b in diam:
    if a - p > 0.15: ucap.append([p, a])
    p = b
if lama - p > 0.15: ucap.append([p, lama])
baris = [b.strip() for b in open(os.path.join(d, 'naskah.txt'), encoding='utf8') if b.strip()]
# bagi waktu bicara menurut panjang tiap baris
total = sum(b - a for a, b in ucap); huruf = sum(map(len, baris))
def jam(x):
    for a, b in ucap:
        if x <= b - a: return a + x
        x -= b - a
    return lama
lalu = 0
for b in baris:
    j = lalu + total * len(b) / huruf
    print(f'    [{jam(lalu + 0.001):.2f}, {jam(j):.2f}, {json.dumps(b.upper(), ensure_ascii=False)}],')
    lalu = j
print(f'// durasi: {lama:.2f}  (perkiraan; samakan batas shot dengan waktu di atas)')
