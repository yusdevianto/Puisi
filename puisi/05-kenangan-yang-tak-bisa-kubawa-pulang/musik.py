# Piano 2 "Untuk Ivanka" (Ondrosik, CC0) disambung di titik yang musiknya sama (mirip 0,974)
import sys,os;_d=os.path.dirname(os.path.abspath(__file__));os.chdir(_d);sys.path.insert(1,os.path.join(_d,'..','..','alat','musik'))
import jalur
import subprocess,numpy as np
from scipy.io import wavfile
SR=48000
rd=lambda f,*a:np.frombuffer(subprocess.run([jalur.FF,'-v','error','-i',f,*a,'-ac','2','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,np.float32).reshape(-1,2).astype(float)
x=rd(jalur.IVANKA)
m=x.mean(1);best=None;w=int(1.0*SR);r=int(.15*SR)   # cari titik sambung terbaik: gelombang paling serupa
for L0,lo,hi in((77.28,127,136),(95.94,124,133)):
    for A in np.arange(lo,hi,.1):
        ref=m[int(A*SR):int(A*SR)+w:8];p=int((A-L0)*SR)-r;q=m[p:p+w+2*r:8]
        cc=np.correlate(q,ref,'valid')/np.sqrt(np.convolve(q**2,np.ones(len(ref)),'valid')*(ref**2).sum());j=int(np.argmax(cc))
        if best is None or cc[j]>best[0]:best=(cc[j],A,(p+j*8)/SR)
    print(L0,best)
_,A,B=best;o=0
a=int(A*SR);b=int(B*SR)+o;n=int(.35*SR);t=np.linspace(0,1,n)[:,None]
cr=x[a:a+n]*np.cos(t*np.pi/2)+x[b:b+n]*np.sin(t*np.pi/2)
y=np.r_[x[:a],cr,x[b+n:]]
e=np.where(np.abs(y).max(1)>.003)[0];y=y[max(0,e[0]-4800):e[-1]];print('panjang',len(y)/SR)
wavfile.write('mus0.wav',SR,y.astype(np.float32))
k=len(y)/SR/289.6;print('tempo',k)
subprocess.run([jalur.FF,'-v','error','-y','-i','mus0.wav','-af',f'atempo={k:.5f},acompressor=threshold=-30dB:ratio=1.8:attack=60:release=900:knee=6,loudnorm=I=-18:TP=-2:LRA=9,aresample=48000,apad=whole_dur=291','-c:a','pcm_s16le','musik.wav'])
z=wavfile.read('musik.wav')[1]/32768;print([int(20*np.log10(np.sqrt((z[i*10*SR:(i+1)*10*SR]**2).mean())+1e-6)) for i in range(29)])
