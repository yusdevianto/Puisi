"""Waktu tiap kata: naskah + rekaman -> kata.json. Semua diproses di komputer ini, rekaman tidak diunggah.
Pakai: python alat/teks/waktu_kata.py 08
Perlu: rekaman (lihat "rekaman" di video.json) dan naskah.txt di folder puisi. Baris '***' = pergantian bait.
Kalau naskah.txt belum ada, teks hasil pendengaran ditulis ke naskah-kasar.txt untuk dirapikan, lalu jalankan lagi.
Judul yang tidak dibacakan jangan ditulis di naskah.txt. Pertama kali dijalankan akan mengunduh model suara (sekitar 1,5 GB)."""
import json,re,difflib,os,sys,glob,subprocess,tempfile
D=os.path.dirname(os.path.abspath(__file__));sys.path.insert(1,os.path.join(D,'..','musik'))
import jalur
from sej import parse,segs
x=sys.argv[1];c=[x] if os.path.exists(os.path.join(x,'video.json')) else glob.glob(os.path.join(jalur.AKAR,'puisi',x+'*'))
assert len(c)==1,('folder puisi tidak ditemukan',x,c)
os.chdir(c[0]);R=json.load(open('video.json',encoding='utf-8'))['rekaman']
vo16=os.path.join(tempfile.mkdtemp(),'vo16.wav')
subprocess.run([jalur.FF,'-v','error','-y','-i',R,'-ac','1','-ar','16000','-c:a','pcm_s16le',vo16],check=True)
if not os.path.exists('asr.json') or '--ulang' in sys.argv:
    os.environ.setdefault('HF_HUB_DISABLE_XET','1')   # unduhan model sering macet lewat Xet
    from faster_whisper import WhisperModel
    from scipy.io import wavfile
    import numpy as np
    m=WhisperModel(os.environ.get('MODEL_SUARA','medium'),device='cpu',compute_type='int8',cpu_threads=min(8,os.cpu_count() or 4),download_root=os.path.join(D,'model'))
    au=wavfile.read(vo16)[1].astype(np.float32)/32768
    s,_=m.transcribe(au,language='id',word_timestamps=True,beam_size=4,condition_on_previous_text=False)
    o=[];teks=[]
    for q in s:
        print(f'{q.start:.2f}-{q.end:.2f}',q.text,flush=True);teks.append(q.text.strip())
        o+=[[w.word.strip(),round(w.start,2),round(w.end,2),round(w.probability,2)] for w in q.words]
    json.dump(o,open('asr.json','w',encoding='utf-8'),ensure_ascii=False)
    if not os.path.exists('naskah.txt'):open('naskah-kasar.txt','w',encoding='utf-8').write('\n'.join(teks)+'\n')
if not os.path.exists('naskah.txt'):sys.exit('Belum ada naskah.txt. Rapikan naskah-kasar.txt, simpan sebagai naskah.txt, lalu jalankan lagi.')
W=parse(open('naskah.txt',encoding='utf-8').read());A=json.load(open('asr.json',encoding='utf-8'))
n=lambda s:re.sub('[^a-z]','',s.lower())
ca=[];ta=[]
for w,a,b,_ in A:
    s=n(w)
    for i,ch in enumerate(s):ca.append(ch);ta.append((a+(b-a)*i/len(s),a+(b-a)*(i+1)/len(s)))
cs=[];ow=[]
for k,(w,_) in enumerate(W):
    for ch in n(w):cs.append(ch);ow.append(k)
T=[[None,None] for _ in W]
for i,j,l in difflib.SequenceMatcher(None,''.join(cs),''.join(ca),autojunk=False).get_matching_blocks():
    for q in range(l):
        k=ow[i+q];a,b=ta[j+q]
        if T[k][0] is None:T[k][0]=a
        T[k][1]=b
S,d=segs(vo16)
print('kosong',[W[k][0] for k in range(len(W)) if T[k][0] is None],'beda',''.join(cs)==''.join(ca))
def inn(x):return any(a<=x<=b for a,b in S)
for k,(a,b) in enumerate(T):
    # awal yang jatuh di jeda -> awal frasa berikutnya; akhir di jeda -> akhir frasa sebelumnya
    if not inn(a+.04):
        nx=[s for s,_ in S if s>a];
        if nx and nx[0]<b:a=nx[0]
    if not inn(b-.04):
        pv=[e for _,e in S if e<b]
        if pv and pv[-1]>a:b=pv[-1]
    T[k]=[round(a,2),round(max(b,a+.12),2)]
for k in range(1,len(T)):
    if T[k][0]<T[k-1][1]:T[k-1][1]=T[k][0]
json.dump([[w,b,*t] for (w,b),t in zip(W,T)],open('kata.json','w',encoding='utf-8'))
ln='';st=None
for (w,b),t in zip(W,T):
    st=st if st is not None else t[0];ln+=w+' '
    if b:print(f'{st:.2f}-{t[1]:.2f}',ln,'|'*b);ln='';st=None
print([(round(a,2),round(b,2)) for a,b in S])
