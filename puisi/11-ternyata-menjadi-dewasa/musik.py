# Rotasi nomor 1 "Surat Terakhir" (cello dan piano, sampel VSCO 2 CE, CC0)
# Disusun mengikuti emosi puisi "Ternyata Menjadi Dewasa Tidak Seindah yang Kubayangkan" (22:48, OFF=0.6)
import sys,os;_d=os.path.dirname(os.path.abspath(__file__));os.chdir(_d);sys.path.insert(1,os.path.join(_d,'..','..','alat','musik'))
import jalur
import koleksi as K,numpy as np
from scipy.io import wavfile
G='02-surat-terakhir-cello-dan-piano';K.D.N.clear();END=1373.0
# (mulai, akhir, emosi awal, emosi akhir) dalam detik video
SEC=[
 (0.4, 95, 0.24, 0.36),     # Dahulu mengira dewasa = kemerdekaan, gunung
 (95, 195, 0.34, 0.48),     # Gerbang vs lorong, gaji, tagihan
 (195, 320, 0.38, 0.56),    # Lelah pikiran, pertanyaan tanpa suara, "tidak apa-apa"
 (320, 460, 0.32, 0.62),    # Ayah, ibu, manusia yang pernah muda, rumah
 (460, 585, 0.36, 0.52),    # Persahabatan, sepeda sore, foto rindu
 (585, 710, 0.40, 0.58),    # Membandingkan hidup, timbangan, jendela tetangga
 (710, 825, 0.38, 0.56),    # Perubahan diri, kacamata kedewasaan
 (825, 945, 0.42, 0.62),    # Arti pulang, sehat, cukup, kopi hangat
 (945, 1065, 0.46, 0.66),   # Menemui diri kecil, sungai waktu
 (1065, 1190, 0.44, 0.68),  # Halaman baru, berjalan tanpa memusuhi, bukan pulau
 (1190, 1295, 0.50, 0.72),  # Merindukan masa kecil, ironi manusia
 (1295, 1368.7, 0.54, 0.80),# Wahai waktu, penutup bahagia
]
K.susun(G,SEC);nt=K.nt
b=K.hasil(END);wavfile.write('mus0.wav',K.D.S,(b.T*32767).astype(np.int16))
print(len(K.D.N),[int(20*np.log10(np.sqrt((b[:,i*60*48000:(i+1)*60*48000]**2).mean())+1e-6)) for i in range(int(END/60))])
import subprocess;subprocess.run([jalur.FF,'-v','error','-y','-i','mus0.wav','-af','loudnorm=I=-18:TP=-2:LRA=11','-ar','48000','-c:a','pcm_s16le','musik.wav'],check=True);print('SELESAI')
