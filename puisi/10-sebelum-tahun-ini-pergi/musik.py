# Rotasi nomor 5 "Fajar" (orkestra semangat, sampel VSCO 2 CE, CC0)
# Disusun mengikuti emosi puisi "Sebelum Tahun Ini Pergi" (dalam detik video, sudah digeser OFF=0.6)
import sys,os;_d=os.path.dirname(os.path.abspath(__file__));os.chdir(_d);sys.path.insert(1,os.path.join(_d,'..','..','alat','musik'))
import jalur
import koleksi as K,numpy as np
from scipy.io import wavfile
G='07-fajar-semangat';K.D.N.clear();END=274.0
# (mulai, akhir, emosi awal, emosi akhir): tenang di malam akhir tahun -> haru di bagian keluarga & kehilangan -> hangat dan megah di tahun baru
SEC=[
 (0.4, 17.1, 0.24, 0.34),   # Malam ini... sampai di ujungnya
 (17.1, 40.0, 0.32, 0.44),  # Awal tahun, janji, mengubah rencana
 (40.0, 56.5, 0.28, 0.40),  # Hari-hari berat, malam sunyi
 (56.5, 71.5, 0.42, 0.58),  # Namun lihatlah... kita masih di sini
 (71.5, 85.9, 0.34, 0.50),  # Doa belum dijawab, pertolongan diam-diam
 (85.9, 100.2, 0.44, 0.58), # Tidak mengambil segalanya, berterima kasih
 (100.2, 119.5, 0.38, 0.52),# Sebelum tahun ini pergi, siapa yang tetap tinggal
 (119.5, 143.9, 0.48, 0.66),# Pasangan, anak-anak, doa orang tua
 (143.9, 161.5, 0.26, 0.38),# Harus kita relakan, nama dalam doa
 (161.5, 184.0, 0.42, 0.60),# Hitung yang masih bisa dipeluk, ditelepon
 (184.0, 218.0, 0.46, 0.64),# Hati lapang, tubuh sehat, rezeki berkah
 (218.0, 236.0, 0.54, 0.70),# Jika tahun depan membawa ujian...
 (236.0, 250.1, 0.60, 0.78),# Selamat tinggal, terima kasih
 (250.1, 270.4, 0.68, 0.90),# Selamat datang, tahun yang baru!
]
K.susun(G,SEC);nt=K.nt
b=K.hasil(END);wavfile.write('mus0.wav',K.D.S,(b.T*32767).astype(np.int16))
print(len(K.D.N),[int(20*np.log10(np.sqrt((b[:,i*16*48000:(i+1)*16*48000]**2).mean())+1e-6)) for i in range(int(END/16))])
import subprocess;subprocess.run([jalur.FF,'-v','error','-y','-i','mus0.wav','-af','loudnorm=I=-18:TP=-2:LRA=11','-ar','48000','-c:a','pcm_s16le','musik.wav'],check=True);print('SELESAI')
