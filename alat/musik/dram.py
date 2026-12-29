import numpy as np,re,os,urllib.request,urllib.parse,subprocess,io
from scipy.io import wavfile
from scipy.signal import fftconvolve,butter,sosfilt
import jalur
from concurrent.futures import ThreadPoolExecutor
S=48000;L=46.0;n=int(S*L);rng=np.random.default_rng(3);B='https://raw.githubusercontent.com/sgossner/VSCO-2-CE/6dd651d55dde97fd4028699be9d4481f26917891/'
def sfz(f):
    t=open(os.path.join(jalur.SMP,f),encoding='latin1').read().replace('\r','');d=re.search(r'default_path=(.*)',t);d=d.group(1).strip() if d else '';R=[]
    for q in t.split('<region>')[1:]:
        k={a:b.strip() for a,b in re.findall(r'(\w+)=(.+)',q.split('<')[0])}
        if 'key' in k:k.setdefault('lokey',k['key']);k.setdefault('hikey',k['key']);k.setdefault('pitch_keycenter',k['key'])
        if 'sample' in k and k.get('lokey','0').isdigit() and k.get('pitch_keycenter','60').isdigit():R.append(dict(s=(d+k['sample']).replace('\\','/'),lo=int(k.get('lokey',0)),hi=int(k.get('hikey',127)),c=float(k.get('pitch_keycenter',60)),lv=int(k.get('lovel',0)),hv=int(k.get('hivel',127)),v=float(k.get('volume',0))))
    return R
I=dict(pno=sfz('SFZ-UprightPiano.sfz'),vc=sfz('SFZ-CelloEnsSusVib.sfz'),va=sfz('x-ViolaEnsSusVib.sfz'),vn=sfz('SFZ-ViolinEnsSusVib.sfz'),tr=sfz('x-CelloEnsTrem.sfz'),sv=sfz('x-SViolinVib.sfz'),tm=sfz('x-Timpani.sfz'))
def pick(i,m,v):
    c=[r for r in I[i] if r['lo']<=m<=r['hi'] and r['lv']<=v<=r['hv']] or [min(I[i],key=lambda r:abs(r['c']-m)+(0 if r['lv']<=v<=r['hv'] else 3))]
    return c[0]
raw={}
PET=('pno','tm','hp','gl','ma','be','vp','ap','cp','vs','as_','cs')
def load(r):
    f=os.path.join(jalur.SMP,re.sub(r'\W','_',r['s'])+'.wav')
    if not os.path.exists(f):
        d=urllib.request.urlopen(B+urllib.parse.quote(r['s']),timeout=60).read();open(f+'.tmp','wb').write(d);os.replace(f+'.tmp',f)
    q=subprocess.run([jalur.FF,'-v','error','-i',f,'-ac','2','-ar',str(S),'-f','f32le','-'],capture_output=True,check=True).stdout
    x=np.frombuffer(q,np.float32).reshape(-1,2).T.copy();e=np.abs(x).max(0);on=np.argmax(e>e.max()*.02);raw[r['s']]=x[:,max(0,on-100):]
N=[]
def nt(i,m,t,d,v,g=1,pan=0,sw=None):N.append((i,m,t,d,v,g,pan,sw))
def render(N,wet=.4):
    need={}
    for i,m,t,d,v,*_ in N:r=pick(i,m,v);need[r['s']]=r
    with ThreadPoolExecutor(8) as p:list(p.map(load,[r for k,r in need.items() if k not in raw]))
    b=np.zeros((2,n+S*4))
    for i,m,t,d,v,g,pan,sw in N:
        r=pick(i,m,v);x=raw[r['s']];rt=2**((m-r['c'])/12);rel={'pno':.5,'tm':2,'hp':1.6,'gl':2.2,'ma':1.2,'be':4,'vp':.6,'ap':.6,'cp':.8,'vs':.35,'as_':.35,'cs':.35}.get(i,.7);T=int((d+rel)*S);ix=np.arange(T)*rt;ln=x.shape[1]-2
        if i not in PET and ix[-1]>ln*.9:   # perpanjang nada gesek dengan loop halus
            a,z=int(ln*.3),int(ln*.75);xf=int(S*.35);w=np.linspace(0,1,xf);seg=x[:,a:z].copy();seg[:,-xf:]=seg[:,-xf:]*np.sqrt(1-w)+x[:,a-xf:a]*np.sqrt(w)
            y=[x[:,:a]]
            while sum(q.shape[1] for q in y)<ix[-1]+10:y.append(seg)
            x=np.concatenate(y,1);ln=x.shape[1]-2
        ix=ix[ix<ln];j=ix.astype(int);f=ix-j;y=x[:,j]*(1-f)+x[:,j+1]*f;K=y.shape[1];tt=np.arange(K)/S
        pk=np.abs(raw[r['s']][:,:S*3]).max();y=y/pk
        env=np.where(tt<d,1,np.maximum(0,1-(tt-d)/rel)**2)
        if i not in PET:env=env*np.minimum(1,tt/.25)
        if sw:env=env*np.interp(tt,np.linspace(0,d,len(sw)),sw)
        y=y*env*g*(v/127)**1.3;o=int(t*S)
        if o>=b.shape[1]:continue
        K=min(K,b.shape[1]-o);a=(pan+1)*np.pi/4;b[0,o:o+K]+=y[0,:K]*np.cos(a)*1.3;b[1,o:o+K]+=y[1,:K]*np.sin(a)*1.3
    T=np.arange(int(S*3.4))/S;o=[]
    for c in b:
        ir=rng.normal(size=len(T))*np.exp(-T*6.9/3.4);ir=sosfilt(butter(2,[200,4800],'band',fs=S,output='sos'),ir);ir[:int(.025*S)]=0;ir/=np.sqrt((ir**2).sum());o.append(c+wet*fftconvolve(c,ir)[:len(c)])
    b=np.array(o)[:,:n];tt=np.arange(n)/S;b*=np.clip((L-tt)/2.5,0,1)
    b/=np.abs(b).max();return np.tanh(b*1.3)*.8
bar=3.963;t0=1.42;bt=bar/4;H=lambda:rng.uniform(0,.012)
CH=dict(Cm=(36,[48,55,60,63,67]),Ab=(32,[48,51,56,60,63]),G=(31,[50,55,59,62,65]),Bb=(34,[50,53,58,62,65]),Fm=(29,[48,53,56,60,65]),Eb=(27,[51,55,58,63,67]),D0=(38,[50,53,56,60,65]))
PR=['Cm','Ab','G','Cm','Bb','Ab','G','Cm','Ab','Fm','Cm'];DY=[.35,.42,.5,.8,.72,.82,.92,1.0,.35,.32,.3]
def build(o):
    N.clear();V=lambda d,q=1:int(min(127,28+92*d*q))
    for k,c in enumerate(PR):
        ba,m=CH[c];t=t0+k*bar;d=DY[k];end=k==10;big=3<=k<=7
        nt('pno',ba+(12 if ba<33 and not big else 0),t,bar,V(d,.95),.95);
        if big:nt('pno',ba+12,t,bar,V(d,.9),.8)
        if o=='A':
            pat=[(0,2),(1,3),(1.5,4),(2,3),(3,2),(3.5,3)] if not big else [(i*.5,[1,2,3,4,3,2,3,4][i]) for i in range(8)]
        elif o=='B':
            pat=[(0,1),(1,2),(2,3),(3,2)] if k<3 else [(i*.25,[1,2,3,2,4,2,3,2][i%8]) for i in range(16)] if big else [(0,2),(2,3)]
        else:pat=[(i*.5,[0,1,2,3,4,3,2,1][i]) for i in range(8)] if k<8 else [(0,1),(1,2),(2,3)]
        if end:
            for i,x in enumerate(m+[m[1]+24 if o!='B' else 72]):nt('pno',x,t+.09*i,4,V(.3),.7)
        else:
            for p_,i in pat:nt('pno',m[i],t+p_*bt+H(),bar-p_*bt,V(d,.62 if p_%1 else .74)+int(rng.integers(-4,5)),.62)
        # gesek
        if o=='B' or big or k>=8:
            q={'A':.42,'B':.72,'C':.5}[o]*(1 if big else .5);sw=[.55,1,.9] if k!=6 else [.5,.8,1.25]
            nt('vc',max(36,ba+12 if ba<36 else ba),t,bar,V(d),q,.35,sw);nt('va',m[1],t,bar,V(d),q*.8,.1,sw);nt('va',m[2],t,bar,V(d),q*.8,.15,sw)
            nt('vn',m[3]+(12 if o=='B' and k>=5 and big else 0),t,bar,V(d),q*.75,-.35,sw)
            if o=='B' and big:nt('vn',m[4]+(12 if k>=5 else 0),t,bar,V(d),q*.7,-.4,sw)
    P=lambda k,b_:t0+k*bar+b_*bt
    # melodi: (birama, ketuk, nada, lama ketuk)
    M=[(0,2,75,1.5),(0,3.5,74,.5),(1,0,72,3),(1,3,75,1),(2,0,74,2.5),(2,3,71,1),(3,0,79,2),(3,2,77,1),(3,3,75,1),(4,0,77,2.5),(4,2.5,74,1.5),(5,0,75,1.5),(5,1.5,77,.5),(5,2,80,2),(6,0,79,2),(6,2,83,2),(7,0,84,4),(8,1,75,2),(8,3,74,1),(9,0,72,2.5),(9,3,68,1),(10,0,67,4)]
    for k,b_,m,l in M:
        d=DY[k]
        if o in'AB':
            nt('pno',m,P(k,b_)+.012,l*bt+.8,V(d,1.02),.95)
            if d>.75:nt('pno',m+12,P(k,b_)+.014,l*bt+.8,V(d,.8),.5)
        if o=='C':nt('sv',m,P(k,b_)-.04,l*bt+.12,V(d,.95),.85,-.2,[.7,1,.95,.8] if l>=2 else None)
        if o=='A' and k>=2:nt('vc',m-12 if m-12<=76 else m-24,P(k,b_)-.05,l*bt+.1,V(d,.9),.5,.3)
        if o=='B' and big_(k):nt('vn',m,P(k,b_)-.05,l*bt+.1,V(d),.6,-.3)
    if o!='A':
        g=1 if o=='B' else .6
        for k in(3,5,7):nt('tm',{3:36,5:44,7:36}[k],P(k,0),3,118,.8*g);
        for i in range(14):nt('tm',43,P(6,2)+i*bt/7,.5,40+i*5,.3*g)
    if o=='B':
        nt('tr',48,P(2,0),bar,90,.4,.3,[.1,.5,1.1]);nt('tr',43,P(6,0),bar,110,.5,.3,[.3,.7,1.3]);nt('tr',55,P(6,0),bar,110,.4,.3,[.3,.7,1.3])
    return render(list(N),{'A':.38,'B':.45,'C':.45}[o])
big_=lambda k:3<=k<=7
if __name__=='__main__':
    for o in'ABC':
        b=build(o);wavfile.write(f'dr_{o}.wav',S,(b.T*32767).astype(np.int16));q=np.array([np.sqrt((b[:,int(i*S*3):int((i+1)*S*3)]**2).mean()) for i in range(15)]);print(o,len(N),np.round(20*np.log10(q+1e-6),1))
