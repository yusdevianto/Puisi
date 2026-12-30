"""Musik otomatis dari arahan.json: naik turun mengikuti emosi tiap gambar, puncaknya di PUNCAK. Menulis musik.wav (-18 LUFS).
Pakai: npm run sutradara -- 12 suara. Bila folder puisi punya musik.py sendiri, musik.py itu yang dijalankan."""
import sys,os,json,subprocess
_d=os.path.dirname(os.path.abspath(__file__));sys.path[:0]=[_d,os.path.dirname(_d)]
import jalur,numpy as np
from scipy.io import wavfile
from scipy.signal import fftconvolve
SR=48000
def kurva(A):
    """Emosi 0-1 per detik, dihaluskan supaya musik mengalun, bukan melonjak."""
    n=int(A['END'])+2;y=np.zeros(n)
    for g in A['gambar']:y[int(g['t0']):int(g['t1'])+1]=max(.2,g['kuat'])+(.08 if g['puncak'] else 0)
    k=np.hanning(15);p=np.pad(y,7,mode='edge');s=np.convolve(p,k/k.sum(),'valid');s=np.maximum(s,.9*np.convolve(p,np.ones(5)/5,'same')[7:-7])
    return np.clip(.24+.76*(s-s.min())/max(.15,s.max()-s.min()),0,1)
def bagian(A,y):
    """Gabungkan gambar menjadi bagian 8 sampai 22 detik, potong di perubahan emosi terbesar."""
    T=[g['t0'] for g in A['gambar']];akhir=A['END']-4.6;B=[.4];f=lambda t:float(np.interp(t,np.arange(len(y)),y))
    while akhir-B[-1]>22:
        c=[t for t in T if 8<=t-B[-1]<=22 and akhir-t>=8] or [B[-1]+15];B.append(max(c,key=lambda t:abs(f(t+2)-f(t-2))+.01*(t-B[-1])))
    B.append(akhir);return [(a,b,round(f(a+1),2),round(f(b-1),2)) for a,b in zip(B,B[1:])]
def susunan(kode,A,y):
    import koleksi as K
    K.D.N.clear();SEC=bagian(A,y);K.susun(kode,SEC)
    if kode[:2]=='05':     # Badai: timpani menggulung lalu memukul di tiap puncak
        for g in A['gambar']:
            if g['puncak'] and g['t0']>3:
                for i in range(16):K.nt('tm',43,g['t0']-1.9+i*.12,.5,34+i*4,.28)
                K.nt('tm',36,g['t0'],3,104,.7)
    b=K.hasil(A['END']);print('musik disusun:',len(SEC),'bagian');return b.T
def lagu(f,A,y):
    """Lagu rekaman: dipotong atau disambung di titik yang nadanya sama sampai pas dengan panjang puisi."""
    x=np.frombuffer(subprocess.run([jalur.FF,'-v','error','-i',os.path.join(jalur.AKAR,'musik','piano-sedih',f),'-ac','2','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout,np.float32).reshape(-1,2).astype(float)
    e=np.where(np.abs(x.mean(1))>.003)[0];x=x[max(0,e[0]-4800):e[-1]];END=A['END'];butuh=END-.8;L=len(x)/SR;q=6;m=x.mean(1)[:len(x)//q*q].reshape(-1,q).mean(1);r=SR/q;w=int(1.2*r)
    cs=np.r_[0,np.cumsum(m**2)];en=cs[w:]-cs[:-w]
    # sambungan (A -> B, B<A): lagu diulang dari B, jadi ekor lagu tetap terdengar utuh di akhir video
    J=[]
    for a in np.arange(30,L-8,.4):
        i=int(a*r);ref=m[i:i+w];cc=fftconvolve(m,ref[::-1],'valid')/np.sqrt(en*(ref**2).sum()+1e-9);cc[max(0,i-int(20*r)):min(len(cc),i+int(20*r))]=-1
        for _ in range(3):
            j=int(cc.argmax());J.append((cc[j],a,j/r));cc[max(0,j-int(2*r)):j+int(2*r)]=-1
    def cari(kiri,n):   # kiri: detik yang masih harus ditambah (minus = harus dibuang)
        return max(J,key=lambda s:s[0]-abs((s[1]-s[2])-kiri/n)/(butuh*.05)*.12-(1 if (s[1]-s[2])*kiri<=0 else 0))
    P=[(0,L)];tot=L;log=[]
    for _ in range(12):
        kurang=butuh-tot
        if abs(kurang)<=butuh*.05:break
        lompat=max(1,int(np.ceil(kurang/(L*.75)))) if kurang>0 else 1;s=cari(kurang,lompat)
        if s[0]<.35:break
        a,b=s[1],s[2];k=next((i for i,(u,v) in enumerate(P) if u+2<a<v-2),None)
        if k is None:J.remove(s);continue
        if a>b:P[k:k+1]=[(P[k][0],a),(b,P[k][1])]
        elif b<P[k][1]-4:P[k:k+1]=[(P[k][0],a),(b,P[k][1])]
        else:J.remove(s);continue
        J.remove(s);log.append((round(float(a),1),round(float(b),1),round(float(s[0]),2)));tot+=a-b
    n=int(.35*SR);t=np.linspace(0,1,n)[:,None];o=x[:int(P[0][1]*SR)]
    for (u,a),(b,v) in zip(P,P[1:]):
        # geser halus supaya gelombangnya bertemu
        i,j=int(a*SR),int(b*SR);h=int(.03*SR);ref=x[i:i+SR//2,0][::4];z=x[max(0,j-h):j+h+SR//2,0][::4];cc=np.correlate(z,ref,'valid');j=max(0,j-h)+4*int(cc.argmax())
        o=np.r_[o,x[i:i+n]*np.cos(t*np.pi/2)+x[j:j+n]*np.sin(t*np.pi/2),x[j+n:int(v*SR)]]
    k=len(o)/SR/butuh;print(f'lagu {L:.0f} detik, puisi {END:.0f} detik, sambungan (dari, ke, kemiripan): {log or "tidak ada"}, tempo x{k:.3f}');return o,k
def main(d):
    A=json.load(open(os.path.join(d,'arahan.json'),encoding='utf-8'))
    if os.path.exists(os.path.join(d,'musik.py')):return subprocess.run([sys.executable,os.path.join(d,'musik.py')],check=True)
    from sutradara import MUSIK
    jenis,sumber=MUSIK[A['musik']];y=kurva(A);END=A['END'];tmp=os.path.join(d,'mus0.wav');saring=''
    if jenis=='susun':o=susunan(sumber,A,y)
    else:
        o,k=lagu(sumber,A,y);k=min(1.12,max(.9,k));saring=f'atempo={k:.5f},acompressor=threshold=-30dB:ratio=1.8:attack=60:release=900:knee=6,'
    wavfile.write(tmp,SR,o.astype(np.float32));t=f'apad=whole_dur={END}'
    subprocess.run([jalur.FF,'-v','error','-y','-i',tmp,'-af',saring+f'loudnorm=I=-18:TP=-2:LRA=11,aresample=48000,{t}','-t',str(END),'-c:a','pcm_s16le',os.path.join(d,'musik.wav')],check=True);os.remove(tmp)
    if jenis=='lagu':   # rekaman tidak bisa disusun ulang, jadi volumenya yang mengikuti emosi (paling jauh 3 dB)
        s,z=wavfile.read(os.path.join(d,'musik.wav'));g=10**(np.interp(np.arange(len(z))/s,np.arange(len(y)),(y-.62)*6)/20);z=z/32768*g[:,None];wavfile.write(os.path.join(d,'musik.wav'),s,(np.clip(z,-.98,.98)*32767).astype(np.int16))
    print('musik.wav:',A['musik'],f'{END:.0f} detik')
if __name__=='__main__':main(sys.argv[1])
