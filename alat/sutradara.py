"""MESIN SUTRADARA. Menyelaraskan emosi, gambar, ekspresi, gerak, kamera, transisi, musik, dan SFX satu puisi (12 ke atas).
Panduan: panduan/sutradara.md. Dijalankan lewat npm run sutradara -- <nomor> [susun|periksa|suara|status].
  susun    membaca kata.json, menulis rancangan pertama ke rencana.py (Z, PUNCAK, MUSIK, END)
  periksa  dijalankan juga oleh rencana.py sendiri: semua aturan wajib, lalu menulis arahan.json
  suara    membuat musik.wav dan sfx.wav dari arahan.json
"""
import json,os,re,sys,glob,random,subprocess
D=os.path.dirname(os.path.abspath(__file__));AKAR=os.path.dirname(D);sys.path.insert(1,D)
for _s in(sys.stdout,sys.stderr):
    try:_s.reconfigure(encoding='utf-8')
    except Exception:pass
import kamera,kedalaman
from emosi import EMOSI,EKSPRESI,GERAK,LAMA_GERAK,baca_emosi,sfx_dari_kata,polos
SFX=json.load(open(os.path.join(AKAR,'sfx','daftar.json'),encoding='utf-8'))
DEKAT=kamera.DEKAT
# Giliran musik (panduan/musik.md). Nama -> (jenis, sumber)
MUSIK={'Embun':('susun','01-embun-harpa-dan-flute'),'Badai':('susun','05-badai-orkestra-gelap'),
 'Nocturne Perpisahan':('lagu','01-Nocturne-Perpisahan.mp3'),'Untuk Ivanka':('lagu','02-Untuk-Ivanka-asli.mp3'),'Nocturne Malam Kelabu':('lagu','03-Nocturne-Malam-Kelabu.mp3'),
 'Waltz Kenangan':('lagu','04-Waltz-Kenangan.mp3'),'Nocturne Badai Hati':('lagu','05-Nocturne-Badai-Hati.mp3'),'Pengakuan Sebelum Tidur':('lagu','06-Pengakuan-Sebelum-Tidur.mp3'),'Prelude Duka':('lagu','07-Prelude-Duka-Bach.mp3'),
 'Surat Terakhir':('susun','02-surat-terakhir-cello-dan-piano'),'Doa':('susun','06-doa-organ-dan-oboe'),'Fajar':('susun','07-fajar-semangat')}
TANPA='-'   # raut/gerak '-' = gambar tanpa tokoh

def folder(x):
    c=[x] if os.path.exists(os.path.join(x,'video.json')) else glob.glob(os.path.join(AKAR,'puisi',x+'-*'))
    if len(c)!=1:sys.exit(f'Folder puisi "{x}" tidak ditemukan')
    return os.path.abspath(c[0])
def giliran():
    m=re.search(r'giliran \d+ dari \d+, ([^*(]+)\*\*',open(os.path.join(AKAR,'panduan','riwayat.md'),encoding='utf-8').read())
    n=m.group(1).strip() if m else ''
    return n if n in MUSIK else 'Embun'

# ---------- 1. potong naskah menjadi gambar ----------
def potong(K,OFF,maks=6.9,ideal=4.6):
    """Titik potong terbaik (DP): di jeda, tidak di tengah frasa, 2 sampai 7 detik. K: [kata, jeda, mulai, selesai]."""
    n=len(K);HARGA={0:9,1:1.6,2:.7,3:.3,4:0,5:-.4}
    def awal(i):   # gambar mulai sedikit sebelum kata pertama
        if i==0:return -OFF
        g=max(0,K[i][2]-K[i-1][3]);return K[i][2]-min(.35,g*.6)
    B=[1e18]*(n+1);A=[0]*(n+1);B[0]=0
    for j in range(1,n+1):
        ak=awal(j) if j<n else K[-1][3]+1.5
        for i in range(j-1,-1,-1):
            L=ak-awal(i)
            if L>maks and i<j-1:break
            h=((L-ideal)/2)**2+(6*(2-L) if L<2 else 0)+(60 if L>maks else 0)
            if j<n:h+=HARGA[K[j-1][1]]-min(1.2,max(0,K[j][2]-K[j-1][3]))*1.2
            h+=sum(1.4 for q in range(i,j-1) if K[q][1]>=4)     # jangan mencampur dua kalimat
            if B[i]+h<B[j]:B[j]=B[i]+h;A[j]=i
    C=[];j=n
    while j:C.append((A[j],j));j=A[j]
    return [(round(max(0,awal(i)) if i else 0,2),i,j) for i,j in reversed(C)]
def teks_caption(W,penting):
    """Beri *sorotan* pada satu kata dan pecah menjadi paling banyak dua caption."""
    t=[('*'+w+'*' if i==penting else w) for i,(w,_) in enumerate(W)]
    if not W:return '',0
    if len(W)<6:return ' '.join(t),1
    c=min(range(2,len(W)-1),key=lambda i:abs(i-len(W)/2)-(3 if W[i-1][1]>=2 else 1.5 if W[i-1][1]==1 else 0))
    return ' '.join(t[:c])+' / '+' '.join(t[c:]),2

# ---------- 2. rancangan pertama ----------
def susun(x):
    d=folder(x);V=json.load(open(os.path.join(d,'video.json'),encoding='utf-8'));sj=V.get('gaya')=='senja';OFF=V['campur']['geser']
    p=os.path.join(d,'rencana.py');src=open(p,encoding='utf-8').read()
    if 'arahkan(' not in src:sys.exit('rencana.py ini bentuk lama (puisi 01 sampai 11). Mesin sutradara hanya untuk puisi baru.')
    if not re.search(r"^\(0,'contoh'",src,re.M) and '--ulang' not in sys.argv:sys.exit('rencana.py sudah berisi. Tambahkan --ulang untuk merancang ulang dari awal (isi lama disimpan di rencana-lama.py).')
    f=os.path.join(d,'kata.json')
    if not os.path.exists(f):sys.exit('kata.json belum ada. Jalankan dulu: python alat/teks/waktu_kata.py '+os.path.basename(d)[:2])
    K=json.load(open(f,encoding='utf-8'));R=random.Random(os.path.basename(d));P=potong(K,OFF);n=len(P)
    # emosi per kalimat lalu per gambar
    kal=[];s=0
    for i,k in enumerate(K):
        if k[1]>=4 or i==len(K)-1:kal.append((s,i+1));s=i+1
    EK=[None]*len(K);lalu=('tenang',.3)
    for a,b in kal:
        e,q,_=baca_emosi([k[0] for k in K[a:b]]);lalu=(e,q) if e else (lalu[0],max(.25,lalu[1]*.85))
        for i in range(a,b):EK[i]=lalu
    G=[]
    for t,i,j in P:
        kata=[k[0] for k in K[i:j]];e,q,ip=baca_emosi(kata)
        if not e:e,q=EK[(i+j)//2];q*=.9
        else:q=(q*2+EK[(i+j)//2][1])/3
        posisi=(i/len(K));q=max(.15,min(.9,q*.8+.18*posisi))    # puisi menguat ke akhir
        if ip is None:ip=max(range(len(kata)),key=lambda w:len(polos(kata[w])))
        G.append(dict(t=t,i=i,j=j,emosi=e,kuat=q,kata=kata,ip=ip,lama=0))
    akhir=round(K[-1][3]+OFF+5,1)
    if akhir-OFF-G[-1]['t']>6.9:   # gambar penutup tanpa caption
        G.append(dict(G[-1],t=round(K[-1][3]+.9,2),i=len(K),j=len(K),kata=['penutup'],ip=0,kuat=G[-1]['kuat']*.7))
    for a,b in zip(G,G[1:]+[dict(t=akhir-OFF)]):a['lama']=b['t']-a['t']
    G[0]['lama']+=OFF
    # puncak: gambar terkuat, berjauhan, satu tiap sekitar 60 detik
    puncak=[]
    for g in sorted(G,key=lambda g:-g['kuat']-(.12 if g['lama']>4 else 0)):
        if len(puncak)<max(1,min(5,round(akhir/60))) and all(abs(g['t']-q['t'])>25 for q in puncak) and g['lama']>2:puncak.append(g);g['kuat']=max(g['kuat'],.86)
    # nama adegan, ekspresi, gerak
    pakai=set();raut_l=None;hit={};ger={};gl=[]
    gaya='senja' if sj else 'warna'
    for m,g in enumerate(G):
        nm=re.sub(r'[^a-z]','',polos(g['kata'][g['ip']]))[:14] or 'gambar';b=nm;c=2
        while nm in pakai or nm=='contoh':nm=b+str(c);c+=1
        pakai.add(nm);g['nama']=nm
        cal=[r for r in EMOSI[g['emosi']]['raut'][gaya] if r!=raut_l] ;r=min(cal,key=lambda r:(hit.get(r,0),R.random()));hit[r]=hit.get(r,0)+1;raut_l=g['raut']=r
    ubah=[]
    for m,g in enumerate(G):
        g['gerak']='diam'
        cal=[z for z in EMOSI[g['emosi']]['gerak'] if z in GERAK[gaya] and LAMA_GERAK.get(z,0)+.5<g['lama'] and (z not in LAMA_GERAK or ger.get(z,0)<2) and z not in gl[-4:]]
        if cal and (m%2==0 or g in puncak) and g['lama']>=2.4:z=min(cal,key=lambda z:(ger.get(z,0),R.random()));g['gerak']=z;ger[z]=ger.get(z,0)+1;gl.append(z)
        else:gl.append(None)
    butuh=-(-n//3)-sum(g['gerak']!='diam' for g in G)
    for g in G:   # tambah gerak bebas (babak) bila kurang dari sepertiga
        if butuh>0 and g['gerak']=='diam' and g['lama']>=2.2:g['gerak']='babak';butuh-=1
    kurang=[z for z in('jalan','babak','rautUbah' if sj else 'lawanAngin','toleh','seka','langit') if z not in {g['gerak'] for g in G}]
    for g in sorted(G,key=lambda g:-g['lama']):
        if len({q['gerak'] for q in G}-{'diam'})>=min(5,n//4) or not kurang:break
        if (g['gerak']=='babak' or g['gerak']=='diam') and LAMA_GERAK.get(kurang[0],0)+.5<g['lama']:g['gerak']=kurang.pop(0)
    kamera_untuk(G,puncak,R)
    # transisi
    tl='g';UM=['x','w','c','x','o','n' if sj else 'k','x','a']
    for m,g in enumerate(G):
        if g.get('tr'):pass
        elif m==0:g['tr']='g'
        elif K[g['i']-1][1]==5:g['tr']='g' if tl!='g' else 'x'
        else:
            c=[q for q in EMOSI[g['emosi']]['transisi']+[UM[m%len(UM)]] if q!=tl];g['tr']=R.choice(c)
        tl=g['tr']
    kedalaman.pasang_depan(G,puncak)
    # SFX
    pasang_sfx(G,puncak,K)
    # caption
    S1=(['A','BB','KI','A','KA','BB'] if sj else ['ML','MR','BL','TR','TL','BR']);S2=(['KI BB','A BB','KA BB'] if sj else ['TLs LL','TRs RR','ML MR']);B=[]
    for m,g in enumerate(G):
        cap,c=teks_caption([(k[0],k[1]) for k in K[g['i']:g['j']]],g['ip'])
        dek=g['kam'].split(',')[0] in DEKAT;pos='' if not c else (('BB' if m%2 else 'A') if sj else 'B' if m%2 else 'T') if dek and c==1 else ('A BB' if sj else 'T B') if dek else (S1[m%6] if c==1 else S2[m%3])
        pt='' if not c else 'T B' if c==2 else 'TB'[m%2]
        A=dict(emosi=g['emosi'],kuat=round(g['kuat'],2),raut=g['raut'],gerak=g['gerak'],sfx=g['sfx'],depan=g['depan'],gambar='')
        B.append(repr((g['t'],g['nama'],g['kam'],g['tr'],960,pos,pt,cap,A))+',')
    mus=V.get('musik') or giliran();mus=mus if mus in MUSIK else giliran()
    a=src.index('\nPUNCAK=');z=src.index('\nZ=[\n');zz=src.index('\n]\n',z)
    new=src[:a]+'\nPUNCAK='+repr([g['nama'] for g in sorted(puncak,key=lambda g:g['t'])])+'   # kalimat terkuat; wajib gambar dekat\nMUSIK='+repr(mus)+'\nZ=[\n'+'\n'.join(B)+src[zz:]
    new=re.sub(r'^END=.*$',f'END={akhir}',new,flags=re.M)
    if '--ulang' in sys.argv:open(os.path.join(d,'rencana-lama.py'),'w',encoding='utf-8',newline='\n').write(src)
    open(p,'w',encoding='utf-8',newline='\n').write(new)
    print(f'Rancangan pertama: {n} gambar, {akhir:.0f} detik, musik {mus}. Emosi: '+', '.join(f'{e} {sum(g["emosi"]==e for g in G)}' for e in dict.fromkeys(g['emosi'] for g in G)))
    print('Ini baru rancangan mesin. Baca naskahnya, betulkan emosi/puncak/SFX yang meleset, isi "gambar" tiap baris, lalu jalankan rencana.py.')
    r=subprocess.run([sys.executable,p]);return r.returncode

def kamera_untuk(G,puncak,R):
    n=len(G);hit={};K=[]
    butuhA=['JAUH','BAWAH','INTIP','ATAS','MATA','PANTUL','BAHU'];butuhG=['FOKUS','NAIK','IKUT','TEMBUS']
    for m,g in enumerate(G):
        pk=g in puncak;c=(['TIGA'] if g['lama']>=4.2 else [])+['DETAIL','CU','ECU'] if pk else list(EMOSI[g['emosi']]['kamera'])
        if not pk:
            c+=['DRIFT','ORBIT','PUSH','PULL','TRACK','LOW','HIGH','TILT_UP','TILT_DOWN','WIDE']
            if g['gerak'] in('jalan','lari','lawanAngin'):c=['IKUT','TRACK']+c
        sisa=[q for q in butuhA+butuhG if not hit.get(q)]
        def nilai(q):return 2.2*hit.get(q,0)+c.index(q)*.35-(1.6 if q in sisa else 0)+R.random()*.8
        c=[q for q in dict.fromkeys(c) if not K or q!=K[-1]]
        if m==n-1 or G[m+1] in puncak or g['lama']<3:c=[q for q in c if q!='TEMBUS']
        if g['lama']<4:c=[q for q in c if q!='TIGA']
        q=min(c,key=nilai);K.append(q);hit[q]=hit.get(q,0)+1
    # penuhi jumlah minimal angle dan gerakan
    for daftar,perlu in((kamera.ANGLE,min(6,n//4)),({'FOKUS','NAIK','IKUT','TEMBUS','TIGA'},min(4,n//6))):
        for q in sorted(daftar-set(K),key=lambda q:R.random()):
            if len(set(K)&daftar)>=perlu:break
            for m in sorted(range(1,n-1),key=lambda m:(-hit[K[m]],R.random())):
                if G[m] in puncak or q in(K[m-1],K[m+1]) or (K[m] in kamera.ANGLE|kamera.GERAK and hit[K[m]]<2) or (q=='TIGA' and G[m]['lama']<4) or (q=='TEMBUS' and (G[m]['lama']<3 or G[m+1] in puncak)):continue
                hit[K[m]]-=1;K[m]=q;hit[q]=hit.get(q,0)+1;break
    for m,(g,q) in enumerate(zip(G,K)):
        g['kam']=q
        if q=='TEMBUS' and m+1<n:G[m+1]['tr']='t'
    beda=[m for m in range(2,n-1) if not G[m].get('tr') and {G[m-1]['emosi'],G[m]['emosi']}&{'bahagia','cinta','harap'} and {G[m-1]['emosi'],G[m]['emosi']}&{'sedih','hancur','kecewa','marah'} and G[m-1]['kam']!='TEMBUS']
    for m in beda[:3:2]:G[m]['tr']='s'

def pasang_sfx(G,puncak,K):
    """Suasana mengikuti tempat, efek sekali bunyi mengikuti kata, efek sinematik hanya di puncak. Sedikit tetapi tepat."""
    lat=None;umur=0;akhir={};lalu=-9;pk=-1;kosong=0
    SUASANA={'sepi':'udara','rindu':'angin','cemas':'gemuruh','doa':'bintang','harap':'bintang'}   # bila kalimatnya tidak menyebut tempat
    for m,g in enumerate(G):
        L=[];W=[polos(k) for k in g['kata']];ls,sekali=sfx_dari_kata(W)
        ls=[q for q in ls if q in SFX]
        if ls:lat=ls[0];umur=0
        elif lat:
            umur+=1
            if umur>3 or K[g['i']-1][1]==5:lat=None
        if not lat and g['t']-kosong>18 and g['emosi'] in SUASANA:lat=SUASANA[g['emosi']];umur=2
        if lat:L.append(lat);kosong=g['t']
        if g in puncak:
            if m and G[m-1]['lama']>3.6 and g['emosi'] in('hancur','kaget','marah','kecewa'):G[m-1]['sfx'].append('naik@-3*0.7')
            pk+=1;L.append((['dentum@0','runtuh@0'][pk%2]) if g['emosi']=='hancur' else 'dentum@0' if g['emosi'] in('kaget','marah') else 'dentum-lembut@0' if g['emosi'] in('kecewa','sedih','cemas','sepi','lelah') else 'cahaya@0');lalu=g['t']
        else:
            for q,w in sekali:
                if q in SFX and g['t']-lalu>=9 and g['t']-akhir.get(q,-99)>25:L.append(f'{q}@{w}');akhir[q]=lalu=g['t'];break
            else:
                b={'s':'desir-cepat','t':'masuk'}.get(g.get('tr'))
                if b:L.append(b+'@-0.3')
                elif g['emosi']=='cemas' and g['t']-akhir.get('jantung',-99)>45 and g['t']-lalu>=9:L.append('jantung@0.3');akhir['jantung']=lalu=g['t']
        g['sfx']=L

# ---------- 3. pemeriksaan ----------
def urai(s):
    """'pintu-tutup@menutup*0.7' -> (nama, tempat, volume). Tempat: kata, detik dari awal gambar (minus = dari akhir gambar), atau kosong."""
    m=re.fullmatch(r'([a-z0-9-]+?)(?:@([^*]+))?(?:\*([\d.]+))?',s.strip())
    if not m:raise ValueError(s)
    return m.group(1),m.group(2),float(m.group(3) or 1)
def waktu_sfx(q,t0,t1,kata):
    """Detik video tempat efek mulai. '-0.3' sebelum awal gambar bila efek transisi (desir, masuk); selain itu minus dihitung dari akhir gambar."""
    nm,w,v=urai(q)
    if w is None:return t0+.05
    if re.fullmatch(r'[-+]?[\d.]+',w):
        a=float(w)
        if a<0:return (t0+a) if SFX[nm]['kelompok']=='transisi' else t1+a
        return t0+a
    c=[a for k,a,_ in kata if polos(k)==polos(w)] or [a for k,a,_ in kata if polos(k).startswith(polos(w))]
    if not c:raise LookupError(w)
    return c[0]
def periksa(d,Z,PUNCAK,MUSIK_,OFF,END,K):
    S=[];C=[];n=len(Z);gaya=json.load(open('video.json',encoding='utf-8')).get('gaya','warna');T=[z[0]+(OFF if i else 0) for i,z in enumerate(Z)]+[END];O=[];wi=0;penuh=n>=8
    for i,z in enumerate(Z):
        a=z[8] if len(z)>8 else {};nw=len(z[7].replace(' / ',' ').split());kata=[(k[0],k[2]+OFF,k[3]+OFF) for k in K[wi:wi+nw]];wi+=nw;t0,t1=T[i],T[i+1]
        e=a.get('emosi');r=a.get('raut',TANPA);g=a.get('gerak','diam')
        if penuh:
            if e not in EMOSI:S.append(f"'{z[1]}': emosi '{e}' tidak dikenal. Pilihan: {', '.join(EMOSI)}")
            if r!=TANPA and r not in EKSPRESI[gaya]:S.append(f"'{z[1]}': raut '{r}' tidak ada di gaya {gaya}")
            if g not in GERAK[gaya]|{'diam',TANPA}:S.append(f"'{z[1]}': gerak '{g}' tidak ada di gaya {gaya}")
            if LAMA_GERAK.get(g,0)>t1-t0:S.append(f"'{z[1]}': gerak {g} perlu {LAMA_GERAK[g]} detik, gambarnya {t1-t0:.1f} detik")
            if t1-t0>7.05 and i<n-1:S.append(f"'{z[1]}': {t1-t0:.1f} detik, maksimal 7")
            if not a.get('gambar'):C.append(z[1])
        X=[]
        for q in a.get('sfx',[]):
            try:
                nm,_,v=urai(q)
                if nm not in SFX:S.append(f"'{z[1]}': SFX '{nm}' tidak ada (daftar: panduan/sfx.md)");continue
                lat=SFX[nm]['jenis']=='latar';X.append(dict(nama=nm,t=round(t0 if lat else max(0,waktu_sfx(q,t0,t1,kata)),2),vol=v,latar=lat))
            except LookupError as x:S.append(f"'{z[1]}': SFX {q}: kata '{x}' tidak ada di gambar ini")
            except ValueError:S.append(f"'{z[1]}': penulisan SFX salah: {q}")
        O.append(dict(t0=round(t0,2),t1=round(t1,2),adegan=z[1],emosi=e,kuat=a.get('kuat',.3),raut=r,gerak=g,kamera=z[2] if isinstance(z[2],str) else '',transisi=z[3],cahaya=kedalaman.cahaya(z) or [],depan=a.get('depan',TANPA),puncak=z[1] in PUNCAK,sfx=X,teks=z[7]))
    if MUSIK_ not in MUSIK:S.append(f"MUSIK '{MUSIK_}' tidak dikenal. Pilihan: {', '.join(MUSIK)}")
    if penuh:
        B=[o for o in O if o['raut']!=TANPA];m=len(B);A=len({o['raut'] for o in B});p=min(10,max(2,m//2))
        if A<p:S.append(f'ekspresi baru {A} jenis, minimal {p}')
        for x,y in zip(O,O[1:]):
            if x['raut']==y['raut']!=TANPA:S.append(f"'{x['adegan']}' dan '{y['adegan']}' berturut-turut berwajah {x['raut']}")
        J=[o for o in B if o['gerak'] not in('diam',TANPA)];p=-(-m//3)
        if len(J)<p:S.append(f'gambar bertokoh yang bergerak baru {len(J)} dari {m}, minimal {p}')
        p=min(5,m//4);jenis={o['gerak'] for o in J}
        if len(jenis)<p:S.append(f'jenis gerak baru {len(jenis)}, minimal {p}')
        for g in jenis&set(LAMA_GERAK):
            c=sum(o['gerak']==g for o in J)
            if c>2:S.append(f'gerak siap pakai {g} dipakai {c} kali, paling banyak 2 (susun sendiri dengan babak)')
        S+=periksa_sfx(O)+kedalaman.periksa(O)
    return S,C,O
def periksa_sfx(O):
    S=[];E=sorted(((q['t'],q['nama'],o) for o in O for q in o['sfx'] if not q['latar']),key=lambda e:e[:2]);dur=O[-1]['t1']
    for o in O:
        l=[q for q in o['sfx'] if q['latar']]
        if len(l)>2:S.append(f"'{o['adegan']}': suara latar paling banyak 2 sekaligus")
        if len(o['sfx'])-len(l)>3:S.append(f"'{o['adegan']}': efek sekali bunyi paling banyak 3 dalam satu gambar")
    p=sum(SFX[n]['kelompok'] not in('transisi',) for _,n,_ in E)
    if p>max(4,dur/10):S.append(f'efek sekali bunyi {p} buah, terlalu ramai untuk {dur:.0f} detik (paling banyak {int(max(4,dur/10))}). Sisakan yang paling berarti')
    for (a,n,o),(b,m,q) in zip(E,E[1:]):
        if n==m and b-a<8 and SFX[n]['kelompok']!='langkah':S.append(f"SFX {n} berulang dalam {b-a:.1f} detik ('{o['adegan']}', '{q['adegan']}')")
    t=[o for o in O if o['sfx']]
    if len(O)>=12 and not E:S.append('belum ada satu pun efek sekali bunyi: pasang di kata yang benda atau tindakannya terdengar')
    if len(O)>=12 and len(t)<len(O)*.2:S.append(f'SFX baru ada di {len(t)} dari {len(O)} gambar, minimal seperlima')
    return S
def arahkan(Z,PUNCAK,MUSIK_,OFF,END,K):
    """Dipanggil di akhir rencana.py."""
    kamera.laporkan(Z,PUNCAK);S,C,O=periksa('.',Z,PUNCAK,MUSIK_,OFF,END,K)
    if S:raise SystemExit('SUTRADARA: perbaiki rencana.py:\n- '+'\n- '.join(S))
    json.dump(dict(musik=MUSIK_,OFF=OFF,END=END,gambar=O),open('arahan.json','w',encoding='utf-8',newline='\n'),ensure_ascii=False,indent=1)
    f=lambda k:len({o[k] for o in O}-{TANPA,'diam'});e=[q for o in O for q in o['sfx']]
    print(f"Sutradara: {f('raut')} ekspresi, {f('gerak')} jenis gerak, {len({q['nama'] for q in e})} jenis SFX ({sum(not q['latar'] for q in e)} efek), musik {MUSIK_}")
    if C and len(O)>=8:print(f'Belum ada gagasan gambar ("gambar" masih kosong) di {len(C)} baris:',', '.join(C[:8]),'...' if len(C)>8 else '')

# ---------- 4. status: apa yang kurang ----------
def adegan_kode(d):
    """nama adegan -> kodenya, dari d1.js dst."""
    H={}
    for f in sorted(glob.glob(os.path.join(d,'d[0-9]*.js'))):
        s=open(f,encoding='utf-8').read();M=list(re.finditer(r'^\s*([A-Za-z_]\w*)\s*:\s*(?:o|\(\)|_|\(o\))\s*=>|^\s*([A-Za-z_]\w*)\s*\((?:o)?\)\s*\{',s,re.M))
        for a,b in zip(M,M[1:]+[None]):H[a.group(1) or a.group(2)]=s[a.start():b.start() if b else len(s)]
    return H
def status(x):
    d=folder(x);no=os.path.basename(d)[:2];ada=lambda f:os.path.exists(os.path.join(d,f));V=json.load(open(os.path.join(d,'video.json'),encoding='utf-8'))
    print(os.path.basename(d),'| gaya',V.get('gaya','warna'));L=[]
    def baris(ok,t,lanjut=''):
        print((' [x] ' if ok else ' [ ] ')+t);ok or L.append(lanjut)
    baris(ada('naskah.txt'),'naskah.txt',f'tulis naskah ke {os.path.relpath(d,AKAR)}/naskah.txt')
    baris(ada('kata.json'),'waktu tiap kata',f'python alat/teks/waktu_kata.py {no}')
    r=open(os.path.join(d,'rencana.py'),encoding='utf-8').read()
    if 'arahkan(' not in r:print('Puisi bentuk lama (01 sampai 11): tidak memakai mesin sutradara.');return
    isi=not re.search(r"^\(0,'contoh'",r,re.M);baris(isi,'rancangan sutradara',f'npm run sutradara -- {no} susun')
    A=json.load(open(os.path.join(d,'arahan.json'),encoding='utf-8')) if ada('arahan.json') and isi else None
    baru=A and os.path.getmtime(os.path.join(d,'arahan.json'))>=os.path.getmtime(os.path.join(d,'rencana.py'))-1
    baris(bool(baru),'rencana.py lulus semua aturan',f'python {os.path.relpath(d,AKAR)}/rencana.py')
    if A:
        H=adegan_kode(d);U={}
        for o in A['gambar']:U.setdefault(o['adegan'],o)
        kos=[k for k in U if k not in H];baris(not kos,f'adegan digambar: {len(U)-len(kos)} dari {len(U)}'+(' (belum: '+', '.join(kos[:10])+(' ...' if len(kos)>10 else '')+')' if kos else ''),'gambar adegan yang belum ada di d1.js dan seterusnya')
        beda=[f"{k}: arahan {q} '{o[q]}' tidak ada di kodenya" for k,o in U.items() if k in H for q in('raut','gerak') if o[q] not in(TANPA,'diam') and not re.search(r'\b'+o[q]+r'\b',H[k]) and not (q=='raut' and o['gerak'] in LAMA_GERAK)]
        beda+=[f"{k}: arahan depan '{o['depan']}' belum digambar ({kedalaman.DEPAN[o['depan']]})" for k,o in U.items() if k in H and o.get('depan',TANPA)!=TANPA and not re.search(kedalaman.DEPAN[o['depan']]+r'|\bDEPAN\b|diSudut',H[k])]
        baris(not beda,'gambar sesuai arahan'+(':\n       '+'\n       '.join(beda[:12]) if beda else ''),'samakan adegan dengan arahannya, atau ubah arahannya di rencana.py')
    for f,t in(('musik.wav','musik'),('sfx.wav','SFX')):
        ok=ada(f) and (not ada('arahan.json') or os.path.getmtime(os.path.join(d,f))>=os.path.getmtime(os.path.join(d,'arahan.json')));baris(ok,t,f'npm run sutradara -- {no} suara')
    A_=[h['id'] for h in V['video'] if not ada(h['audio'])];baris(not A_,'audio campuran'+(f" (belum: {', '.join(A_)})" if A_ else ''),f'isi "video" di video.json, lalu npm run campur -- {no}')
    print('Berikutnya:',L[0] if L else f'npm run lembar -- {no} landscape dan potret, lalu npm run render -- {no}')
def suara(x):
    d=folder(x);py=sys.executable
    if not os.path.exists(os.path.join(d,'arahan.json')):sys.exit('arahan.json belum ada. Jalankan rencana.py dulu.')
    for f in([] if '--sfx' in sys.argv else [os.path.join(D,'musik','otomatis.py')])+[os.path.join(D,'sfx','susun_sfx.py')]:
        if subprocess.run([py,f,d]).returncode:sys.exit(1)
if __name__=='__main__':
    a=[q for q in sys.argv[1:] if q[:2]!='--']
    if not a:sys.exit(__doc__)
    k=a[1] if len(a)>1 else 'status'
    if k=='susun':sys.exit(susun(a[0]))
    elif k=='periksa':sys.exit(subprocess.run([sys.executable,os.path.join(folder(a[0]),'rencana.py')]).returncode)
    elif k=='suara':suara(a[0])
    elif k=='status':status(a[0])
    else:sys.exit(__doc__)
