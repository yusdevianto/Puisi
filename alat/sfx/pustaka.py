"""Perpustakaan SFX: membaca sfx/daftar.json, memuat dan menyimpan suara. Dipakai sinematik.py, susun_sfx.py, dan sutradara.py."""
import json,os,sys,subprocess,io
_d=os.path.dirname(os.path.abspath(__file__));sys.path.insert(1,os.path.join(_d,'..','musik'))
import jalur,numpy as np
S=48000;DIR=os.path.join(jalur.AKAR,'sfx');DAFTAR=os.path.join(DIR,'daftar.json')
def daftar():
    return json.load(open(DAFTAR,encoding='utf-8')) if os.path.exists(DAFTAR) else {}
def muat(f):
    q=subprocess.run([jalur.FF,'-v','error','-i',f,'-ac','2','-ar',str(S),'-f','f32le','-'],capture_output=True,check=True).stdout
    return np.frombuffer(q,np.float32).reshape(-1,2).T.astype(float)
def keras(x):
    """Kekerasan sesaat tertinggi (jendela 0,4 detik, saringan K seperti LUFS)."""
    from scipy.signal import sosfilt
    K=np.array([[1.53512485958697,-2.69169618940638,1.19839281085285,1,-1.69065929318241,.73248077421585],[1,-2,1,1,-1.99004745483398,.99007225036621]])
    y=(sosfilt(K,x)**2).sum(0);n=int(.4*S);y=np.pad(y,(0,max(0,n-len(y))));c=np.r_[0,np.cumsum(y)];w=(c[n:]-c[:-n])/n
    return -.691+10*np.log10(w.max()+1e-12),-.691+10*np.log10(w.mean()+1e-12)
def simpan(folder,nama,x,target,info):
    """Samakan kekerasan (latar: rata-rata, sekali: puncak sesaat), batasi puncak, simpan mp3 dan catat di daftar.json."""
    lat=info['jenis']=='latar';g=10**((target-keras(x)[1 if lat else 0])/20);x=x*g;p=np.abs(x).max()
    if p>.8:x=np.tanh(x/p*1.2)/np.tanh(1.2)*.8 if p<1.6 else x/p*.8
    f=os.path.join(DIR,folder,nama+'.mp3');os.makedirs(os.path.dirname(f),exist_ok=True)
    subprocess.run([jalur.FF,'-v','error','-y','-f','f32le','-ar',str(S),'-ac','2','-i','-','-c:a','libmp3lame','-b:a','160k','-map_metadata','-1','-fflags','+bitexact',f],input=x.T.astype(np.float32).tobytes(),check=True)
    D=daftar();D[nama]=dict(file=f'{folder}/{nama}.mp3',lama=round(x.shape[1]/S,2),**info)
    open(DAFTAR,'w',encoding='utf-8',newline='\n').write('{\n'+',\n'.join(json.dumps(k)+': '+json.dumps(D[k],ensure_ascii=False) for k in sorted(D))+'\n}\n')
