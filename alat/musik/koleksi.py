"""Koleksi 10 backsound orisinal (sampel VSCO-2-CE, CC0).
Pakai: python alat/musik/koleksi.py [01 05 ...] -> contoh gaya ke hasil/musik/NN.wav
Untuk video: susun(gaya, [(mulai,akhir,emosi_awal,emosi_akhir),...], t0) menambah nada ke D.N; gaya boleh diganti tiap bagian."""
import sys,re,os
import dram as D,numpy as np
from scipy.io import wavfile
rng=np.random.default_rng(12);nt=D.nt
X=dict(hp='Harp',fl='FluteSusVib',ob='OboeSusVib',cl='ClarinetSus',bn='BassoonVib',hn='FHornSus',tb='TromboneSus',tu='TubaSus',tp='TrumpetSusVib',gl='Glockenspiel',ma='Marimba',be='TubularBells',og='OrganQuiet',ol='OrganLoud',vp='ViolinEnsPizz',ap='ViolaEnsPizz',cp='CelloEnsPizz',vs='ViolinEnsSpic',as_='ViolaEnsSpic',cs='CelloEnsSpic',vt='ViolinEnsTrem',at='ViolaEnsTrem')
for k,f in X.items():
    if k not in D.I:D.I[k]=D.sfz(f'x-{f}.sfz')
for r in D.I['tm']:
    if 'Timpani1_' in r['s'] and r['c']==42:r['c']=41.47  # hasil ukur nada asli sampel
PET={'pno','tm','hp','gl','ma','be','vp','ap','cp','vs','as_','cs'}
PC=dict(C=0,D=2,E=4,F=5,G=7,A=9,B=11)
def pc(s):return (PC[s[0]]+s.count('#')-s[1:].count('b'))%12
def akor(c):
    c,_,b=c.partition('/');r=re.match(r'[A-G][#b]?',c)[0];q=c[len(r):];p=pc(r);iv={'':(0,4,7),'m':(0,3,7),'7':(0,4,7,10),'m7':(0,3,7,10),'maj7':(0,4,7,11),'sus':(0,5,7),'dim':(0,3,6),'add9':(0,2,4,7),'m9':(0,2,3,7)}[q]
    return pc(b) if b else p,[(p+i)%12 for i in iv]
def suara(p,lo,n):return [m for m in range(lo,lo+48) if m%12 in p][:n]
def nada(s):m=re.match(r'([A-G][#b]?)(\d)',s);return pc(m[1])+12*(int(m[2])+1)+(0)
def mel(s):
    o=[]
    for b in s.split('|'):
        t=0;r=[]
        for q in b.split():
            a,_,l=q.partition('*');l=float(l or 1)
            if a!='-':r.append((t,nada(a),l))
            t+=l
        o.append(r)
    return o
# tiap lapisan: (alat, pola, batas emosi bawah, atas, gain, pan)
G={
'01-embun-harpa-dan-flute':dict(bpm=92,k=3,ak='Dm Bb F C Gm Dm/F Em7 A7',m='A4 D5 E5|F5*2 D5|C5 F5 A5|G5*2 E5|D5 G5 Bb5|A5*2 F5|G5 F5 E5|C#5*3',
  mm=[('fl',0,.0,.9,12*0),('vn',0,.62,.6,0)],l=[('hp','arp6',0,1,.8,.2),('hp','bas',0,1,.8,.1),('vc','pad1',.36,1,.42,.35),('va','pad2',.36,1,.4,.1),('vn','pad2t',.6,1,.35,-.35),('gl','tik',.7,1,.16,-.3),('cp','bas',.6,1,.5,.3)]),
'02-surat-terakhir-cello-dan-piano':dict(bpm=62,k=4,ak='Am F C G/B Dm Am/C Bmaj7x E7',m='E4*1.5 F4*.5 E4 C4|A4*3 G4|G4*1.5 F4*.5 E4 G4|D4*3 E4|F4*1.5 G4*.5 A4 D4|C4*2 E4*2|F4 E4 D4*2|B3*2 G#4*2',
  mm=[('vc',0,0,1.05,0),('vn',12,.62,.75,0)],l=[('pno','blok8',0,1,.5,-.1),('pno','bas',0,1,.85,0),('va','pad2',.45,1,.4,.1),('vn','pad2t',.55,1,.32,-.3),('hn','pad1',.7,1,.3,.2),('tm','satu',.82,1,.5,0)]),
'03-dansa-kenangan-waltz':dict(bpm=138,k=3,ak='Gm Gm D7 D7 Cm D7 Gm D7 Eb Bb Cm Gm/Bb Cm D7 Gm Gm',m='D5*2 G5|Bb5*2 A5|G5 F#5 A5|D5*3|Eb5*2 G5|C6*2 A5|Bb5 A5 G5|F#5*3|G5*2 Bb5|D6*2 C6|C6 Bb5 G5|D5*3|Eb5 G5 C6|A5 F#5 D5|G5*3|G5*2 -',
  mm=[('cl',-12,0,.95,0),('vn',0,.6,.8,0),('gl',12,.6,.14,0)],l=[('cp','wbas',0,1,.8,.3),('vp','wcha',0,1,.6,-.3),('ap','wcha',0,1,.55,.1),('pno','wbas',.5,1,.7,0),('pno','wcha',.5,1,.5,0),('va','pad2',.62,1,.35,.1),('vc','pad1',.62,1,.4,.3),('tm','satu',.85,1,.4,0)]),
'04-masa-kecil-kotak-musik':dict(bpm=84,k=4,ak='F C/E Dm Bb F/A Gm7 Bb C',m='C6*.5 A5*.5 F5 A5 C6|Bb5*.5 G5*.5 E5 C5*2|D6*.5 A5*.5 F5 A5 D6|C6*.5 Bb5*.5 D5 F5*2|C6*.5 A5*.5 F5 C5 F5|D5 F5 Bb5 A5|G5*1.5 F5*.5 D5 F5|G5*2 E5*2',
  mm=[('gl',12,0,.42,0),('hp',0,0,.55,0),('fl',0,.6,.5,0)],l=[('hp','arp8',0,1,.5,.25),('cp','bas',.4,1,.55,.3),('vp','of',.4,1,.4,-.3),('vc','pad1',.55,1,.4,.35),('va','pad2',.55,1,.38,.1),('vn','pad2t',.55,1,.36,-.35)]),
'05-badai-orkestra-gelap':dict(bpm=132,k=4,ak='Cm Cm Ab Ab Fm Fm G G7',m='C4*2 Eb4 D4|G4*4|Ab4*2 G4 F4|Eb4*4|F4*2 Ab4 G4|C5*4|B4*2 D5*2|G4*4',
  mm=[('hn',0,0,.95,0),('tb',0,.6,.6,0),('vn',12,.6,.85,0)],l=[('cs','ost',0,1,.62,.3),('as_','ost',.4,1,.5,.1),('vs','ost2',.62,1,.5,-.3),('vc','pad1',0,1,.35,.35),('tu','pad1',.7,1,.5,.1),('tm','der',.45,1,.62,0),('vt','pad2t',.3,1,.3,-.3),('pno','bas',.6,1,.7,0)]),
'06-doa-organ-dan-oboe':dict(bpm=58,k=4,ak='Em C G D/F# Am Em/G F#dim B7',m='B4*2 E5 D5|C5*1.5 B4*.5 G4*2|D5*2 G5 F#5|A5*1.5 G5*.5 F#5*2|E5*2 C5 E5|B4*2 G4*2|A4 B4 C5*2|B4*2 D#5*2',
  mm=[('ob',0,0,.8,0),('vn',12,.65,.65,0)],l=[('og','pad3',0,1,.55,0),('og','bas',0,1,.5,0),('vc','pad1',.45,1,.45,.35),('va','pad2',.45,1,.4,.1),('vn','pad2t',.6,1,.36,-.35),('be','satu5',.6,1,.3,-.2),('hp','arp8',.5,1,.36,.3)]),
'07-fajar-semangat':dict(bpm=112,k=4,ak='Bb F/A Gm Eb Bb/D Eb F Fsus',m='F4 Bb4*1.5 C5*.5 D5|C5*3 A4|Bb4 D5*1.5 Eb5*.5 F5|G5*3 F5|D5 F5*1.5 G5*.5 Bb5|G5*2 Eb5*2|F5*2 G5 A5|Bb5*2 A5*2',
  mm=[('hn',0,0,.95,0),('tp',0,.7,.42,0),('vn',12,.6,.8,0)],l=[('vs','ost2',0,1,.42,-.3),('as_','ost',0,1,.4,.1),('cp','bas2',0,1,.6,.3),('vc','pad1',.45,1,.45,.35),('va','pad2',.45,1,.4,.1),('tb','pad1',.7,1,.42,.2),('tm','der',.62,1,.55,0),('gl','tik',.6,1,.14,-.3),('pno','arp8',.5,1,.45,0)]),
'08-hujan-piano-marimba':dict(bpm=100,k=4,ak='Bm9 Bm9 Gmaj7 Gmaj7 D D F#sus F#',m='- F#5*2 E5|D5*3 C#5|B4*2 D5*2|F#5*4|- A5*2 F#5|E5*3 D5|C#5*2 E5*2|C#5*4',
  mm=[('sv',0,.0,.75,0),('pno',12,.55,.6,0)],l=[('ma','rin',0,1,.42,.35),('pno','rep',0,1,.42,-.15),('pno','bas',0,1,.8,0),('ap','of',.4,1,.4,.1),('vc','pad1',.5,1,.45,.35),('va','pad2',.5,1,.4,.1),('vn','pad2t',.6,1,.38,-.35),('hp','arp8',.65,1,.4,.3)]),
'09-perjalanan-harapan':dict(bpm=176,k=6,ak='Em D C G Am Em/G D Dsus',m='E5*3 G5*2 F#5|D5*3 A4*3|C5*3 E5*2 G5|D5*6|E5*3 A5*2 G5|B5*3 G5*3|F#5*3 E5*2 D5|G5*3 F#5*3',
  mm=[('cl',0,0,.85,0),('vn',12,.6,.75,0),('hn',-12,.6,.6,0)],l=[('hp','arp6',0,1,.6,.25),('cp','jig',0,1,.6,.3),('ap','jig2',.4,1,.45,.1),('va','pad2',.5,1,.42,.1),('vc','pad1',.5,1,.45,.35),('vn','pad2t',.65,1,.32,-.35),('tm','jigt',.7,1,.5,0),('gl','tik',.7,1,.12,-.3)]),
'10-sunyi-piano-minimalis':dict(bpm=54,k=4,ak='Fm Dbmaj7 Ab Eb/G Bbm Fm/Ab Dbmaj7 C',m='C5*3 Ab4|F5*2.5 Eb5*.5 C5|Eb5*3 C5|Bb4*4|Db5*2 F5*2|C5*3 Ab4|Ab4 C5 F5*2|E5*4',
  mm=[('pno',12,0,.85,0),('bn',-12,.45,.6,0),('sv',0,.6,.6,0)],l=[('pno','jar',0,1,.55,0),('pno','bas',0,1,.8,0),('at','pad2',.3,1,.24,.1),('vc','pad1',.4,1,.45,.35),('va','pad2',.55,1,.35,.1),('vn','pad2t',.6,1,.35,-.35),('be','satu5',.75,1,.2,-.2)]),
}
G['02-surat-terakhir-cello-dan-piano']['ak']='Am F C G/B Dm Am/C F E7'
def pola(p,i,K,t,bt,ba,ps,V,g,pan,k,d):
    bar=K*bt;lo={'bn':36}.get(i,48);h=lambda:rng.uniform(0,.01);J=lambda q=.8:V(q)+int(rng.integers(-4,5))
    b0=ba+36 if ba>=4 else ba+36;v=suara(ps,48,8);u=suara(ps,60,8);P=lambda m,b,l,q=.8:nt(i,m,t+b*bt+h(),l*bt,min(127,max(20,J(q))),g,pan)
    if p=='bas':
        P(b0,0,K,.95)
        if i in('pno','og') and d>.6:P(b0-12,0,K,.85)
        if i in('cp',) and K==4 and d>.6:P(b0,2,1,.7)
    elif p=='bas2':[P(b0+(12 if b%2 else 0),b,1,.85) for b in range(K)]
    elif p=='wbas':P(b0 if k%2==0 else min(suara(ps,b0+3,3),key=lambda m:abs(m-b0-7)),0,1,.95)
    elif p=='wcha':[P(m,b,.7,.6) for b in range(1,K) for m in (u if i=='vp' else v[1:])[:2]]
    elif p=='of':[P(u[(b+k)%3],b+.5,.5,.65) for b in range(K)]
    elif p=='arp6':
        s=[0,2,3,4,5,4] if K==6 else [0,2,3,5,4,3];q=K/6;[P(v[x],j*q,K-j*q if K==3 else 3,.62 if j else .8) for j,x in enumerate(s)]
    elif p=='arp8':[P(v[[0,2,3,4,5,4,3,2][j]],j*.5,2.5,.6) for j in range(8)]
    elif p=='rep':
        for j in range(8):P(v[3],j*.5,.5,.5+.15*(j%4==0));(P(v[4],j*.5,.5,.45) if j%2==0 else P(v[2],j*.5,.5,.4))
    elif p=='rin':
        for j in range(16):
            if (j*5+k*3)%8 in(0,3,5,6) or d>.7:P(u[(j*3+k)%5]+(12 if j%5==0 else 0),j*.25,.5,.5+.2*(j%4==0))
    elif p=='jar':[P(v[x],b,K-b,.55) for b,x in((1,2),(2,3),(3,4))]
    elif p=='blok8':
        for j in range(K*2 if d>.45 else K):q=.5 if d>.45 else 1;[P(m,j*q,q+.3,.5+.1*(j==0)) for m in v[1:4]]
    elif p=='ost':
        s=[0,0,2,0,1,0,2,0,0,0,2,0,3,0,2,1];w=suara(ps,b0 if i=='cs' else 48,5);n=2 if d<.35 else 1
        for j in range(0,16,n):P(w[s[j]],j*.25,.25,.95 if j%4==0 else .62)
    elif p=='ost2':
        for j in range(16):
            if d>.6 or j%2==0:P(u[[2,1,2,3,2,1,2,4][j%8]],j*.25,.25,.9 if j%4==0 else .6)
    elif p=='jig':[P(b0+(0 if b==0 else 7),b,1,.9) for b in(0,3)]
    elif p=='jig2':[P(v[2+(b%3==2)],b,1,.65) for b in(1,2,4,5)]
    elif p=='jigt':P(b0 if b0<48 else b0-12,0,3,.95);P(b0,5,1,.5)
    elif p=='tik':P(suara(ps,84,3)[k%3],0,2,.7);d>.8 and P(suara(ps,84,3)[(k+1)%3],K/2,2,.55)
    elif p=='satu':k%2==0 and P(b0,0,K,.9)
    elif p=='satu5':k%4==0 and P(suara([ps[0]],60,1)[0],0,K*1.5,.7)
    elif p=='der':
        P(b0,0,2,1);d>.7 and (P(b0,1.5,.5,.6),P(b0,2,1,.8),P(b0,3.5,.5,.6))
        if k%8==7:[P(b0,2+j*.125,.5,.45+j*.03) for j in range(16)]
    elif p[:3]=='pad':
        sw=[.55,1,.9];L=bar+.12;q=lambda m,a=1:nt(i,m,t-.04,L,V(.95),g*a,pan,sw)
        if p=='pad1':q(b0 if i!='tu' else b0-12);
        elif p=='pad2':q(v[1],.9);q(v[2],.9)
        elif p=='pad2t':q(u[1],.9);q(u[2]+(12 if d>.8 else 0),.85)
        elif p=='pad3':[q(m,.7) for m in v[2:6]]
def susun(nama,bagian,akhir=True):
    s=G[nama];K=s['k'];A=[akor(c) for c in s['ak'].split()];M=mel(s['m']);assert len(A)==len(M),(nama,len(A),len(M))
    for r in M:assert all(t+l<=K+1e-6 for t,_,l in r),(nama,r)
    k=0
    for a,z,d0,d1 in bagian:
        nb=max(1,round((z-a)/(K*60/s['bpm'])));bar=(z-a)/nb;bt=bar/K
        for j in range(nb):
            t=a+j*bar;d=d0+(d1-d0)*j/max(1,nb-1);V=lambda q=1:int(min(127,max(18,30+92*d*q)));ba,ps=A[k%len(A)]
            for i,p,lo,hi,g,pan in s['l']:
                if lo<=d<=hi:pola(p,i,K,t,bt,ba,ps,V,g*(.75+.25*min(1,(d-lo)/.2) if lo else 1),pan,k,d)
            for b,m,l in M[k%len(M)]:
                for i,o,lo,g,_ in s['mm']:
                    if d>=lo:
                        su=i not in PET;nt(i,m+o,t+b*bt-(.05 if su else 0)+rng.uniform(0,.01),l*bt+(.12 if su else .6),V(1.05),g,{'vn':-.3,'hn':.15,'vc':.2,'tb':.25,'tp':.1}.get(i,-.1),[.75,1,.95,.8] if su and l>=2 else None)
            k+=1
    if akhir:
        ba,ps=A[0];t=bagian[-1][1];i0='hp' if any(l[0]=='hp' for l in s['l']) else 'pno'
        for j,m in enumerate([ba+36]+suara(ps,48,5)+suara(ps,72,1)):nt(i0,m,t+.08*j,4.5,64,.75)
        for i,m in(('vc',ba+36),('va',suara(ps,48,2)[1]),('vn',suara(ps,60,3)[2])):nt(i,m,t,3.6,66,.42,0,[1,.7,.15])
def hasil(L,wet=.42):D.L=L;D.n=int(D.S*L);return D.render(list(D.N),wet)
def contoh(nama):
    s=G[nama];bar=s['k']*60/s['bpm'];n=len(s['ak'].split());D.N.clear()
    if bar*n>27:a,b=n//2,n   # lambat: setengah tenang, lalu puncak penuh
    else:a,b=n,n
    t0=.4;sus=[(t0,t0+a*bar,.3,.52),(t0+a*bar,t0+(a+b)*bar,.74,1.0)]
    if (a+b)*bar<36:sus.append((t0+(a+b)*bar,t0+(a+b+n//2)*bar,.5,.32))
    susun(nama,sus);return hasil(sus[-1][1]+5.5)
if __name__=='__main__':
    KOL=os.path.join(D.jalur.AKAR,'hasil','musik');os.makedirs(KOL,exist_ok=True)
    for q in [g for g in G if len(sys.argv)<2 or g[:2] in sys.argv[1:]]:
        b=contoh(q);wavfile.write(os.path.join(KOL,q+'.wav'),D.S,(b.T*32767).astype(np.int16));r=[20*np.log10(np.sqrt((b[:,int(i*D.S*4):int((i+1)*D.S*4)]**2).mean())+1e-6) for i in range(int(D.L/4))];print(q,round(D.L,1),len(D.N),np.round(r).astype(int),flush=True)
