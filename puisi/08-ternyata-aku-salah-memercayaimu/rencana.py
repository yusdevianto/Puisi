import os;os.chdir(os.path.dirname(os.path.abspath(__file__)))
import json
K=json.load(open('kata.json',encoding='utf-8'))
P=dict(TL=[450,230,720,-3],TR=[1480,230,720,3],ML=[340,480,520,-3],MR=[1600,500,520,3],BL=[480,965,820,-2],BR=[1440,965,820,2],T=[960,130,1300,0],B=[960,985,1450,0],LL=[330,800,520,-3],RR=[1600,800,520,3])
P['XR']=[1650,480,440,3];P['XL']=[290,480,440,-3];P['BW']=[660,985,1150,-1];P['MLw']=[400,470,640,-3];P['LLw']=[390,830,640,-3];P['TLs']=[340,240,520,-4];P['TRs']=[1600,240,520,4]
P['MX']=[375,470,670,-3];P['MY']=[1560,500,640,3];P['LX']=[375,810,670,-3]
# mulai, adegan, kamera, transisi, fokus potret, posisi landscape, posisi potret, kalimat ('/' = caption baru, *kata* = sorotan)
# OFF = jeda pembuka (detik); samakan dengan "geser" di video.json. Waktu di Z memakai waktu rekaman asli (belum digeser).
OFF=0.6
P.update(A=[960,170,1500,-1],BB=[960,930,1560,-1],KI=[400,330,640,-3],KA=[1530,330,640,3],KIb=[400,860,660,-3],KAb=[1530,860,660,3],KIt=[380,560,620,-3],KAt=[1545,560,620,3])
Z=[
(0,'atapsenja',[960,560,1.0,960,600,1.12],'g',960,'KI BB','T B','Dulu, / aku pernah *mengira* bahwa menemukanmu'),
(5.17,'bintang',[960,600,1.12,960,540,1.0],'y',960,'BB','B','adalah *keberuntungan* terbesar dalam hidupku.'),
(8.3,'janji',[900,560,1.0,1020,580,1.12],'n',980,'KI','T','Kamu datang membawa *janji,*'),
(11.2,'masadepan',[960,620,1.14,960,540,1.0],'x',960,'A','T','berbicara tentang *masa depan,*'),
(13.85,'rumahkecil',[960,540,1.0,960,640,1.14],'x',960,'KI','T','tentang rumah *kecil,*'),
(15.8,'haritua',[960,640,1.12,960,580,1.0],'x',960,'A','T','tentang *hari tua,*'),
(17.6,'berdua',[960,640,1.0,960,560,1.12],'p',960,'KI KAt','T B','dan tentang *dua orang* / yang akan saling *menemani* sampai akhir usia.'),
(21.75,'percaya',[960,560,1.0,960,500,1.12],'x',960,'KIb','B','Aku *percaya.*'),
(23.45,'taksempurna',[960,560,1.0,1000,560,1.12],'w',960,'KIt','T','Bukan karena kamu *sempurna,*'),
(25.8,'rajut',[960,640,1.12,980,600,1.0],'x',990,'KIt','T','tetapi karena aku *mencintaimu.*'),
(28.15,'dalam',[960,460,1.0,960,600,1.12],'n',960,'BB','T','Dan ketika seseorang sudah terlalu *dalam* mencintai,'),
(32.75,'tutupmata',[960,560,1.0,960,620,1.12],'x',960,'KI KAb','T B','terkadang ia memilih *menutup mata* / dari hal-hal yang sebenarnya terlihat jelas.'),
(37.7,'membela',[960,540,1.12,960,560,1.0],'g',960,'A','T','Aku *membelamu* ketika orang lain meragukanmu.'),
(40.95,'sibuk',[1020,600,1.12,940,580,1.0],'w',980,'KI','T','Aku memaklumi *kesibukanmu*'),
(43.3,'jampasir',[960,540,1.0,960,620,1.12],'x',960,'KIt','B','ketika *waktumu* untukku semakin berkurang.'),
(46.05,'alasan',[960,640,1.0,960,680,1.12],'n',960,'KI','T','Aku selalu mencari *alasan*'),
(48.52,'pulanglarut',[900,600,1.0,1060,580,1.12],'g',960,'KAt','B','setiap kali kamu *pulang* terlambat,'),
(50.7,'taktrbalas',[960,540,1.0,960,560,1.14],'x',960,'KAb','B','setiap kali *pesanmu* tak terbalas,'),
(52.95,'sikapberubah',[900,640,1.0,1020,620,1.1],'x',960,'A BB','T B','dan setiap kali *sikapmu* berubah / tanpa alasan yang jelas.'),
(56.7,'menyalahkan',[1000,560,1.12,960,540,1.0],'g',960,'KIt','B','Aku bahkan pernah *menyalahkan* diriku sendiri,'),
(59.7,'kurang',[960,600,1.0,960,660,1.12],'x',960,'KIt KIb','T T','mengira mungkin aku kurang *perhatian,* / kurang *pengertian,*'),
(64.55,'takmenarik',[1040,620,1.12,960,580,1.0],'x',970,'KAt','T','atau tidak lagi cukup *menarik* untuk dicintai.'),
(67.55,'sampaiakhir',[900,580,1.0,1080,560,1.16],'g',985,'KIt KIb','T B','Sampai akhirnya, / aku mengetahui *sesuatu*'),
(71.22,'hancur',[960,540,1.0,960,540,1.1],'c',960,'BB','B','yang *menghancurkan* semua keyakinanku.'),
(74.2,'perempuanlain',[960,520,1.0,960,560,1.14],'g',968,'KI BB','T B','Ternyata ada *perempuan lain* / yang mendapatkan *perhatianmu*'),
(78.55,'menunggumu',[960,600,1.12,980,560,1.0],'x',985,'KIt','B','ketika aku sedang *menunggumu.*'),
(80.75,'mendengar',[960,640,1.0,960,620,1.12],'x',968,'KI KAb','T B','Ada seseorang / yang *mendengar* cerita-ceritamu,'),
(84.0,'memohon',[920,620,1.0,1020,600,1.12],'w',985,'KI KAb','T B','sementara aku harus *memohon* / hanya untuk mendapatkan sedikit *waktumu.*'),
(88.08,'duri',[960,560,1.12,960,480,1.0],'g',960,'KIt','B','Dan yang paling *menyakitkan,*'),
(90.7,'menjaga',[960,600,1.0,1020,620,1.12],'x',950,'A','T','selama ini aku sibuk *menjaga* hubungan kita,'),
(94.9,'bukucerita',[960,640,1.14,960,560,1.0],'n',960,'KI BB','T B','sementara kamu *diam-diam* / membangun cerita dengan *orang lain.*'),
(99.2,'tanyalaut',[960,540,1.0,960,600,1.12],'x',960,'KI KAt','T B','*Tahukah* kamu, / apa yang paling menyakitkan dari *pengkhianatan?*'),
(104.8,'siluettirai',[1000,440,1.12,960,540,1.0],'g',970,'KIt KIb','T B','Bukan hanya *mengetahui* / bahwa kamu *mencintai* orang lain.'),
(109.3,'tulus',[960,580,1.0,980,620,1.14],'x',975,'KI BB','T B','Tetapi menyadari bahwa / selama ini aku begitu *tulus* mempercayaimu,'),
(115.95,'topeng',[960,600,1.12,1000,580,1.0],'g',1010,'KIt KIb','T B','sementara kamu begitu *pandai* / menyembunyikan *kebohongan.*'),
(120.55,'ingatsemua',[960,520,1.0,960,480,1.12],'x',960,'KIb','B','Aku *mengingat* semuanya.'),
(122.8,'hapus',[960,540,1.0,960,560,1.12],'z',960,'KIt','B','Percakapan yang tiba-tiba kamu *hapus.*'),
(125.8,'takmasukakal',[960,600,1.12,960,560,1.0],'x',950,'KIt','B','*Alasan* yang tidak pernah masuk akal.'),
(128.5,'tatapan',[900,540,1.0,1020,540,1.1],'x',990,'KAb','B','*Tatapan* yang tak lagi sama.'),
(130.95,'bersalah',[960,620,1.12,960,560,1.0],'g',960,'KI KIb','T B','Dan caramu membuatku merasa *bersalah* / setiap kali aku mencoba *bertanya.*'),
(136.8,'curiga',[900,600,1.0,1000,620,1.12],'g',930,'A','T','Ternyata bukan aku yang terlalu banyak *curiga.*'),
(140.7,'melukisbohong',[900,540,1.0,960,560,1.12],'x',950,'KAt KAb','T B','Hanya saja, / kamu terlalu pandai membuat *kebohongan*'),
(145.05,'kenyataan',[960,540,1.12,960,540,1.0],'z',960,'BB','B','terlihat seperti *kenyataan.*'),
(147.2,'menangis',[1000,640,1.0,1000,680,1.14],'g',985,'KI','T','Aku pernah *menangis* karena takut kehilanganmu.'),
(150.35,'maaf',[900,640,1.0,1040,660,1.12],'x',925,'KI KIt','T T','Pernah meminta *maaf* / meskipun tidak tahu kesalahanku.'),
(154.2,'takcukup',[960,700,1.14,960,540,1.0],'x',960,'KIt KAt','T B','Bahkan pernah merasa / bahwa mungkin aku memang *tidak cukup* baik untukmu.'),
(160.55,'utuh',[960,600,1.0,980,640,1.14],'x',960,'A KI KAt','T T B','Padahal, / selama ini akulah / yang berusaha membuat hubungan ini tetap *utuh.*'),
(165.8,'menyedihkan',[960,460,1.0,960,520,1.12],'x',960,'KIb','B','Betapa *menyedihkannya…*'),
(167.8,'bayangair',[960,640,1.12,960,600,1.0],'n',960,'KI KAt','T B','Ketika seseorang yang *dikhianati* / justru merasa dirinya tidak cukup *pantas* untuk dicintai.'),
(174.55,'berhenti',[960,560,1.0,960,560,1.14],'g',985,'KI KIt','T B','Hari ini, / aku ingin *berhenti.*'),
(179.1,'masihada',[960,600,1.0,960,680,1.12],'x',960,'KIt','T','Bukan karena *perasaanku* sudah hilang,'),
(182.25,'perahu',[900,600,1.0,1020,620,1.12],'x',950,'KI KAb','T B','tetapi karena aku mulai *mengerti* / bahwa cinta saja tidak cukup'),
(187.54,'jembatan',[960,560,1.12,960,540,1.0],'w',960,'BB','B','untuk *mempertahankan* sebuah hubungan.'),
(190.2,'memaafkan',[960,600,1.0,960,480,1.1],'n',960,'KIt','B','Aku bisa *memaafkanmu,*'),
(192.5,'vasretak',[900,600,1.0,1000,620,1.12],'x',950,'KAt KAb','T B','tetapi aku tidak bisa memaksa diriku / untuk kembali *percaya* seolah tidak pernah terjadi apa-apa.'),
(198.7,'lukasembuh',[960,480,1.0,960,520,1.14],'x',965,'KIt','B','Sebab *luka* mungkin bisa sembuh,'),
(201.2,'ingatan',[900,640,1.0,1000,680,1.12],'x',970,'KI KIt','T B','tetapi *ingatan* tentang siapa yang membuatnya / tidak selalu bisa *dilupakan.*'),
(206.9,'pergi',[900,600,1.0,1020,620,1.1],'p',1030,'KAt','T','Aku tidak *pergi* untuk membuatmu menyesal.'),
(210.4,'terlalulama',[960,620,1.0,940,640,1.12],'g',890,'KAb','B','Aku pergi karena sudah terlalu *lama*'),
(213.06,'terluka',[960,560,1.12,960,580,1.0],'x',960,'KI KAt','T B','memaksakan diri *bertahan* / di tempat yang justru membuatku *terluka.*'),
(217.85,'mengingatku',[960,620,1.0,1000,660,1.12],'g',960,'KI','T','Dan jika suatu hari nanti kamu *mengingatku,*'),
(221.9,'perempuanyakin',[960,580,1.12,960,540,1.0],'y',960,'KI KAt','T B','ingatlah bahwa aku pernah menjadi *perempuan* / yang begitu *yakin*'),
(226.0,'tempatterbaik',[960,600,1.0,940,640,1.12],'x',955,'KI KIt','T B','bahwa kamulah tempat *terbaik* / untuk menghabiskan sisa *hidupku.*'),
(230.2,'dituntun',[900,620,1.0,1020,600,1.1],'n',965,'KI BB','T B','Aku pernah *mempercayaimu* / lebih dari aku mempercayai *diriku* sendiri.'),
(235.55,'payungmu',[960,540,1.0,960,560,1.12],'x',970,'KIb','B','Aku pernah menjaga *perasaanmu*'),
(238.25,'kauhancurkan',[960,620,1.0,960,680,1.12],'g',960,'KIt KAt','T B','bahkan ketika perasaanku sendiri / sedang kamu *hancurkan.*'),
(242.0,'kujaga',[960,560,1.0,1000,540,1.12],'x',975,'KI KAt','T B','Namun ternyata, / orang yang paling ingin *kujaga*'),
(246.46,'jagadiri',[960,600,1.0,960,540,1.12],'y',960,'KIt KAt','T B','justru menjadi alasan / mengapa aku harus belajar *menjaga diriku* sendiri.'),
(251.15,'takmenyesal',[900,560,1.0,1000,560,1.12],'p',975,'KIb','B','Aku *tidak menyesal* pernah mencintaimu.'),
(254.15,'menyesal',[960,640,1.12,960,600,1.0],'x',975,'KI KAt','T B','Aku hanya *menyesal* / pernah mengira bahwa *kesetiaanku*'),
(258.16,'kepercayaan',[960,460,1.0,960,600,1.12],'x',960,'KIt','B','akan membuatmu mengerti arti sebuah *kepercayaan.*'),
(261.4,'akhirnya',[960,500,1.0,960,600,1.12],'g',960,'A','T','Karena pada *akhirnya…*'),
(263.85,'kehilanganmu',[960,580,1.0,960,600,1.12],'x',950,'KI BB','T B','Aku kehilangan seseorang / yang pernah begitu *kucintai.*'),
(268.05,'kehilanganku',[900,600,1.0,1020,620,1.12],'g',985,'KIt KIb','T B','Sedangkan kamu kehilangan seseorang / yang dahulu *tidak pernah* sedikit pun'),
(273.68,'melangkah',[960,600,1.0,960,560,1.1],'y',960,'KIt','T','berpikir untuk *mengkhianatimu.*'),
(276.75,'penutup',[960,480,1.12,960,540,1.0],'x',960,'','',''),
]
Z=[(round(z[0]+(OFF if n else 0),2),)+z[1:] for n,z in enumerate(Z)]
END=281.0
W=[[w,b,a0+OFF,b0+OFF] for w,b,a0,b0 in K];wi=0;LN=[]
for n,z in enumerate(Z):
    end=Z[n+1][0] if n+1<len(Z) else END
    if not z[7]:continue
    tmp=[]
    for p in [p.split() for p in z[7].split(' / ')]:
        hl=False;ws=[]
        for tk in p:
            if tk[0]=='*':hl=True;tk=tk[1:]
            h=hl
            if tk[-1]=='*':tk=tk[:-1];hl=False
            assert tk==W[wi][0],(tk,W[wi]);a,b=W[wi][2:];wi+=1
            assert z[0]-.02<=a and b<=end+.02,(z[1],tk,a,b,end)
            ws.append([tk,round(a,2),int(h)]);last=b
        tmp.append(ws)
    for ws in tmp:LN.append(dict(a=ws[0][1],b=round(min(last+(1.0 if end-last>1.4 else .5),end-.2),2),w=ws))
assert wi==len(W)
open('lines.js','w',encoding='utf-8',newline='\n').write('LINES='+json.dumps(LN,ensure_ascii=False)+';')
open('urut.js','w',encoding='utf-8',newline='\n').write('const SHOTS=[\n'+',\n'.join(json.dumps([z[0],z[1],{},z[2],z[3],z[4],[P[q] for q in z[5].split()] or [P['B']],z[6].replace(' ','') or 'B'],ensure_ascii=False) for z in Z)+f',\n[{END}]];\nconst SCENEOF=t=>{{let i=SHOTS.length-2;while(i>0&&SHOTS[i][0]>t)i--;return i}};\n')
T=[z[0] for z in Z]+[END];d=[b-a for a,b in zip(T,T[1:])];print(len(Z),max(d),min(d),len(LN))
