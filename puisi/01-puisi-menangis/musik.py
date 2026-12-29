import sys,os;_d=os.path.dirname(os.path.abspath(__file__));os.chdir(_d);sys.path.insert(1,os.path.join(_d,'..','..','alat','musik'))
import jalur
import numpy as np,sys
from scipy.signal import butter,sosfilt,fftconvolve
from scipy.io import wavfile
S=48000;D=463.5;n=int(S*(D+1));rng=np.random.default_rng(4)
def filt(x,f,k='low',o=2):return sosfilt(butter(o,f,k,fs=S,output='sos'),x)
hz=lambda m:440*2**((m-69)/12)
def put(b,x,t,g,pan):
    i=int(t*S);x=x[:max(0,n-i)]*g;a=(pan+1)*np.pi/4;b[0,i:i+len(x)]+=x*np.cos(a);b[1,i:i+len(x)]+=x*np.sin(a)
def piano(b,m,t,v=.6,dur=3,soft=1):
    f=hz(m);T=np.arange(int(S*min(dur+.5,5)))/S;x=0
    for k in range(1,22):
        fk=k*f*np.sqrt(1+.0004*k*k*(f/260)**.6)
        if fk>9000:break
        a=np.exp(-k*(.38+.16*soft-.25*v))/(1+.08*k)*abs(np.sin(np.pi*k/7.6)+.12)
        r=.55+.32*k**.8*(f/260)**.55
        for d in(-.35,.35):
            x=x+a*np.sin(2*np.pi*fk*2**(d/1200)*T+rng.uniform(0,.5))*(.72*np.exp(-r*2.2*T)+.28*np.exp(-r*.5*T))
    h=filt(rng.normal(size=len(T)),min(1800,f*3))*np.exp(-T*90)*.10
    x=(x+h)*np.minimum(1,T/.004)*np.where(T<dur,1,np.exp(-(T-dur)*9))
    put(b,x,t,.3*v,(m-64)/50)
def guitar(b,m,t,v=.5):
    P=S/hz(m);N=int(P);e=filt(rng.uniform(-1,1,N),3200);T=int(S*2.2);y=np.zeros(T+N);y[:N]=e-e.mean()
    # karplus-strong per periode
    for i in range(N,T,N):
        q=y[i-N:i];j=np.r_[y[i-N-1] if i>N else 0,q[:-1]];s=.996*(.5*q+.5*j);y[i:i+N]=s[:len(y[i:i+N])]
    y=y[:T];y=np.interp(np.arange(T)*(N+.5)/P,np.arange(T),y,right=0)
    y=y+.5*filt(y,[90,260],'band');put(b,y*np.minimum(1,np.arange(T)/60),t,.42*v,.35)
def strings(b,m,t,dur,v,att=.6,v2=None):
    T=np.arange(int(S*(dur+.8)))/S;v2=v if v2 is None else v2
    for pan in(-.6,-.2,.25,.6):
        f=hz(m)*2**(rng.uniform(-7,7)/1200);ph=2*np.pi*np.cumsum(f*(1+.0035*np.sin(2*np.pi*rng.uniform(4.8,5.8)*T+rng.uniform(0,6))*np.minimum(1,T/.8)))/S
        x=sum(np.sin(k*ph+k*.7)/k for k in range(1,14) if k*f<8000);x=filt(x,1900+m*12)
        env=np.minimum(1,T/att)**1.4*np.where(T<dur,1,np.exp(-(T-dur)*5))*np.interp(T,[0,dur],[v,v2]);put(b,x*env,t,.055,pan)
def reverb(b,sec,wet):
    T=np.arange(int(S*sec))/S;o=[]
    for c in b:
        ir=rng.normal(size=len(T))*np.exp(-T*6.9/sec);ir=filt(filt(ir,5200),220,'high');ir[:int(.018*S)]=0;ir/=np.sqrt((ir**2).sum());o.append(c+wet*fftconvolve(c,ir)[:len(c)])
    return np.array(o)

from functools import lru_cache
import json
def put(b,x,t,g,pan):
    i=int(t*S);x=x[:max(0,n-i)]*g;a=(pan+1)*np.pi/4;b[0,i:i+len(x)]+=x*np.cos(a);b[1,i:i+len(x)]+=x*np.sin(a)
cache={}
class Tmp(np.ndarray):pass
def P(b,m,t,v,dur=3.2):
    v=round(v*8)/8;k=(m,v,dur)
    if k not in cache:
        q=np.zeros((2,S*5));global n;o=n;n=S*5;piano(q,m,0,v,dur,1.5);n=o;cache[k]=q.astype(np.float32)
    q=cache[k];i=int(t*S);j=min(n-i,q.shape[1])
    if j>0:b[:,i:i+j]+=q[:,:j]*rng.uniform(.9,1.05)
scache={}
def St(b,m,t,dur,v):
    k=(m,round(dur,2))
    if k not in scache:
        L=int(S*(dur+1.2));q=np.zeros((2,L));global n;o=n;n=L;strings(q,m,0,dur,1,1.1);n=o;scache[k]=q.astype(np.float32)
    q=scache[k];i=int(t*S);j=min(n-i,q.shape[1])
    if j>0:b[:,i:i+j]+=q[:,:j]*v
KP=[(0,.3),(40,.38),(91,.45),(115,.62),(131,.72),(146,.32),(167,.4),(190,.66),(214,.62),(228,.25),(248,.2),(268,.4),(283,.66),(296,.36),(313,.46),(349,.85),(361,.5),(378,.5),(395,.88),(418,.55),(434,.36),(450,.62),(459,.5),(464,.3)]
I=lambda t:float(np.interp(t,*zip(*KP)))
# akor: bas, nada tengah
CH=dict(Am=(45,[52,57,59,60,64]),F=(41,[53,57,60,64,67]),C=(48,[52,55,60,62,67]),G=(43,[50,55,59,62,67]),GB=(47,[50,55,59,62,67]),Em=(40,[52,55,59,64,67]),Dm=(38,[53,57,60,64,69]),E=(40,[52,56,59,64,68]),CE=(40,[52,55,60,64,67]))
def prog(t):
    if t<91:return['Am','F','C','GB']
    if t<146:return['Dm','F','Am','E']
    if t<190:return['F','GB','Em','Am']
    if t<228:return['Am','F','Dm','E']
    if t<268:return['F','CE','Dm','Am']
    if t<296:return['Dm','Am','F','E']
    if t<361:return['C','GB','Am','F']
    if t<395:return['F','GB','Em','Am']
    if t<418:return['C','GB','Am','F']
    if t<450:return['Am','F','C','GB']
    return['F','G','C','C']
bt=60/66;bar=4*bt;b=np.zeros((2,n));N=127
MOT=[[(0,4,2),(2.5,3,1),(3,2,1)],[(0,3,3),(3,4,1)],[(1,2,1),(2,3,1.5),(3.5,4,.5)],[(0,4,4)],[(.5,2,.5),(1,3,1),(2,4,2)],[(0,3,1.5),(1.5,4,.5),(2,2,2)]]
for k in range(N):
    t=k*bar;g=I(t);c=prog(t+.1)[k%4]
    if k>=N-2:c='C'
    ba,m=CH[c];last=k==N-1
    P(b,ba,t,.3+.4*g);
    if g>.5:P(b,ba-12 if ba>43 else ba,t,.25+.3*g)
    pat=[1,2,3,2,4,3,2,3] if g>.42 else [1,3,2,3]
    if last:
        for i,x in enumerate(m+[72,76]):P(b,x,t+.07*i,.4,4.0)
        continue
    st=4/len(pat)
    for i,x in enumerate(pat):
        if i==0:continue
        P(b,m[x],t+i*st*bt+rng.uniform(0,.014),(.16+.34*g)*rng.uniform(.85,1.1))
    if g>.3 or k%2==0:
        for p,d,l in MOT[(k*5+k//4)%6 if k%4!=3 else 3]:
            x=m[d]+12;P(b,x,t+p*bt+.01,.32+.42*g)
            if g>.7:P(b,x+12,t+p*bt+.012,.2+.2*g)
    if g>.38:
        w=(g-.3)*.95
        for x in(m[0],m[1],m[2]+(12 if g>.6 else 0)):St(b,x,t,bar+.2,w)
        if g>.6:St(b,m[4]+12,t,bar+.2,w*.7)
        St(b,ba,t,bar+.2,w*.8)
    if g>.58:
        for i in range(8):
            if i%2:guitar(b,m[pat[i]%5] ,t+i*bt/2+.006,.2+.25*g)
print('nada selesai')
b=reverb(b,2.8,.5)
b=np.array([filt(c,35,'high') for c in b]);T=np.arange(n)/S
# suara hujan halus di adegan hujan
rn=np.array([filt(filt(rng.normal(size=n),5000),500,'high') for _ in'12'])
env=np.interp(T,[0,.5,15.6,16.6,31.5,34,38,39],[0,1,1,0,0,1,1,0]);b=b/np.sqrt((b**2).mean())*.09+rn*env*.02
b=b[:,:int(S*D)];T=T[:b.shape[1]];b*=np.minimum(1,T/.05)*np.clip((D-T)/2.2,0,1)
wavfile.write('musik.wav',S,(np.tanh(b).T*32767).astype(np.int16));print('ok',abs(b).max())
