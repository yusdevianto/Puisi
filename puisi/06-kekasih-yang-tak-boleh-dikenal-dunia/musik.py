import sys,os;_d=os.path.dirname(os.path.abspath(__file__));os.chdir(_d);sys.path.insert(1,os.path.join(_d,'..','..','alat','musik'))
import jalur
import koleksi as K,numpy as np
from scipy.io import wavfile
G='05-badai-orkestra-gelap';K.D.N.clear()
SEC=[(.4,14.2,.3,.36),(14.2,24.6,.36,.42),(24.6,37.6,.4,.5),(37.6,47.1,.5,.62),(47.1,65.5,.52,.72),(65.5,73.5,.6,.68),(73.5,95.3,.32,.44),(95.3,114.6,.55,.84),(114.6,130.7,.46,.68),(130.7,141.3,.86,.7),(141.3,156.2,.62,.8),(156.2,165.2,.38,.46),(165.2,173.3,.5,.66),(173.3,196.8,.8,1.0),(196.8,210.2,.32,.42),(210.2,223.8,.46,.66),(223.8,242.5,.7,.95),(242.5,250.5,.36,.46),(250.5,264,.72,.98),(264,279.5,.44,.62),(279.5,289.8,.5,.72),(289.8,294.6,.85,.6)]
K.susun(G,SEC);nt=K.nt
for t in (47.1,130.7,173.3,223.8,250.5,289.8):
    for i in range(16):nt('tm',43,t-1.9+i*.12,.5,34+i*4,.28)
    nt('tm',36,t,3,104,.7)
b=K.hasil(299.0);wavfile.write('mus0.wav',K.D.S,(b.T*32767).astype(np.int16))
print(len(K.D.N),[int(20*np.log10(np.sqrt((b[:,i*8*48000:(i+1)*8*48000]**2).mean())+1e-6)) for i in range(37)])
import subprocess;subprocess.run([jalur.FF,'-v','error','-y','-i','mus0.wav','-af','loudnorm=I=-18:TP=-2:LRA=11','-ar','48000','-c:a','pcm_s16le','musik.wav'],check=True)
