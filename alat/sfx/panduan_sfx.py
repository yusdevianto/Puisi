"""Menulis ulang tabel di panduan/sfx.md dari sfx/daftar.json, dan sfx/sumber-dan-lisensi.md."""
import sys,os
sys.path.insert(1,os.path.dirname(os.path.abspath(__file__)))
from pustaka import *
URUT=['alam','hewan','tempat','rumah','benda','tubuh','manusia','langkah','perjalanan','transisi','tekanan','kenangan','cahaya','latar']
D=daftar();P=os.path.join(jalur.AKAR,'panduan','sfx.md');s=open(P,encoding='utf-8').read();A,Z='<!-- daftar -->','<!-- /daftar -->'
def tabel(j):
    T=[f'| Kelompok | {"Nama" } |','|---|---|']
    for k in sorted({v['kelompok'] for v in D.values() if v['jenis']==j},key=lambda k:URUT.index(k) if k in URUT else 99):
        T.append(f"| {k.capitalize() if k!='latar' else 'Buatan'} | "+', '.join(f"`{n}` {v['ket']}" for n,v in sorted(D.items()) if v['jenis']==j and v['kelompok']==k)+' |')
    return '\n'.join(T)
n=lambda j:sum(v['jenis']==j for v in D.values())
isi=f"{A}\n**{len(D)} suara: {n('latar')} suara latar dan {n('sekali')} efek sekali bunyi.**\n\n### Suara latar\n\n{tabel('latar')}\n\n### Efek sekali bunyi\n\n{tabel('sekali')}\n{Z}"
open(P,'w',encoding='utf-8',newline='\n').write(s[:s.index(A)]+isi+s[s.index(Z)+len(Z):])
R=sorted((n,v) for n,v in D.items() if 'Freesound' in v['asal'] or 'http' in v['asal'])
open(os.path.join(DIR,'sumber-dan-lisensi.md'),'w',encoding='utf-8',newline='\n').write(f"# Sumber dan lisensi SFX\n\nSemua boleh dipakai di video yang dimonetisasi tanpa wajib mencantumkan kredit.\n\n- **{len(D)-len(R)} efek buatan sendiri** (`sinematik/`): disintesis oleh `alat/sfx/sinematik.py`.\n- **{len(R)} rekaman CC0** (`rekaman/`): dari Freesound, diambil lewat kumpulan data FSD50K yang mencatat lisensi tiap klip. Hanya klip berlisensi CC0 1.0 yang diambil, lalu dipotong dan disamakan kerasnya.\n\n| Nama | Judul asli | Pembuat | Halaman | Lisensi |\n|---|---|---|---|---|\n"+'\n'.join(f"| {n} | {v.get('judul','').replace('|','/')} | {v.get('pembuat','')} | {v['asal']} | {v['lisensi']} |" for n,v in R)+'\n')
print(len(D),'suara')
