import sys,os;_d=os.path.dirname(os.path.abspath(__file__));os.chdir(_d);sys.path.insert(1,os.path.join(_d,'..','..','alat','musik'))
import jalur
import koleksi as K,numpy as np
from scipy.io import wavfile
G='01-embun-harpa-dan-flute';K.D.N.clear()
# (mulai, akhir, emosi awal, emosi akhir) mengikuti narasi
SEC=[(.8,16.9,.3,.36),(16.9,43.05,.38,.6),(43.05,63.55,.36,.5),(63.55,85.8,.42,.66),(85.8,99.2,.6,.82),(99.2,116.05,.4,.52),(116.05,136.0,.5,.4),(136.0,152.5,.55,.74),(152.5,176.0,.84,.98),(176.0,188.85,.34,.42),(188.85,206.0,.55,.86),(206.0,229.6,.36,.55),(229.6,245.9,.62,.74),(245.9,265.4,.36,.52),(265.4,289.0,.66,.92),(289.0,304.4,.32,.45),(304.4,316.2,.6,.72),(316.2,325.9,.34,.4),(325.9,336.6,.6,.72),(336.6,348.0,.86,1.0),(348.0,353.3,.5,.36)]
K.susun(G,SEC);nt=K.nt
# gulungan timpani lembut dan harpa menyapu menuju puncak
for t in (152.5,265.4,336.6,188.85):
    for i in range(14):nt('tm',45,t-1.9+i*.135,.5,34+i*4,.26)
    nt('tm',38,t,3,96,.6)
    for i,m in enumerate(K.suara([2,5,9],50,12)):nt('hp',m,t-1.0+i*.085,2,56+i*4,.6)
b=K.hasil(359.0);wavfile.write('musik.wav',K.D.S,(b.T*32767).astype(np.int16))
print(len(K.D.N),[int(20*np.log10(np.sqrt((b[:,i*8*48000:(i+1)*8*48000]**2).mean())+1e-6)) for i in range(44)])
