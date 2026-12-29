import numpy as np,sys
from scipy.signal import butter,sosfilt,fftconvolve
from scipy.io import wavfile
S=48000;D=5.0;n=int(S*(D+1));rng=np.random.default_rng(4)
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
def sedih():
    b=np.zeros((2,n));e=60/72/2
    for i,m in enumerate([45,52,59,60, 41,48,57,60, 48,55,62,64]):piano(b,m,i*e+.012*(i%3),.42 if i%4 else .55,1.7 if i<8 else 3)
    for t,m,v in[(0,76,.6),(2,74,.45),(3,72,.55),(4,69,.6),(6.5,72,.48),(7.2,76,.55),(8,79,.62),(10,76,.5)]:piano(b,m,t*e+.015,v,2)
    for t,c in[(0,(57,64)),(4*e,(53,60,69)),(8*e,(55,64,67))]:
        for m in c:strings(b,m,t,4*e+.25,.42,.8,.6)
    b=reverb(b,2.6,.55)
    r=np.array([filt(filt(rng.normal(size=n),5200),500,'high') for _ in'12'])*.007
    for _ in range(70):
        t=rng.uniform(0,D);T=np.arange(1400)/S;put(r,np.sin(2*np.pi*rng.uniform(1100,2600)*T*(1+T*6))*np.exp(-T*170),t,rng.uniform(.004,.016),rng.uniform(-.8,.8))
    return b,r
def semangat():
    b=np.zeros((2,n));e=60/96/2;C=[(43,50,59,62,67),(45,52,61,64,69),(47,54,62,66,71),(50,57,62,66,74)]
    for c,ch in enumerate(C):
        t=c*4*e;g=.5+.13*c
        piano(b,ch[0],t,g,1.4 if c<3 else 3);piano(b,ch[0]-12,t,g*.7,1.4 if c<3 else 3)
        for i,k in enumerate([1,3,2,4]):guitar(b,ch[k],t+i*e+.008,.42+.08*c)
        if c==3:
            for i,k in enumerate((2,3,4)):piano(b,ch[k],t+.03*i,.5,3)
        for m in ch[1:4]+((ch[4]+12,) if c>1 else ()):strings(b,m,t,4*e+.12,.35+.17*c,.35,.5+.18*c)
    for t,m,v in[(0,74,.55),(1.5,71,.45),(3,74,.55),(4,76,.62),(6,73,.5),(7,76,.6),(8,78,.7),(9.5,76,.55),(10.5,78,.62),(11.2,81,.7),(12,86,.85)]:piano(b,m,t*e+.01,v,2)
    b=reverb(b,2.2,.42);T=np.arange(n)/S
    w=np.array([filt(rng.normal(size=n),[250,900],'band')*(.6+.4*np.sin(2*np.pi*.35*T+p)) for p in(0,1)])*.006
    i=np.clip((T-.45)/.5,0,1);w+=filt(rng.normal(size=n),[900,3500],'band')*np.sin(np.pi*i)**2*.03
    return b,w
for k,f in(('sedih',sedih),('semangat',semangat)):
    b,a=f();b=np.array([filt(c,35,'high') for c in b]);b=b/np.sqrt((b**2).mean())*.12+a*4*.55
    b=b[:,:int(S*D)];T=np.arange(b.shape[1])/S;b*=np.minimum(1,T/.01)*np.clip((D-T)/.9,0,1)**1.3
    b=np.tanh(b*1.1);b*=.84/max(.84,abs(b).max());wavfile.write(k+'.wav',S,(b.T*32767).astype(np.int16));print(k,abs(b).max(),np.sqrt((b**2).mean()))
