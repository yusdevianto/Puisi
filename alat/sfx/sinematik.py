"""Efek sinematik buatan sendiri (sintesis, tanpa rekaman siapa pun), jadi bebas hak cipta sepenuhnya.
Pakai: python alat/sfx/sinematik.py      menulis ulang sfx/sinematik/*.mp3 dan memperbarui sfx/daftar.json"""
import numpy as np,sys,os
from scipy.signal import butter,sosfilt,sosfiltfilt,fftconvolve
sys.path.insert(1,os.path.dirname(os.path.abspath(__file__)))
from pustaka import S,simpan
R=None
t_=lambda d:np.arange(int(S*d))/S
nz=lambda d:R.normal(size=(2,int(S*d)))
bp=lambda x,a,b,o=2:sosfilt(butter(o,[a,b],'band',fs=S,output='sos'),x)
lp=lambda x,b,o=2:sosfilt(butter(o,b,'low',fs=S,output='sos'),x)
hp=lambda x,a,o=2:sosfilt(butter(o,a,'high',fs=S,output='sos'),x)
st=lambda x:np.vstack([x,x]) if x.ndim==1 else x
def gema(x,d=2.5,w=.4,a=200,b=5000):
    x=st(x);T=t_(d);ir=bp(nz(d)*np.exp(-T*6.9/d),a,b);ir[:,:int(.018*S)]=0;ir/=np.sqrt((ir**2).sum(1,keepdims=True))
    x=np.pad(x,((0,0),(0,len(T))));return x+w*np.array([fftconvolve(c,i)[:x.shape[1]] for c,i in zip(x,ir)])
def sapu(x,f,q=.9):   # saringan pita yang frekuensinya bergerak (campuran pita tetap)
    F=np.geomspace(120,9000,22);y=0;lf=np.log(f)
    for c in F:y=y+bp(x,c/1.13,min(c*1.13,23000),1)*np.exp(-((np.log(c)-lf)/(q*.5))**2)
    return y
def desir(d,p,a,b,k=2.2):   # d lama, p letak puncak (0-1), a frekuensi awal/akhir, b frekuensi puncak
    t=t_(d)/d;e=np.where(t<p,(t/p)**k,((1-t)/(1-p))**(k*.8));f=a*(b/a)**e;y=sapu(nz(d),f)*e
    g=np.vstack([np.cos(t*np.pi/2*.7+.24),np.sin(t*np.pi/2*.7+.24)]);return y*g*1.3   # bergerak dari kiri ke kanan
def nada(f,d,tau,h=((1,1),)):
    t=t_(d);return sum(a*np.sin(2*np.pi*f*r*t+R.uniform(0,6))*np.exp(-t/(tau/r**.6)) for r,a in h)*np.minimum(1,t/.004)
def taruh(L,d):
    o=np.zeros((2,int(S*d)))
    for t,x,pan in L:
        x=st(x);i=int(t*S);n=min(x.shape[1],o.shape[1]-i);a=(pan+1)*np.pi/4;o[:,i:i+n]+=x[:,:n]*np.array([[np.cos(a)],[np.sin(a)]])*1.3
    return o
def dentum(f0,f1,d,tau,klik=.25):
    t=t_(d);ph=2*np.pi*np.cumsum(f1+(f0-f1)*np.exp(-t/.07))/S;x=np.sin(ph)*np.exp(-t/tau);x=np.tanh(x*1.8)*.8
    k=lp(nz(d),700)*np.exp(-t/.05)*klik*4;return st(x)+k
def jantung(bpm,n):
    d=60/bpm;L=[]
    for i in range(n):
        t=t_(.45)
        for o,f,g in((0,52,1),(.3 if bpm<90 else .22,62,.62)):L.append((i*d+o+.02,g*np.sin(2*np.pi*np.cumsum(f+38*np.exp(-t/.025))/S)*np.exp(-t/.085)*np.minimum(1,t/.006),0))
    x=taruh(L,n*d+.3);return x+.35*lp(np.tanh(x*3),260)
def ulang(x,n=3.):   # sambungan mulus untuk suara latar
    k=int(n*S);w=np.linspace(0,1,k);a=x[:,:k]*np.sqrt(w)+x[:,-k:]*np.sqrt(1-w);return np.hstack([a,x[:,k:-k]])
lambat=lambda d,s:np.interp(t_(d),np.linspace(0,d,int(d*s)+2),R.normal(size=int(d*s)+2))
def lonceng(f,d=4,tau=1.3):return nada(f,d,tau,((1,1),(2.756,.45),(5.404,.22),(8.93,.08)))
def mimpi():
    L=[(i*.11+R.uniform(0,.03),lonceng(f,3,.9)*.5*(1-i*.05),R.uniform(-.7,.7)) for i,f in enumerate([1046.5,1174.7,1568,1760,2093,2349,3136,3520])];return gema(taruh(L,4.2),3,.7,500,9000)
def paduan(fs,d,naik,turun,b=2200):
    t=t_(d);y=0
    for f in fs:
        for c in(-6,-2,3,7):
            q=f*2**(c/1200);y=y+np.vstack([sum(np.sin(2*np.pi*q*h*t*(1+s*.0004)+R.uniform(0,6))/h**1.5 for h in range(1,7)) for s in(-1,1)])
    return lp(y,b)*np.minimum(1,t/naik)*np.minimum(1,(d-t)/turun)
E=dict(   # nama: (keterangan, kelompok, kekerasan LUFS, fungsi)
 desir=('desir lembut, transisi halus','transisi',-23,lambda:desir(1.3,.5,350,2600)),
 desir_cepat=('desir cepat, sapuan kamera','transisi',-20,lambda:desir(.65,.55,500,5200,2.6)),
 desir_panjang=('desir panjang, melewati waktu','transisi',-22,lambda:gema(desir(2.8,.62,220,2800,2),2,.35)),
 masuk=('udara tersedot masuk, kamera menembus','transisi',-20,lambda:desir(1.6,.9,180,3800,2.6)),
 dentum=('dentum rendah, kalimat paling berat','tekanan',-16,lambda:gema(dentum(120,38,2.6,.75),3,.35,60,1500)),
 dentum_lembut=('dentum halus seperti dada tertekan','tekanan',-20,lambda:gema(dentum(85,42,2,.5,.08),2.4,.3,60,900)),
 naik=('ketegangan naik 3 detik, berhenti tepat sebelum puncak','tekanan',-20,lambda:naikan(3.)),
 naik_panjang=('ketegangan naik 6 detik','tekanan',-20,lambda:naikan(6.)),
 gema_balik=('gema terbalik, ingatan kembali','kenangan',-21,lambda:gema(lonceng(523.3,3)+lonceng(784,3)*.6,2.5,1.2)[:,::-1][:,int(1.6*S):]),
 runtuh=('nada jatuh, harapan runtuh','tekanan',-19,lambda:runtuh()),
 kilau=('kilau halus, harapan atau keajaiban','cahaya',-23,lambda:kilau()),
 mimpi=('denting naik, masuk ke mimpi atau kenangan','kenangan',-22,mimpi),
 lonceng_halus=('satu denting lembut, kata yang penting','cahaya',-22,lambda:gema(lonceng(880,4,1.6),3,.6,300,8000)),
 cahaya=('paduan nada hangat mengembang, doa dan lega','cahaya',-23,lambda:gema(paduan([220,277.2,329.6,440],4.5,1.6,2.2),3,.6)),
 jantung=('detak jantung tenang, 4 detak','tubuh',-19,lambda:jantung(62,4)),
 jantung_cepat=('detak jantung cemas, 7 detak','tubuh',-19,lambda:jantung(108,7)),
 denging=('telinga berdenging setelah kabar buruk','tubuh',-28,lambda:denging()),
 udara=('udara ruangan sunyi','latar',-30,lambda:ulang(lp(hp(nz(27),90),420,1)*(1+.12*lambat(27,.4)))),
 gemuruh=('gemuruh rendah yang gelisah','latar',-24,lambda:ulang(lp(nz(27),85,3)*(1+.35*lambat(27,.5))+.02*lp(nz(27),500))),
 bawah_air=('teredam seperti di dalam air','latar',-26,lambda:bawah_air()),
 bintang=('udara malam berkelip, sunyi dan luas','latar',-28,lambda:bintang()),
)
def naikan(d):
    t=t_(d)/d;e=t**2.4;x=sapu(nz(d),250*(5200/250)**t)*e;y=paduan([110,164.8,220],d,d,.05,1400);y=y/np.abs(y).max()*e*.5
    z=(x/np.abs(x).max()*.6+y)*(1-.35*np.sin(2*np.pi*np.cumsum(2+9*t)/S)*t);n=int(.05*S);z[:,-n:]*=np.linspace(1,0,n);return z
def runtuh():
    t=t_(3);f=330*2**(-t*1.1);x=sum(np.sin(2*np.pi*np.cumsum(f*r)/S)/r for r in(1,1.5,2.01))*np.exp(-t/1.1)*np.minimum(1,t/.05);return gema(lp(st(x),1300)+.5*dentum(90,36,3,.9,.05),3,.6,80,2500)
def kilau():
    return gema(taruh([(R.uniform(0,1.5)**1.1,nada(f,1.6,.35)*R.uniform(.2,.6),R.uniform(-.9,.9)) for f in R.choice([2093,2637,3136,3951,4186,5274,6272],26)],3),2.6,.8,1500,12000)
def denging():
    t=t_(5);return st((np.sin(2*np.pi*4300*t)+.4*np.sin(2*np.pi*4322*t))*np.minimum(1,t/.05)*np.exp(-t/1.7))+.6*lp(nz(5),200)*np.exp(-t/1.2)
def bawah_air():
    L=[]
    for _ in range(70):
        d=R.uniform(.05,.13);t=t_(d);f=R.uniform(260,900);L.append((R.uniform(0,26.5),np.sin(2*np.pi*np.cumsum(f*(1+1.4*t/d))/S)*np.sin(np.pi*t/d)**2*R.uniform(.1,.5),R.uniform(-.8,.8)))
    x=lp(nz(27),240,2)*(1+.4*lambat(27,.6));return ulang(x/x.std()*.12+lp(taruh(L,27),1200)*.25)
def bintang():
    x=paduan([523.3,784,1046.5],27,.1,.1,1800);x=x/x.std()*.08*(1+.3*lambat(27,.3));L=[(R.uniform(0,25),nada(f,1.8,.5)*R.uniform(.02,.09),R.uniform(-.9,.9)) for f in R.choice([2093,2349,3136,3520,4186],16)]
    return ulang(x+taruh(L,27)+.05*lp(nz(27),600))
if __name__=='__main__':
    for i,(n,(ket,kel,keras,f)) in enumerate(E.items()):
        R=np.random.default_rng(100+i);nm=n.replace('_','-')
        simpan('sinematik',nm,f(),keras,dict(ket=ket,kelompok=kel,jenis='latar' if kel=='latar' else 'sekali',asal='Dibuat sendiri (alat/sfx/sinematik.py)',lisensi='Milik proyek'))
        print('jadi',nm)
