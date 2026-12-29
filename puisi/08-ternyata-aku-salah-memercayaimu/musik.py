# Piano 7 "Prelude Duka" (Bach BWV 853, Carlos Gardels, domain publik): disambung sekali di titik yang nadanya sama
import sys,os;_d=os.path.dirname(os.path.abspath(__file__));os.chdir(_d);sys.path.insert(1,os.path.join(_d,'..','..','alat','musik'))
import jalur
import subprocess,numpy as np
from scipy.io import wavfile
SR=48000;END=281.0
x=np.frombuffer(subprocess.run([jalur.FF,'-v','error','-i',os.path.join(jalur.AKAR,'musik','piano-sedih','07-Prelude-Duka-Bach.mp3'),'-ac','2','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,np.float32).reshape(-1,2).astype(float)
m=x.mean(1);e=np.where(np.abs(m)>.003)[0];end=e[-1];st=max(0,e[0]-4800)
def tepat(A,B):
    a=int(A*SR);w=SR;r=int(.05*SR);p=int(B*SR)-r;ref=m[a:a+w:4];q=m[p:p+w+2*r:4]
    cc=np.correlate(q,ref,'valid')/np.sqrt(np.convolve(q**2,np.ones(len(ref)),'valid')*(ref**2).sum());j=int(cc.argmax());print(A,(p+j*4)/SR,cc[j]);return a,p+j*4
a,b=tepat(200.0,129.12)
n=int(.35*SR);t=np.linspace(0,1,n)[:,None]
y=np.r_[x[st:a],x[a:a+n]*np.cos(t*np.pi/2)+x[b:b+n]*np.sin(t*np.pi/2),x[b+n:end]]
print('sambungan di',(a-st)/SR,'panjang',len(y)/SR);wavfile.write('mus0.wav',SR,y.astype(np.float32));k=len(y)/SR/(END-.8);print('tempo',k)
subprocess.run([jalur.FF,'-v','error','-y','-i','mus0.wav','-af',f'atempo={k:.5f},acompressor=threshold=-30dB:ratio=1.8:attack=60:release=900:knee=6,loudnorm=I=-18:TP=-2:LRA=9,aresample=48000,apad=whole_dur={END}','-t',str(END),'-c:a','pcm_s16le','musik.wav'])
z=wavfile.read('musik.wav')[1]/32768;print([int(20*np.log10(np.sqrt((z[i*10*SR:(i+1)*10*SR]**2).mean())+1e-6)) for i in range(28)])
