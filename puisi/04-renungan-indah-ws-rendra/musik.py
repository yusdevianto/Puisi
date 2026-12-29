import sys,os;_d=os.path.dirname(os.path.abspath(__file__));os.chdir(_d);sys.path.insert(1,os.path.join(_d,'..','..','alat','musik'))
import jalur
import koleksi as K,numpy as np
from scipy.io import wavfile
G='02-surat-terakhir-cello-dan-piano';K.D.N.clear()
# (mulai, akhir, emosi awal, emosi akhir) mengikuti narasi
SEC=[(.3,17.0,.28,.36),(17.0,41.7,.4,.6),(41.7,54.1,.34,.46),(54.1,69.0,.48,.62),(69.0,82.4,.64,.8),(82.4,97.4,.84,.98),(97.4,112.5,.34,.52),(112.5,122.0,.7,.86),(122.0,138.7,.4,.62),(138.7,153.6,.66,.82),(153.6,162.7,.24,.5),(162.7,171.0,.9,1.0)]
K.susun(G,SEC);nt=K.nt
for t in (82.4,112.5,162.7):
    for i in range(14):nt('tm',40,t-1.9+i*.135,.5,32+i*4,.26)
    nt('tm',45,t,3,92,.55)
b=K.hasil(177.0);wavfile.write('musik.wav',K.D.S,(b.T*32767).astype(np.int16))
print(len(K.D.N),[int(20*np.log10(np.sqrt((b[:,i*8*48000:(i+1)*8*48000]**2).mean())+1e-6)) for i in range(22)])
