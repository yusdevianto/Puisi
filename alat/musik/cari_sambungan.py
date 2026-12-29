"""Cari titik sambung supaya lagu bisa diulang tanpa terdengar putus.
Pakai: python alat/musik/cari_sambungan.py musik/piano-sedih/03-Nocturne-Malam-Kelabu.mp3
Hasil: (kemiripan, A, B, panjang ulangan): di detik A, lompat kembali ke detik B. Contoh pemakaian: puisi/07-*/musik.py"""
import sys,subprocess,numpy as np
import jalur
SR=8000
x=np.frombuffer(subprocess.run([jalur.FF,'-v','error','-i',sys.argv[1],'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,np.float32).astype(float)
from scipy.signal import fftconvolve
w=int(1.2*SR);cs=np.r_[0,np.cumsum(x**2)];en=cs[w:]-cs[:-w];R=[]
print(len(x)/SR)
for A in np.arange(45,len(x)/SR-5,.2):
    a=int(A*SR);ref=x[a:a+w];
    if len(ref)<w:break
    cc=fftconvolve(x,ref[::-1],'valid')/np.sqrt(en*(ref**2).sum()+1e-9);cc[max(0,a-40*SR):]=-1;j=int(cc.argmax());R.append((round(cc[j],3),round(A,1),round(j/SR,2),round(A-j/SR,2)))
R.sort(reverse=True);print(R[:45])
