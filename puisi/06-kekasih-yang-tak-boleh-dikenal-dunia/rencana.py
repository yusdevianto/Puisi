import os;os.chdir(os.path.dirname(os.path.abspath(__file__)))
import json
K=json.load(open('kata.json',encoding='utf-8'))
P=dict(TL=[450,230,720,-3],TR=[1480,230,720,3],ML=[340,480,520,-3],MR=[1600,500,520,3],BL=[480,965,820,-2],BR=[1440,965,820,2],T=[960,130,1300,0],B=[960,985,1450,0],LL=[330,800,520,-3],RR=[1600,800,520,3])
P['XR']=[1650,480,440,3];P['XL']=[290,480,440,-3];P['BW']=[660,985,1150,-1];P['MLw']=[400,470,640,-3];P['LLw']=[390,830,640,-3];P['TLs']=[340,240,520,-4];P['TRs']=[1600,240,520,4]
P['MX']=[375,470,670,-3];P['MY']=[1560,500,640,3];P['LX']=[375,810,670,-3]
# mulai, adegan, kamera, transisi, fokus potret, posisi landscape, posisi potret, kalimat ('/' = caption baru, *kata* = sorotan)
OFF=3.0
Z=[
(-3,'judul',[960,600,1.14,960,540,1.0],'c',960,'','',''),
(0,'jendelahati',[960,540,1.0,1000,540,1.12],'g',985,'ML','B','Pernahkah kamu *mencintai* seseorang'),
(3.65,'namakunci',[960,480,1.14,960,540,1.0],'x',960,'LL','B','yang bahkan untuk menyebut *namanya* saja'),
(6.75,'dindingtelinga',[960,540,1.0,980,520,1.14],'z',985,'XL LLw','T B','kamu harus memastikan / tidak ada orang lain yang *mendengar?*'),
(11.1,'liontin',[960,640,1.12,960,560,1.0],'h',960,'ML','T','Seseorang yang begitu *dekat* di hati,'),
(14.2,'duaplanet',[960,560,1.14,960,540,1.0],'g',980,'ML','B','tetapi begitu *jauh* dalam kehidupan nyata.'),
(18.4,'atap',[1000,620,1.12,960,540,1.0],'a',985,'ML','T','Aku pernah berada *di sana.*'),
(21.6,'senyum',[960,540,1.0,960,560,1.12],'w',960,'XL','B','Mengenal *senyummu,*'),
(23.95,'kamus',[960,560,1.0,1000,560,1.1],'k',960,'XL','T','menghafal caramu *tertawa,*'),
(26.7,'tungupesan',[900,620,1.12,940,560,1.0],'w',870,'TRs','T','menunggu *pesan* darimu,'),
(28.8,'selimut',[960,620,1.0,940,660,1.14],'x',950,'TLs MY','T B','dan diam-diam *bahagia* / hanya karena tahu kamu masih *mengingatku.*'),
(34.6,'gajah',[960,600,1.12,960,540,1.0],'w',960,'XL','T','Namun ada satu hal yang selalu kita *hindari…*'),
(39.8,'bayangan',[960,560,1.0,960,500,1.1],'g',960,'ML','T','Kita tidak pernah benar-benar bisa *menjadi kita.*'),
(44.1,'panggung',[960,540,1.14,960,540,1.0],'g',960,'BL','B','Di hadapan *dunia,*'),
(46.4,'balikTirai',[1100,560,1.0,1000,560,1.12],'w',1010,'ML','T','aku hanyalah seseorang yang tak perlu kamu *ceritakan.*'),
(50.1,'bingkai',[960,440,1.12,980,560,1.0],'w',985,'ML','B','Tak ada *foto* yang bisa kita pajang.'),
(53.2,'ramai',[960,540,1.0,960,660,1.14],'x',960,'XL','T','Tak ada *tangan* yang bisa kugenggam di tempat ramai.'),
(56.5,'bukuGembok',[960,540,1.14,960,560,1.0],'k',960,'ML','T','Tak ada *cerita* tentang kita'),
(59.0,'kafe',[900,560,1.0,1000,540,1.1],'x',985,'LL','B','yang bisa *kubagikan* kepada siapa pun.'),
(62.5,'bolasalju',[960,520,1.0,960,560,1.18],'o',960,'ML MR','T B','Kita seperti *dua orang* / yang memiliki *dunia* sendiri,'),
(66.7,'palang',[960,460,1.12,960,560,1.0],'g',960,'ML','T','tetapi tak pernah *diizinkan* tinggal di dalamnya.'),
(70.5,'bulansabit',[960,540,1.12,960,540,1.0],'a',975,'ML','B','Awalnya *aku pikir,*'),
(73.8,'kalender',[900,480,1.12,960,540,1.0],'k',985,'ML BL','B B','selama masih ada *waktu* untuk bertemu, / semuanya sudah *cukup.*'),
(78.6,'pottelapak',[960,540,1.0,960,640,1.14],'x',960,'ML','T','Aku *tak* meminta banyak.'),
(80.75,'syal',[960,560,1.12,960,540,1.0],'w',970,'ML','T','Hanya sedikit *perhatian,*'),
(83.3,'agenda',[960,500,1.0,980,600,1.14],'k',960,'ML','B','sedikit *ruang* dalam harimu,'),
(86.25,'peron',[900,560,1.0,1000,600,1.12],'w',985,'LL MY','T B','dan sedikit *keyakinan* / bahwa aku bukan sekadar *persinggahan.*'),
(92.3,'lilin',[960,560,1.14,980,560,1.0],'g',985,'ML LL','T B','Tetapi semakin *lama,* / aku mulai *mengerti…*'),
(98.1,'batuhati',[900,600,1.0,1040,520,1.12],'w',1040,'MX','B','Betapa *melelahkannya* menjadi seseorang'),
(102.24,'senter',[900,560,1.0,1020,580,1.12],'x',1010,'TLs','T','yang hanya dicari ketika *sepi,*'),
(104.8,'sofasepi',[960,480,1.0,960,560,1.12],'w',965,'LL','B','*dirindukan* ketika sendiri,'),
(107.4,'pesta',[960,420,1.14,960,540,1.0],'g',960,'ML','B','dan *dilupakan* ketika kehidupanmu kembali baik-baik saja.'),
(111.6,'topeng',[960,540,1.0,960,480,1.12],'x',930,'LL','B','Aku harus belajar *tersenyum*'),
(114.85,'cerita',[960,620,1.12,960,540,1.0],'w',970,'MX','B','ketika kamu bercerita tentang kebahagiaanmu bersama *orang lain.*'),
(119.4,'siram',[1000,440,1.12,980,560,1.0],'g',985,'LL','B','Aku harus berpura-pura *biasa saja*'),
(122.5,'juara',[960,640,1.0,960,480,1.1],'o',985,'ML LL','B B','ketika kamu menyebut seseorang / yang sebenarnya membuatku merasa *kalah.*'),
(127.75,'hatikaca',[960,540,1.0,960,500,1.16],'g',960,'MX','B','Dan yang paling *menyakitkan,*'),
(131.05,'sangkar',[900,460,1.12,980,560,1.0],'w',985,'TLs LX','T B','aku bahkan tidak punya *hak* / untuk *mempertanyakan* semuanya.'),
(135.25,'siapaaku',[960,540,1.0,940,540,1.16],'z',1000,'ML','B','Sebab siapa *aku?*'),
(138.3,'kompas',[960,560,1.12,960,540,1.0],'g',965,'ML','B','Aku bukan seseorang yang bisa menuntut *kepastian.*'),
(142.2,'kartunama',[960,560,1.0,1000,560,1.12],'k',960,'T','T','Bukan seseorang yang *namanya* bisa kamu kenalkan.'),
(146.35,'studio',[920,540,1.0,1060,600,1.14],'w',985,'TLs LX','T B','Dan bukan seseorang yang bisa berdiri di *sampingmu* / tanpa harus *menyembunyikan* sesuatu.'),
(153.2,'sumur',[960,560,1.12,980,560,1.0],'g',990,'ML','T','Aku hanya seseorang yang diam-diam *berharap*'),
(157.85,'pintukunci',[960,540,1.0,1000,540,1.14],'a',965,'LL','B','suatu hari nanti kamu akan memilih untuk *tinggal.*'),
(162.2,'jamgadang',[960,540,1.14,960,540,1.0],'g',960,'XL','B','Tapi *waktu* terus berjalan.'),
(166.5,'kolam',[960,440,1.0,960,600,1.12],'x',965,'LL','B','Dan aku mulai *bertanya* kepada diriku sendiri…'),
(170.3,'laci',[960,480,1.0,960,600,1.16],'w',960,'ML LL','T B','Sampai kapan aku harus menjadi *rahasia* / dalam kehidupan seseorang'),
(175.2,'mural',[900,460,1.14,960,540,1.0],'w',985,'ML','B','yang begitu ingin kujadikan *bagian* dari hidupku?'),
(179.7,'keran',[960,480,1.0,960,600,1.12],'x',960,'ML','T','Sampai *kapan* aku harus menerima'),
(182.7,'gerhana',[960,480,1.0,960,520,1.12],'g',960,'MX','B','cinta yang hanya hadir ketika keadaan *memungkinkan?*'),
(187.2,'hatitidur',[960,600,1.12,960,560,1.0],'w',950,'TLs','T','Bukankah *hati* juga bisa lelah'),
(189.9,'hatilari',[960,560,1.0,960,580,1.12],'x',955,'MX','B','meskipun ia mencintai dengan *sungguh-sungguh?*'),
(193.8,'merpati',[1000,540,1.12,960,520,1.0],'y',965,'LL MY','T B','Hari ini, / aku tidak ingin *menyalahkanmu.*'),
(198.85,'eskalator',[960,560,1.12,960,540,1.0],'w',960,'ML','B','Mungkin kita memang bertemu di *waktu* yang salah.'),
(202.1,'tembok',[960,560,1.0,960,600,1.12],'x',960,'XL XR','T B','Mungkin ada hal-hal yang membuat kita / tak pernah bisa berjalan *beriringan.*'),
(207.25,'lepastopeng',[960,440,1.14,960,540,1.0],'g',985,'ML','B','Namun aku juga tidak ingin terus *berbohong* kepada diriku sendiri.'),
(211.8,'akuarium',[960,560,1.0,960,640,1.14],'o',960,'ML','T','Bahwa aku *bahagia* dengan keadaan ini.'),
(215.2,'poster',[900,460,1.0,960,560,1.1],'w',985,'ML LL','T B','Bahwa aku *baik-baik saja* / menjadi seseorang yang tak pernah *disebut.*'),
(220.85,'tiraicahaya',[960,560,1.14,960,500,1.0],'g',960,'MX MR','T B','Sebab *sesungguhnya,* / aku juga ingin dicintai tanpa *sembunyi.*'),
(226.4,'parade',[900,560,1.0,1000,580,1.12],'a',970,'ML LL','T B','Ingin *berjalan* bersamamu / tanpa takut ada *mata* yang mengenali.'),
(231.85,'medali',[960,560,1.14,960,540,1.0],'o',955,'LL','B','Ingin menjadi seseorang yang bisa kamu *banggakan,*'),
(235.8,'saku',[1000,520,1.0,1080,620,1.16],'w',1040,'ML','B','bukan seseorang yang harus kamu *rahasiakan.*'),
(239.5,'duaperahu',[960,600,1.14,960,540,1.0],'g',965,'ML LL','T B','Dan jika suatu hari nanti / kita benar-benar harus *berpisah,*'),
(244.8,'surathati',[960,560,1.0,960,600,1.12],'x',960,'ML','T','aku harap kamu *mengerti…*'),
(247.5,'jembatan',[1040,560,1.0,940,560,1.12],'g',985,'ML','B','Aku tidak pergi karena *berhenti* mencintaimu.'),
(252.2,'puncak',[960,640,1.14,960,540,1.0],'y',965,'ML','B','Aku pergi karena akhirnya *menyadari,*'),
(255.5,'mahkota',[960,560,1.0,960,440,1.12],'z',965,'ML BL','B B','bahwa *mencintai* seseorang / tidak seharusnya membuat kita kehilangan *harga diri* sendiri.'),
(261,'akar',[960,360,1.14,960,600,1.0],'g',960,'ML','T','Sebab ada cinta yang begitu *dalam,*'),
(264.9,'pohonkaca',[960,560,1.0,960,560,1.14],'w',960,'ML LL','T B','tetapi tidak pernah menemukan *tempat* / untuk *tumbuh* dengan semestinya.'),
(269.3,'antrian',[960,540,1.0,980,580,1.14],'g',985,'ML LL','T B','Dan mungkin, / aku adalah *salah satu* orang'),
(273.55,'titipkunci',[960,600,1.12,960,560,1.0],'x',965,'ML','T','yang harus belajar *menerima* kenyataan itu.'),
(276.5,'pelaminan',[960,560,1.0,1000,560,1.12],'a',960,'ML LL','T B','Aku pernah begitu ingin menjadi seseorang / yang kamu *pilih* untuk selamanya.'),
(282,'bukuakhir',[960,560,1.0,980,620,1.14],'k',985,'ML MR','T B','Namun *ternyata,* / dalam cerita *hidupmu…*'),
(286.8,'duapintu',[960,560,1.14,960,540,1.0],'g',960,'XL XR','T B','Aku hanya seseorang yang harus kamu *cintai* / tanpa pernah boleh kamu *akui.*'),
(292.4,'akhir',[960,600,1.12,960,520,1.0],'y',965,'','',''),
]
Z=[(round(z[0]+OFF,2),)+z[1:] for z in Z]
END=299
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
