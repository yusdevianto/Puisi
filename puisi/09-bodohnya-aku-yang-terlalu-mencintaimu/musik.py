# Rotasi nomor 4 "Doa" (organ dan oboe, sampel VSCO 2 CE, CC0), disusun mengikuti emosi puisi 10 menit
import sys,os;_d=os.path.dirname(os.path.abspath(__file__));os.chdir(_d);sys.path.insert(1,os.path.join(_d,'..','..','alat','musik'))
import jalur
import koleksi as K,numpy as np
from scipy.io import wavfile
G='06-doa-organ-dan-oboe';K.D.N.clear();END=628.0
# (mulai, akhir, emosi awal, emosi akhir), dalam detik video; puncak di kalimat terkuat
SEC=[(.4,18.6,.3,.4),(18.6,42.6,.36,.5),(42.6,66,.42,.5),(66,92.4,.46,.6),(92.4,105.7,.5,.66),(105.7,125.4,.66,.82),(125.4,155.8,.4,.58),(155.8,176.5,.56,.74),(176.5,191.8,.7,.88),(191.8,226,.46,.6),(226,250.6,.36,.55),(250.6,268.6,.6,.72),(268.6,298.2,.44,.62),(298.2,311.5,.62,.76),(311.5,327.8,.6,.84),(327.8,343.8,.36,.6),(343.8,357.2,.9,.8),(357.2,380.8,.46,.66),(380.8,397.4,.5,.68),(397.4,418.2,.66,.88),(418.2,436.4,.5,.8),(436.4,467.8,.42,.62),(467.8,486.8,.5,.72),(486.8,514.8,.6,.84),(514.8,534.8,.44,.62),(534.8,568,.5,.76),(568,585.8,.6,.72),(585.8,598.6,.5,.68),(598.6,612,.6,.78),(612,621.2,.72,1.0),(621.2,624.4,.9,.6)]
K.susun(G,SEC);nt=K.nt
b=K.hasil(END);wavfile.write('mus0.wav',K.D.S,(b.T*32767).astype(np.int16))
print(len(K.D.N),[int(20*np.log10(np.sqrt((b[:,i*16*48000:(i+1)*16*48000]**2).mean())+1e-6)) for i in range(39)])
import subprocess;subprocess.run([jalur.FF,'-v','error','-y','-i','mus0.wav','-af','loudnorm=I=-18:TP=-2:LRA=11','-ar','48000','-c:a','pcm_s16le','musik.wav'],check=True);print('SELESAI')
