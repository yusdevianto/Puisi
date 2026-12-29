import sys,os;_d=os.path.dirname(os.path.abspath(__file__));os.chdir(_d);sys.path.insert(1,os.path.join(_d,'..','..','alat','musik'))
import jalur
import dram as D,numpy as np
from scipy.io import wavfile
D.L=332.0;D.n=int(D.S*D.L);nt=D.nt;rng=np.random.default_rng(8)
CH=dict(D.CH);CH.update(Bbd=(26,[53,58,62,65,70]),EbG=(31,[51,55,58,63,67]),Abm=(32,[51,56,60,63,68]),Gm=(31,[50,55,58,62,67]),Csus=(36,[48,55,60,65,67]))
CH.pop('D0',None)
# (awal, akhir, akor, intensitas awal, akhir, ostinato)
SEC=[(1.6,32.9,['Cm','Ab','Eb','Bb'],.3,.4),(32.9,46.95,['Fm','Ab','Cm','G'],.45,.78),(46.95,68.0,['Cm','Bb','Ab','G'],.85,.55),(68.0,95.0,['Ab','Eb','Fm','Cm'],.38,.45),(95.0,103.4,['Fm','G'],.5,.35),
(103.4,130.7,['Cm','Ab','Fm','G'],.6,.72),(130.7,143.8,['Ab','Eb','Fm','G'],.32,.5),(143.8,171.9,['Cm','Ab','Eb','Bb'],.78,1.0),(171.9,196.2,['Eb','Bb','Cm','Ab'],.32,.48),(196.2,217.7,['Ab','Eb','Bb','Cm'],.55,.72),
(217.7,246.7,['Eb','Bb','Ab','Bb'],.42,.7),(246.7,264.9,['Cm','Ab','Fm','G'],.85,1.0),(264.9,286.2,['Cm','Ab','Fm','G'],.28,.5),(286.2,303.5,['Cm','Bb','Ab','Bb'],.78,.9),(303.5,328.0,['Eb','Bb','Cm','Ab','Eb','Bb'],.72,1.0)]
SC=[60,62,63,65,67,68,70]
MOT=[[(0,3,2),(2,4,1),(3,3,1)],[(0,2,1.5),(1.5,3,.5),(2,4,2)],[(0,4,3),(3,3,1)],[(0,3,1),(1,2,1),(2,1,2)],[(.5,4,1.5),(2,3,1),(3,2,1)],[(0,4,4)]]
q=0;tot=0
for si,(a,z,ch,d0,d1) in enumerate(SEC):
    nb=max(1,round((z-a)/3.95));bar=(z-a)/nb;bt=bar/4
    for k in range(nb):
        t=a+k*bar;d=d0+(d1-d0)*k/max(1,nb-1);ba,m=CH[ch[k%len(ch)]];V=lambda g=1:int(min(127,28+92*d*g));big=d>.58;h=lambda:rng.uniform(0,.012)
        nt('pno',ba+(12 if ba<33 and not big else 0),t,bar,V(.95),.95)
        if big:nt('pno',ba+12,t,bar,V(.9),.8)
        pat=[(i*.25,[1,2,3,2,4,2,3,2][i%8]) for i in range(16)] if d>.74 else [(i*.5,[1,2,3,4,3,2,3,4][i]) for i in range(8)] if d>.44 else [(0,2),(1,3),(1.5,4),(2,3),(3,2),(3.5,3)] if d>.34 else [(1,2),(2,3),(3,4)]
        for p_,i in pat:nt('pno',m[i],t+p_*bt+h(),bar-p_*bt,V(.6 if p_%1 else .72)+int(rng.integers(-4,5)),.6)
        if d>.34:
            g=.3+.5*cl if (cl:=min(1,max(0,(d-.34)/.4))) else .3;sw=[.6,1,.9]
            nt('vc',max(36,ba+12 if ba<36 else ba),t,bar,V(),g,.35,sw);nt('va',m[1],t,bar,V(),g*.8,.1,sw);nt('va',m[2],t,bar,V(),g*.8,.15,sw);nt('vn',m[3],t,bar,V(),g*.72,-.35,sw)
            if big:nt('vn',m[4]+(12 if d>.8 else 0),t,bar,V(),g*.68,-.4,sw)
        if d>.3 or k%2==0:
            for b_,i,l in MOT[(k*3+si*2)%6]:
                x=m[i]+12;nt('pno',x,t+b_*bt+.012,l*bt+.8,V(1.0),.9)
                if d>.72:nt('pno',x+12,t+b_*bt+.014,l*bt+.8,V(.78),.45)
                if d>.6:nt('vn',x,t+b_*bt-.05,l*bt+.1,V(),.55,-.3)
                elif si in(5,8,12) and k%2:nt('sv',x,t+b_*bt-.05,l*bt+.1,V(.9),.5,-.2)
        tot+=1
    # pukulan & gulungan menuju puncak
    if d0>.7:nt('tm',36 if ch[0]!='Eb' else 39,a,3,118,.95)
    if si+1<len(SEC) and SEC[si+1][3]>.7:
        for i in range(16):nt('tm',43,z-2*bt+i*bt/8,.5,38+i*5,.32)
        nt('tr',48,z-bar,bar,105,.45,.3,[.2,.6,1.3]);nt('tr',55,z-bar,bar,105,.35,.3,[.2,.6,1.3])
for i,x in enumerate([27,39,51,55,58,63,67,70,75]):nt('pno',x,328.0+.07*i,4,62,.8)
for i,x in(('vc',39),('va',55),('va',58),('vn',63),('vn',67)):nt(i,x,328,2.6,70,.4,0,[1,.7,.2])
print('birama',tot,'nada',len(D.N));b=D.render(list(D.N),.45);wavfile.write('musik.wav',D.S,(b.T*32767).astype(np.int16))
r=[20*np.log10(np.sqrt((b[:,int(i*D.S*8):int((i+1)*D.S*8)]**2).mean())+1e-6) for i in range(41)];print(np.round(r).astype(int))
