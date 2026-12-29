import os;os.chdir(os.path.dirname(os.path.abspath(__file__)))
import json
K=json.load(open('kata.json',encoding='utf-8'))
P=dict(TL=[450,230,720,-3],TR=[1480,230,720,3],ML=[340,480,520,-3],MR=[1600,500,520,3],BL=[480,965,820,-2],BR=[1440,965,820,2],T=[960,130,1300,0],B=[960,985,1450,0],LL=[330,800,520,-3],RR=[1600,800,520,3])
P['XR']=[1650,480,440,3];P['XL']=[290,480,440,-3];P['BW']=[660,985,1150,-1];P['MLw']=[400,470,640,-3];P['LLw']=[390,830,640,-3];P['TLs']=[340,240,520,-4];P['TRs']=[1600,240,520,4]
P['MX']=[375,470,670,-3];P['MY']=[1560,500,640,3];P['LX']=[375,810,670,-3]
# mulai, adegan, kamera, transisi, fokus potret, posisi landscape, posisi potret, kalimat ('/' = caption baru, *kata* = sorotan)
OFF=0.6
Z=[
(0,'jedajam',[960,540,1.0,1000,540,1.12],'g',985,'ML','T','Pernahkah kita *berhenti* sejenak…'),
(3.2,'tidursamping',[920,700,1.14,960,560,1.0],'x',905,'TLs','T','Melihat orang yang *tidur* di samping kita,'),
(6.35,'harta',[960,560,1.0,960,580,1.14],'w',960,'ML MY','T B','lalu menyadari bahwa sesungguhnya / kita memiliki sesuatu yang begitu *berharga?*'),
(11.95,'bungalayu',[960,660,1.14,960,560,1.0],'g',965,'ML MR','T B','Seseorang yang mungkin tak lagi / mengucapkan kata-kata *romantis* setiap hari.'),
(17.45,'sikatgigi',[960,440,1.12,960,540,1.0],'k',960,'ML','B','Seseorang yang *wajahnya* sudah begitu akrab kita lihat,'),
(21.75,'kursipudar',[900,560,1.0,1000,560,1.12],'x',985,'TLs LL','T B','hingga terkadang kita *lupa* / betapa *berartinya* kehadirannya.'),
(26.52,'fajar',[960,620,1.12,960,540,1.0],'y',965,'ML','B','Kita bangun setiap *pagi,*'),
(29.25,'tatap',[960,560,1.0,960,640,1.14],'w',960,'TLs LL','T B','melihat *wajah* yang sama, / mendengar *suara* yang sama,'),
(33.4,'putaran',[960,540,1.12,960,540,1.0],'o',960,'ML','B','dan menjalani *rutinitas* yang hampir serupa.'),
(36.75,'wajan',[960,600,1.0,960,560,1.1],'k',960,'ML','T','Menyiapkan *sarapan.*'),
(38.75,'laptop',[960,560,1.1,960,560,1.0],'w',960,'ML','T','Mengurus *pekerjaan.*'),
(40.6,'bayar',[960,540,1.0,960,560,1.1],'w',965,'MX','B','Membayar *kebutuhan.*'),
(42.3,'pikirtagihan',[960,560,1.1,960,540,1.0],'w',960,'XL','B','Memikirkan *tagihan.*'),
(44.1,'matilampu',[960,600,1.1,960,560,1.0],'g',930,'TLs','T','Lalu kembali tidur untuk *mengulang* hari yang sama.'),
(47.3,'serbabiru',[900,560,1.0,1000,580,1.12],'x',965,'ML','T','Sampai terkadang kita merasa hidup ini begitu *biasa.*'),
(51.95,'duarumah',[860,600,1.0,1040,560,1.12],'g',960,'TL','T','Kita mulai *membandingkan* rumah kita dengan rumah orang lain.'),
(55.5,'layarhp',[960,540,1.0,960,500,1.12],'z',965,'ML','B','Melihat pasangan lain yang tampak lebih *romantis.*'),
(58.7,'mobilmewah',[1000,600,1.1,940,560,1.0],'w',965,'TL','T','Melihat keluarga lain yang terlihat lebih *berkecukupan.*'),
(62.4,'fasad',[900,520,1.14,980,540,1.0],'k',930,'TLs LL','B B','Melihat kehidupan orang lain / yang seolah tidak pernah memiliki *masalah.*'),
(66.9,'gelasbocor',[960,540,1.0,1000,620,1.12],'g',965,'TLs LL','T B','Lalu tanpa sadar, / kita mulai merasa ada sesuatu yang *kurang* dari kehidupan kita sendiri.'),
(73.3,'doamalam',[960,460,1.0,1000,580,1.12],'g',960,'TLs LL','T B','*Padahal…* / Mungkin ada seseorang di luar sana yang setiap malam *berdoa*'),
(78.1,'bintangkeluarga',[960,560,1.12,960,500,1.0],'a',960,'ML','B','agar bisa memiliki keluarga seperti *kita.*'),
(80.8,'jendelaorang',[900,600,1.0,1000,540,1.12],'w',960,'TLs LL','B B','Ada seseorang yang berharap bisa *pulang* / dan menemukan pasangan yang *menunggunya* di rumah.'),
(86.9,'istana',[960,440,1.0,960,580,1.12],'g',965,'TLs LL','T B','Ada seseorang yang rela menukar / segala *kemewahan* yang dimilikinya'),
(92.8,'panggilan',[960,480,1.12,980,560,1.0],'x',985,'LL','B','demi bisa mendengar suara anaknya memanggil *ayah* atau *ibu.*'),
(98.1,'albumtua',[900,640,1.0,960,600,1.12],'g',985,'ML','T','Dan ada pula mereka yang hanya ingin *sekali lagi*'),
(102.44,'mejamakan',[960,540,1.0,1000,620,1.12],'h',975,'ML','T','duduk bersama orang-orang tercinta di *meja makan* sederhana.'),
(107.3,'masinghp',[960,620,1.14,960,560,1.0],'g',965,'ML','T','Sementara *kita…*'),
(110.4,'kejarbintang',[1000,560,1.0,920,520,1.12],'w',960,'LL','B','Sering kali terlalu sibuk *mengejar* apa yang belum kita miliki,'),
(114.8,'teropongjauh',[840,540,1.14,980,560,1.0],'x',980,'TLs LL','T B','hingga *lupa* mensyukuri / apa yang setiap hari ada di *hadapan* kita.'),
(120.45,'menarakoin',[960,640,1.0,960,500,1.08],'g',965,'TLs LL','T B','Kita *lupa,* / bahwa rumah tangga bukan tentang siapa yang paling *kaya.*'),
(126.55,'berlibur',[960,540,1.0,980,600,1.12],'w',985,'ML','T','Bukan tentang siapa yang paling sering *berlibur.*'),
(129.9,'tendaselimut',[960,420,1.0,960,640,1.14],'x',960,'ML','T','Bukan pula tentang seberapa *mewah* rumah yang kita tinggali.'),
(134.8,'teras',[960,540,1.0,960,620,1.14],'g',960,'TLs LL','T B','Terkadang, / kebahagiaan itu *sesederhana*'),
(138.78,'dengar',[960,540,1.0,960,620,1.14],'x',960,'MX','B','memiliki seseorang yang mau *mendengarkan* cerita kita setelah hari yang melelahkan.'),
(144.2,'dapurmalam',[900,540,1.0,1000,560,1.14],'w',965,'TLs LL','T B','Memiliki pasangan yang tetap menyiapkan *makanan* / meskipun dirinya juga sedang *kelelahan.*'),
(150.7,'berantakan',[960,640,1.14,960,560,1.0],'k',955,'ML','B','Memiliki anak-anak yang membuat rumah *berantakan,*'),
(155.03,'gemasuara',[960,560,1.0,960,560,1.14],'x',940,'TLs LL','T B','tetapi justru menghadirkan *suara* / yang kelak akan sangat kita *rindukan.*'),
(159.9,'jalanpulang',[960,680,1.14,1000,560,1.0],'a',1000,'ML','T','Memiliki tempat untuk *pulang,*'),
(162.8,'dindingtua',[960,340,1.12,960,580,1.0],'w',960,'TLs LL','T B','meskipun dindingnya *sederhana* / dan perabotannya tak seberapa.'),
(168,'cetakbiru',[960,560,1.0,960,560,1.12],'z',960,'ML','B','Sebab rumah bukan sekadar *bangunan.*'),
(171.75,'jadidiri',[960,620,1.12,960,540,1.0],'o',965,'ML','B','Rumah adalah tempat di mana kita boleh menjadi *diri sendiri.*'),
(176.1,'jubah',[840,420,1.12,1000,580,1.0],'w',960,'LL','B','Tempat kita tidak harus selalu terlihat *kuat.*'),
(180.2,'bersandar',[960,480,1.0,960,640,1.16],'g',965,'TLs LL','T B','Tempat kita bisa *mengeluh,* / *menangis,*'),
(184.18,'perangbantal',[960,560,1.12,960,540,1.0],'w',955,'TLs LL','T B','*tertawa,* / bahkan *bertengkar…*'),
(187.4,'memaafkan',[960,540,1.0,960,560,1.14],'y',960,'TLs LL','T B','Namun setelah semuanya *reda,* / kita masih memilih untuk saling *memaafkan.*'),
(194.1,'kapalbadai',[960,560,1.14,960,540,1.0],'g',960,'TLs LL','T B','Tentu saja, / rumah tangga tidak selalu *indah.*'),
(198.3,'celengan',[960,600,1.0,960,640,1.14],'k',955,'ML','T','Ada hari ketika *uang* terasa kurang.'),
(201.5,'benangkusut',[960,460,1.12,960,540,1.0],'g',955,'ML','B','Ada malam ketika *pikiran* terlalu penuh.'),
(204.8,'diamdiaman',[960,560,1.0,960,600,1.12],'w',960,'ML','B','Ada perbedaan pendapat yang membuat kita saling *diam.*'),
(208.6,'katatajam',[960,480,1.12,960,560,1.0],'z',950,'LL','B','Ada *perkataan* yang menyakitkan,'),
(211.3,'layangputus',[960,560,1.0,1000,480,1.12],'w',985,'ML','B','ada *harapan* yang tidak terpenuhi,'),
(214.2,'lelah',[960,480,1.0,980,620,1.12],'x',1010,'ML','B','dan ada *kelelahan* yang terkadang sulit dijelaskan.'),
(218.5,'jembatanuji',[900,640,1.12,980,560,1.0],'g',965,'TLs LL','T B','Tetapi bukankah justru *di situlah* / arti sebuah keluarga *diuji?*'),
(224.45,'toplessenyum',[960,560,1.0,960,600,1.1],'k',960,'ML','T','Bukan tentang seberapa sering kita *bahagia,*'),
(227.4,'payungkeluarga',[960,520,1.0,960,600,1.14],'w',960,'TLs LL','T B','melainkan seberapa besar keinginan kita / untuk tetap saling *menjaga*'),
(232.95,'lenterahutan',[900,560,1.0,1000,580,1.12],'x',960,'ML','B','ketika *kebahagiaan* sedang tidak mudah ditemukan.'),
(236.9,'intippagar',[960,640,1.0,1060,480,1.12],'g',985,'TLs LL','T B','Maka sebelum kita terlalu jauh / menginginkan kehidupan *orang lain,*'),
(242.1,'jendelasendiri',[960,540,1.0,960,600,1.18],'z',960,'ML','T','cobalah sesekali melihat kehidupan *sendiri.*'),
(245.2,'wajahnya',[960,540,1.12,960,540,1.0],'o',960,'ML','B','Lihat *pasanganmu.*'),
(247.5,'uban',[960,540,1.0,960,480,1.14],'x',985,'ML','B','Mungkin rambutnya mulai *beruban.*'),
(250.2,'duafoto',[900,520,1.0,1000,560,1.12],'k',960,'ML','B','Mungkin wajahnya tak lagi semuda *dahulu.*'),
(253.1,'pundak',[960,560,1.0,1040,600,1.12],'g',1000,'TLs LL','T B','Mungkin tubuhnya menyimpan banyak *lelah* / yang selama ini tidak pernah ia *ceritakan.*'),
(258.4,'kotakkardus',[960,600,1.12,960,560,1.0],'w',960,'ML','T','Lihat *anak-anakmu.*'),
(260.65,'ukurtinggi',[960,600,1.0,960,520,1.12],'x',965,'ML','B','Mereka tidak akan selamanya *kecil.*'),
(263.05,'sarang',[1040,620,1.12,920,480,1.0],'a',955,'TLs LL','B B','Suatu hari nanti, / mereka akan *tumbuh,* memiliki kehidupan sendiri,'),
(268.1,'ruangsepi',[960,600,1.12,960,540,1.0],'g',975,'ML','T','dan rumah ini mungkin tak lagi *seramai* sekarang.'),
(272,'rumahtelapak',[960,560,1.0,960,600,1.14],'h',960,'ML','T','Lihat *rumahmu.*'),
(274.5,'diorama',[960,480,1.16,960,540,1.0],'z',960,'ML','B','Tempat yang hari ini terasa *biasa,*'),
(278.6,'petapulang',[900,600,1.0,1000,520,1.12],'k',965,'TLs LL','T B','suatu saat bisa menjadi / tempat paling ingin kamu *kunjungi* kembali.'),
(283.5,'empatmusim',[960,540,1.0,980,520,1.1],'x',960,'TLs LL','T B','Karena *waktu* tidak pernah meminta izin / sebelum *mengubah* segalanya.'),
(288.1,'pelukan',[960,560,1.0,960,600,1.14],'y',965,'ML','B','Orang-orang yang hari ini bisa kita *peluk,*'),
(291.6,'kursikosong',[900,600,1.0,1020,600,1.12],'g',965,'ML','T','belum tentu akan selalu *ada* di tahun-tahun yang akan datang.'),
(295.4,'trukpindah',[1000,600,1.12,940,560,1.0],'w',985,'TLs LL','T B','Dan mungkin, / ketika semua itu telah *berubah,*'),
(299.4,'proyektor',[960,560,1.0,960,440,1.12],'g',960,'TLs LL','B B','barulah kita memahami / betapa berharganya hari-hari *sederhana* yang pernah kita miliki.'),
(305.5,'vasjatuh',[960,440,1.0,960,600,1.12],'w',960,'TLs LL','T B','*Jadi,* / jangan menunggu *kehilangan* untuk belajar menghargai.'),
(310.35,'duacangkir',[960,640,1.0,960,680,1.14],'g',960,'TLs LX','T B','Jangan menunggu pasanganmu *tiada* / untuk merindukan *perhatiannya.*'),
(315,'sepatukecil',[960,480,1.0,980,640,1.12],'x',965,'TLs LL','T B','Jangan menunggu anak-anakmu *pergi* / untuk merindukan *keributan* mereka.'),
(319.5,'kunciberdebu',[960,440,1.0,1000,600,1.12],'g',965,'TLs LL','T B','Dan jangan menunggu rumah menjadi *sepi* / untuk menyadari'),
(324.5,'bayangbahagia',[960,600,1.12,960,540,1.0],'x',960,'ML','B','bahwa dahulu kita pernah begitu *bahagia* di dalamnya.'),
(328.45,'kadobesar',[900,480,1.0,1080,640,1.12],'g',1000,'TLs LL','T B','Sebab sesungguhnya… / Kebahagiaan rumah tangga tidak selalu datang dalam bentuk sesuatu yang *besar.*'),
(335.4,'tehhangat',[960,560,1.0,960,620,1.12],'x',945,'ML','T','Kadang ia hadir dalam *secangkir teh* yang dibuatkan pasangan.'),
(340.2,'tawaanak',[960,640,1.12,960,560,1.0],'w',960,'ML','B','Dalam *tawa* anak-anak di ruang tamu.'),
(342.8,'sudahmakan',[960,540,1.0,1000,520,1.12],'w',960,'TLs LL','B B','Dalam pertanyaan sederhana, / *"Sudah makan belum?"*'),
(346.45,'merawat',[900,600,1.0,1000,640,1.12],'g',960,'TLs LL','T B','Atau dalam seseorang / yang tetap berada di *samping* kita'),
(350.3,'kintsugi',[960,560,1.0,960,560,1.12],'x',960,'TLs LL','T B','meskipun ia tahu / kita bukan manusia yang *sempurna.*'),
(354.45,'dansadapur',[960,540,1.0,960,580,1.12],'w',975,'TLs LL','T B','Maka jika hari ini kita masih memiliki / *seseorang* untuk dicintai,'),
(359.5,'gendong',[960,600,1.12,960,540,1.0],'y',985,'ML','B','*anak-anak* untuk dipeluk,'),
(361.6,'pintuterbuka',[960,520,1.0,960,640,1.16],'z',960,'ML','T','dan *rumah* untuk dituju…'),
(363.9,'jangankata',[960,500,1.0,960,540,1.12],'w',955,'TLs LL','B B','Jangan terlalu cepat mengatakan / bahwa hidup kita kurang *bahagia.*'),
(367.6,'pohondoa',[960,600,1.12,960,540,1.0],'g',960,'TLs LL','B B','*Bisa jadi…* / Kita sedang menjalani kehidupan yang dahulu'),
(371.84,'doadulu',[960,560,1.0,960,480,1.1],'x',965,'ML','B','pernah kita *doakan* dengan penuh air mata.'),
(375.0,'akhir',[960,620,1.12,960,540,1.0],'y',965,'','',''),
]
Z=[(round(z[0]+(OFF if n else 0),2),)+z[1:] for n,z in enumerate(Z)]
END=379.5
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
