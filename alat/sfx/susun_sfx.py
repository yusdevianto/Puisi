"""Menyusun semua SFX satu puisi menjadi sfx.wav (sepanjang video) dari arahan.json.
Pakai: npm run sutradara -- 12 suara --sfx      (atau python alat/sfx/susun_sfx.py <folder puisi>)"""
import sys,os,json,hashlib
sys.path.insert(1,os.path.dirname(os.path.abspath(__file__)))
from pustaka import *
from scipy.io import wavfile
BERGEMA={'guntur','guntur-jauh','lonceng','lonceng-angin','jam-dentang','kapal','kembang-api'}   # boleh terdengar sampai gambar berikutnya
NAIK_TURUN=1.4   # detik suara latar muncul dan hilang
def acak(s):return int(hashlib.md5(s.encode()).hexdigest()[:8],16)/2**32
def susun(A):
    D=daftar();END=A['END'];n=int(END*S)+1;o=np.zeros((2,n));C={}
    ambil=lambda nm:C.setdefault(nm,muat(os.path.join(DIR,D[nm]['file'])))
    # 1. suara latar: gambar yang berurutan dengan latar sama menjadi satu bentangan tanpa putus
    B={};G=A['gambar']
    for g in G:
        for q in g['sfx']:
            if not q['latar']:continue
            L=B.setdefault(q['nama'],[])
            if L and g['t0']-L[-1][1]<.05:L[-1][1]=g['t1'];L[-1][2]+=[(g['t0'],q['vol']*(.8+.4*g['kuat']))]
            else:L.append([g['t0'],g['t1'],[(g['t0'],q['vol']*(.8+.4*g['kuat']))]])
    for nm,L in B.items():
        x=ambil(nm);m=x.shape[1]
        for a,z,v in L:
            a_=max(0,a-NAIK_TURUN*.6);z_=min(END,z+NAIK_TURUN*.6);i=int(a_*S);k=min(n-i,int((z_-a_)*S));j=(np.arange(k)+int(acak(nm+str(a))*m))%m;t=np.arange(k)/S
            # dua bacaan di titik berbeda untuk kiri dan kanan: rekaman mono terdengar lebar
            j2=(j+m//2)%m;y=np.vstack([.82*x[0,j]+.42*x[1,j2],.42*x[0,j]+.82*x[1,j2]])
            f=min(NAIK_TURUN,k/S/2.2);e=np.clip(np.minimum(t,(k/S-t))/f,0,1);e=np.sin(e*np.pi/2)**2*np.interp(t+a_,[q[0]+1 for q in v],[q[1] for q in v])
            o[:,i:i+k]+=y*e
    # 2. efek sekali bunyi
    for g in G:
        for q in g['sfx']:
            if q['latar']:continue
            x=ambil(q['nama']);i=int(q['t']*S);k=min(x.shape[1],n-i)
            if k<=0:continue
            x=x[:,:k]
            if D[q['nama']]['kelompok'] not in('tekanan','transisi','cahaya','kenangan','tubuh') and q['nama'] not in BERGEMA:   # bunyi benda berhenti bersama gambarnya
                h=int((g['t1']+.35)*S)-i
                if 0<h<k:k=h;x=x[:,:k].copy();r=min(int(.5*S),k//2);x[:,-r:]*=np.linspace(1,0,r)
            p=0 if D[q['nama']]['kelompok'] in('tekanan','transisi','cahaya','tubuh','kenangan') else (acak(g['adegan']+q['nama'])-.5)*.7;w=(p+1)*np.pi/4
            o[:,i:i+k]+=x[:,:k]*np.array([[np.cos(w)],[np.sin(w)]])*1.414*q['vol']*(.75+.35*g['kuat'])
    p=np.abs(o).max()
    if p>.9:o=np.where(np.abs(o)>.6,np.sign(o)*(.6+.3*np.tanh((np.abs(o)-.6)/.3)),o)
    t=np.arange(n)/S;return o*np.clip((END-t)/1.5,0,1)
if __name__=='__main__':
    d=sys.argv[1];A=json.load(open(os.path.join(d,'arahan.json'),encoding='utf-8'));o=susun(A);wavfile.write(os.path.join(d,'sfx.wav'),S,(o.T*32767).astype(np.int16))
    q=[p for g in A['gambar'] for p in g['sfx']];print(f"sfx.wav: {A['END']:.0f} detik, {len({p['nama'] for p in q})} jenis, {sum(not p['latar'] for p in q)} efek sekali bunyi, puncak {20*np.log10(np.abs(o).max()+1e-6):.1f} dB")
