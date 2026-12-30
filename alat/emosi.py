"""Kamus sutradara: kata -> emosi, dan emosi -> ekspresi, gerak, kamera, transisi. Juga kata -> SFX. Dipakai alat/sutradara.py."""
import re
polos=lambda w:re.sub(r'[^a-z-]','',w.lower()).strip('-')
EKSPRESI={'warna':set('tenang senyum tertawa bahagia rindu haru sedih tersedu kecewa cemas kaget marah tekad lelah malu lega damai pejam nangis bicara'.split()),
 'senja':set('tenang senyum bahagia sedih pejam nangis bicara kaget marah damai isak lega rindu cemas lelah takjub malu kecewa terharu bingung tekad pasrah harap tertawa tersedu menahan takut geram sayang'.split())}
LAMA_GERAK={'lompat':1.8,'lutut':2.9,'toleh':2.4,'seka':3.2,'langit':3.0,'bangkit':3.4,'putar':1.6}   # detik pada tempo 1, belum termasuk 'mulai'
_g={'jalan','lari','lawanAngin','berpelukan','babak'}|set(LAMA_GERAK)
GERAK={'warna':_g-{'putar'},'senja':_g|{'rautUbah'}}
def E(warna,senja,gerak,kamera,transisi):return dict(raut=dict(warna=warna.split(),senja=senja.split()),gerak=gerak.split(),kamera=kamera.split(),transisi=transisi.split())
EMOSI={   #        ekspresi Warna              ekspresi Senja                gerak                         kamera                          transisi
 'tenang': E('tenang damai senyum bicara lega','tenang damai senyum bicara lega','jalan babak','WIDE DRIFT JAUH TRACK ATAS','x c'),
 'bahagia':E('bahagia tertawa senyum','bahagia tertawa senyum','lompat lari putar babak','ORBIT TRACK LOW IKUT','y w'),
 'cinta':  E('malu senyum haru damai','sayang malu senyum terharu','berpelukan babak','ORBIT BAHU ATAS FOKUS','h x p'),
 'rindu':  E('rindu pejam haru tenang','rindu pejam terharu menahan','toleh babak','INTIP PANTUL FOKUS PULL MATA','x a'),
 'haru':   E('haru lega senyum pejam','terharu lega sayang pejam','seka berpelukan babak','PUSH DRIFT DETAIL MATA','x p'),
 'sedih':  E('sedih nangis pejam lelah','sedih nangis pasrah menahan','babak seka rautUbah','HIGH PULL JAUH PANTUL CU','x c'),
 'hancur': E('tersedu nangis sedih','tersedu isak menahan','lutut babak rautUbah','DOLLY HIGH DUTCH CU','c g'),
 'sepi':   E('lelah rindu pejam sedih','pasrah lelah rindu menahan','jalan toleh babak','JAUH INTIP WIDE PULL','x g'),
 'kecewa': E('kecewa sedih lelah','kecewa pasrah menahan','toleh babak','OTS PULL HIGH BAHU','c w'),
 'cemas':  E('cemas kaget lelah','cemas takut bingung','babak lawanAngin rautUbah','DUTCH INTIP PUSH','c x'),
 'kaget':  E('kaget cemas','kaget takut bingung','babak rautUbah','DOLLY PUSH CU','c'),
 'marah':  E('marah tekad kecewa','marah geram kecewa','babak lawanAngin rautUbah','DUTCH LOW BAWAH','c w'),
 'lelah':  E('lelah pejam sedih','lelah pasrah pejam','jalan babak','HIGH TILT_DOWN PULL JAUH','x c'),
 'tekad':  E('tekad tenang lega','tekad harap tenang','lawanAngin lari bangkit babak','BAWAH LOW IKUT TILT_UP','w c'),
 'harap':  E('bahagia lega haru senyum','harap takjub lega senyum','bangkit langit babak','NAIK TILT_UP LOW PUSH','y a'),
 'doa':    E('pejam damai haru lega','pejam damai terharu harap','langit babak','TILT_UP ATAS NAIK','a y'),
}
# akar kata (dicocokkan di awal kata, juga setelah imbuhan) : bobot 0 sampai 1
KATA={
 'bahagia':'bahagia:.6 gembira:.6 tertawa:.6 tawa:.5 riang:.6 ceria:.6 senyum:.4 tersenyum:.4 indah:.4 menyenangkan:.5 sorak:.6 menari:.6 bermain:.45 syukur:.5 bersyukur:.5',
 'cinta':'cinta:.55 mencintai:.6 dicintai:.55 kasih:.45 sayang:.5 kekasih:.5 memeluk:.55 pelukan:.55 peluk:.55 mencium:.5 menggenggam:.45 genggam:.45 menikah:.5 jatuh-cinta:.7 romantis:.45',
 'rindu':'rindu:.65 merindukan:.7 kerinduan:.7 kenangan:.5 kenang:.5 mengenang:.55 dahulu:.35 dulu:.35 teringat:.5 ingatan:.45 mengingat:.45 masa-kecil:.45 kembali:.25',
 'haru':'haru:.6 terharu:.65 berharga:.5 berterima:.5 memaafkan:.6 maaf:.5 pulang:.4 menjaga:.35 menemani:.35 mendoakan:.5 pengorbanan:.6 berkorban:.6',
 'sedih':'sedih:.65 kesedihan:.65 menangis:.7 tangis:.65 tangisan:.7 air-mata:.7 luka:.6 terluka:.65 perih:.7 pedih:.7 sakit:.55 menyakitkan:.7 pilu:.7 duka:.7 berduka:.7 nestapa:.7 pergi:.35 meninggalkan:.5 berpisah:.6 perpisahan:.6 penyesalan:.6 menyesal:.6',
 'hancur':'hancur:.85 menghancurkan:.9 runtuh:.85 patah:.75 remuk:.9 kehilangan:.7 mati:.7 kematian:.75 meninggal:.8 tersungkur:.85 binasa:.85 reruntuhan:.7 pemakaman:.8 kubur:.7',
 'sepi':'sepi:.55 sunyi:.5 kesepian:.65 sendiri:.4 sendirian:.55 hampa:.6 kosong:.5 hening:.45 diam:.35 terlelap:.3 asing:.45',
 'kecewa':'kecewa:.6 dikhianati:.75 pengkhianatan:.75 khianat:.75 bohong:.6 kebohongan:.65 dusta:.65 ingkar:.6 berubah:.4 sia-sia:.55 ternyata:.35 naif:.45 bodoh:.5 bodohnya:.55 perempuan-lain:.65 orang-lain:.35',
 'cemas':'cemas:.55 kecemasan:.6 takut:.55 ketakutan:.65 khawatir:.5 kekhawatiran:.55 gelisah:.55 ragu:.45 meragukan:.45 gemetar:.6 gugup:.5 bagaimana-jika:.5 kemungkinan-buruk:.55 panik:.7 gelap:.4 tersesat:.5',
 'kaget':'tiba-tiba:.6 mendadak:.6 terkejut:.65 tersentak:.65 mengejutkan:.65',
 'marah':'marah:.65 kemarahan:.7 benci:.65 kebencian:.7 murka:.8 muak:.7 berteriak:.7 teriak:.65 dendam:.7 kejam:.6',
 'lelah':'lelah:.5 letih:.55 capek:.5 penat:.5 menyerah:.6 beban:.45 tagihan:.4 pasrah:.5',
 'tekad':'bangkit:.65 berjuang:.6 perjuangan:.6 kuperjuangkan:.6 melawan:.65 bertahan:.5 berani:.6 kuat:.45 tegak:.5 melangkah:.45 berjalan:.3 berangkat:.35 akan-tetap:.45 memilih:.35',
 'harap':'harap:.5 harapan:.5 berharap:.5 semoga:.5 impian:.45 mimpi:.4 cahaya:.45 fajar:.5 esok:.4 masa-depan:.4 bertumbuh:.45 mekar:.5 sembuh:.55 bintang:.4 terbit:.45',
 'doa':'doa:.55 berdoa:.6 doakan:.55 tuhan:.55 sujud:.65 surga:.55 ikhlas:.55 mengikhlaskan:.6 takdir:.45 memohon:.5 menengadah:.45',
 'tenang':'tenang:.3 damai:.35 perlahan:.25 pagi:.25 rumah:.25 sederhana:.25 kopi:.25 menyiapkan:.25',
}
_K={}
for e,s in KATA.items():
    for q in s.split():a,b=q.rsplit(':',1);_K[a]=(e,float(b))
SANGKAL={'tidak','tak','tanpa','bukan','belum','jangan','berhenti'};BALIK={'bahagia':'sedih','cinta':'kecewa','harap':'lelah','tenang':'cemas','tekad':'lelah','haru':'kecewa','cemas':'tekad','sedih':'tekad','hancur':'tekad','sepi':'haru','lelah':'tekad','marah':'haru'}
KUATKAN={'sangat','paling','begitu','terlalu','sungguh','betapa','seluruh','semua','selamanya','paling'}
def akar(w):
    if w in _K:return _K[w]
    b=re.sub(r'(nya|ku|mu|kah|lah|pun)$','',w)
    if b in _K:return _K[b]
    return _K.get(re.sub(r'^(ku|kau)','',b))
def baca_emosi(kata):
    """-> (emosi atau None, kekuatan 0-1, nomor kata terpenting atau None)"""
    W=[polos(k) for k in kata];P={};top=(0,None)
    for i,w in enumerate(W):
        dua=w+'-'+W[i+1] if i+1<len(W) else '';r=_K.get(dua) or akar(w)
        if not r:continue
        e,b=r
        if any(q in SANGKAL for q in W[max(0,i-2):i]) and e in BALIK:e=BALIK[e];b*=.85
        if b>top[0]:top=(b,i)
        P[e]=P.get(e,0)+b
    if not P:return None,0,None
    e=max(P,key=P.get);k=max(top[0],min(.95,P[e]*.75))+.07*any(q in KUATKAN for q in W)+(.05 if kata and kata[-1][-1:] in'!?' else 0)
    return e,min(.95,k),top[1]
# kata -> suara latar (tempat dan cuaca) dan efek sekali bunyi (benda atau tindakan). Regex dicocokkan ke kata utuh.
LATAR=[(r'gerimis|rintik','gerimis'),(r'hujan','hujan'),(r'badai|petir|topan','badai'),(r'ombak|laut|lautan|pantai|samudra|samudera','ombak'),(r'sungai|muara|arus','sungai'),
 (r'angin|semilir','angin'),(r'jangkrik|malam|malam-malam|tengah-malam','jangkrik'),(r'pagi|pagi-pagi|fajar|subuh|kicau|kicauan','burung-pagi'),(r'sawah|kodok|katak','kodok'),
 (r'kota|jalanan|kemacetan|trotoar','kota'),(r'kafe|warung|restoran|kedai','kafe'),(r'pasar|keramaian|stasiun|terminal|bandara|kerumunan','keramaian'),(r'kereta|gerbong','kereta-dalam'),
 (r'perapian|unggun|api','api-unggun'),(r'sekolah|halaman-sekolah|taman|kanak-kanak','anak-bermain'),(r'bintang|semesta|galaksi|langit-malam','bintang'),(r'tenggelam|menenggelamkan','bawah-air')]
SEKALI=[(r'pintu','pintu-buka'),(r'mengetuk|ketukan|diketuk','ketuk-pintu'),(r'(me)?nutup|tertutup|ditutup','pintu-tutup'),(r'kunci|mengunci','kunci'),(r'jam|detik|menunggu|berdetak','detak-jam'),
 (r'surat|halaman|lembar|lembaran|buku|membaca','buka-halaman'),(r'menulis|kutulis|ditulis|tulisan|pena|tinta','menulis'),(r'merobek|robek|sobek','robek-kertas'),
 (r'pesan|pesanmu|pesan-pesan|notifikasi','notifikasi'),(r'telepon|menelepon|panggilan','telepon-berdering'),(r'ponsel|gawai','ponsel-getar'),(r'mengetik|laptop','mengetik'),
 (r'foto|potret|memotret','kamera'),(r'gelas|cangkir','denting-gelas'),(r'kopi|teh','aduk-gelas'),(r'sarapan|piring|makan|meja-makan','piring'),(r'menuang|menuangkan','tuang-air'),(r'memasak|menggoreng','menggoreng'),
 (r'pecah|retak|retakan|berkeping|berkeping-keping','kaca-pecah'),(r'langkah|langkahku|langkahnya|melangkah|berjalan','langkah'),(r'berlari|lari|mengejar|kejar','lari'),(r'napas|bernapas|nafas','napas'),
 (r'lelah|letih|menghela','hela-napas'),(r'jantung|jantungku|berdebar|debar|detak','jantung'),(r'menangis|tangis|tangisan|terisak|isak','isak'),(r'tertawa|tawa','tawa-kecil'),(r'anak-anak|anak-anaknya','tawa-anak'),
 (r'bayi','bayi-menangis'),(r'guntur|petir|halilintar','guntur'),(r'menetes|tetes|air-mata','tetes-air'),(r'burung|sayap|terbang','sayap-burung'),(r'daun|dedaunan|gugur','daun-kering'),
 (r'mobil|kendaraan','mobil-lewat'),(r'sepeda','sepeda'),(r'pesawat','pesawat'),(r'kapal|berlayar|pelabuhan','kapal'),(r'lonceng','lonceng'),(r'koper|berkemas','resleting'),(r'uang|gaji|tagihan|koin','koin'),
 (r'lilin|menyalakan','korek-api'),(r'mimpi|bermimpi','mimpi'),(r'kenangan|teringat','gema-balik'),(r'bintang|kunang-kunang','kilau'),(r'kucing','kucing'),(r'anjing','anjing'),(r'kembang-api','kembang-api')]
def sfx_dari_kata(W):
    """W: kata yang sudah dipolos -> ([suara latar], [(efek, kata)])"""
    L=[];S=[];dua=[a+'-'+b for a,b in zip(W,W[1:])]
    for pola,n in LATAR:
        if any(re.fullmatch(pola+'(nya|ku|mu)?' if '|' not in pola else f'(?:{pola})(nya|ku|mu)?',w) for w in W+dua) and n not in L:L.append(n)
    for pola,n in SEKALI:
        for i,w in enumerate(W):
            if n=='pintu-tutup' and set(W[i+1:i+2])&{'mata','telinga','diri','luka','hati'}:continue   # kiasan, bukan pintu
            if re.fullmatch(f'(?:{pola})(nya|ku|mu)?',w) and not any(q in SANGKAL for q in W[max(0,i-1):i]):S.append((n,w));break
    return L,S
