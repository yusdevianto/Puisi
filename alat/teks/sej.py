# selaraskan naskah ke jeda rekaman: DP kata<->frasa bersuara (durasi per suku kata + panjang jeda sesuai tanda baca)
import numpy as np,re,json,sys
from scipy.io import wavfile
def segs(f,th=-30,gap=9):
    sr,x=wavfile.read(f);x=x/32768.;h=160
    db=np.array([20*np.log10(np.sqrt((x[i:i+400]**2).mean())+1e-6) for i in range(0,len(x)-400,h)])
    v=db>th;S=[];on=last=None
    for i,b in enumerate(v):
        if b:
            if on is None:on=i
            last=i
        elif on is not None and i-last>gap:
            if last-on>=6:S.append([on/100-.02,last/100+.03])
            on=None
    if on is not None:S.append([on/100,last/100])
    return S,len(x)/sr
def syl(w):
    w=re.sub(r'[^a-z-]','',w.lower());return max(1,len(re.findall(r'(?:ai|au|oi)(?![a-z])|[aeiou]',w)))+.12*len(re.sub('[aeiou-]','',w))
def align(W,S):
    # W: (kata, jenis batas sesudahnya 0 none 1 baris 2 koma 3 titik 4 paragraf 5 bait)
    n=len(W);m=len(S);u=np.r_[0,np.cumsum([syl(w) for w,_ in W])];tot=sum(b-a for a,b in S);r=tot/u[-1]
    exp=[.03,.14,.38,.62,.85,1.1]
    D=np.full((m+1,n+1),1e18);B=np.zeros((m+1,n+1),int);D[0,0]=0
    for j in range(1,m+1):
        d=S[j-1][1]-S[j-1][0];g=S[j][0]-S[j-1][1] if j<m else None
        for k in range(j if j<n else n,n+1):
            lo=max(j-1,k-26);best=1e18;bi=lo
            i=np.arange(lo,k)
            if len(i)==0:continue
            e=(u[k]-u[i])*r;c=D[j-1,i]+((d-e)**2)/(.05+.05*e)
            # batas bertanda baca yang terlewat di dalam frasa
            for q,ii in enumerate(i):
                for t in range(ii,k-1):
                    b=W[t][1];c[q]+=[0,.15,1.2,4,7,9][b]
            q=int(np.argmin(c));v=c[q]
            if g is not None:
                b=W[k-1][1];v+=(np.log((g+.05)/(exp[b]+.05))**2)*1.6+(1.6 if b==0 else 0)
            D[j,k]=v;B[j,k]=i[q]
    k=n;out=[None]*n
    for j in range(m,0,-1):
        i=B[j,k];a,b=S[j-1];U=u[k]-u[i]
        for t in range(i,k):out[t]=[a+(b-a)*(u[t]-u[i])/U,a+(b-a)*(u[t+1]-u[i])/U]
        k=i
    return out,D[m,n],r
def parse(txt):
    W=[];L=txt.strip().split('\n')
    for i,l in enumerate(L):
        l=l.strip()
        if l=='***':
            if W:W[-1]=(W[-1][0],5)
            continue
        if not l:
            if W and W[-1][1]<4:W[-1]=(W[-1][0],4)
            continue
        ws=l.split()
        for w in ws:W.append((w,3 if w[-1] in '.?!:…' else 2 if w[-1]==',' else 0))
        if W[-1][1]==0:W[-1]=(W[-1][0],1)
    return W
