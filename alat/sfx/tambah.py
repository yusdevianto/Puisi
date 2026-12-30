"""Menambah satu rekaman ke perpustakaan SFX: dipotong, dibersihkan, disamakan kerasnya, dicatat asal dan lisensinya.
Pakai: python alat/sfx/tambah.py <nama> <file> <latar|sekali> <kelompok> "keterangan" "asal (alamat halaman)" "lisensi" [awal akhir]
Hanya CC0, domain publik, atau rekaman sendiri. Sesudahnya jalankan: python alat/sfx/panduan_sfx.py"""
import sys,os
sys.path.insert(1,os.path.dirname(os.path.abspath(__file__)))
from pustaka import *
from scipy.signal import butter,sosfiltfilt
def bersih(x,jenis,awal=0,akhir=None):
    x=x[:,int(awal*S):int(akhir*S) if akhir else None];x=sosfiltfilt(butter(2,45,'high',fs=S,output='sos'),x)
    if jenis=='latar':   # sambungan mulus: ujung akhir dilebur ke awal
        x=x[:,:int(30*S)];n=x.shape[1];k=int(min(2.5*S,n*.25));w=np.linspace(0,1,k);return np.hstack([x[:,:k]*np.sqrt(w)+x[:,-k:]*np.sqrt(1-w),x[:,k:-k]])
    h=int(.005*S);e=np.sqrt(np.convolve((x**2).mean(0),np.ones(h)/h,'same'));a=np.where(e>e.max()*.02)[0];i,j=max(0,a[0]-int(.02*S)),min(x.shape[1],a[-1]+int(.12*S));x=x[:,i:j]
    n=x.shape[1];f=min(int(.012*S),n//8);g=min(int(.25*S),n//4);x=x.copy();x[:,:f]*=np.linspace(0,1,f);x[:,-g:]*=np.linspace(1,0,g)**1.5;return x
KERAS={'latar':-27,'sekali':-22}
if __name__=='__main__':
    if len(sys.argv)<8:sys.exit(__doc__)
    nm,f,jenis,kel,ket,asal,lis=sys.argv[1:8];a,b=(list(map(float,sys.argv[8:10]))+[0,None])[:2] if len(sys.argv)>9 else (0,None)
    if jenis not in KERAS:sys.exit('jenis harus latar atau sekali')
    if nm in daftar():sys.exit(f'{nm} sudah ada')
    simpan('rekaman',nm,bersih(muat(f),jenis,a,b),KERAS[jenis],dict(ket=ket,kelompok=kel,jenis=jenis,asal=asal,lisensi=lis));print('masuk:',nm)
