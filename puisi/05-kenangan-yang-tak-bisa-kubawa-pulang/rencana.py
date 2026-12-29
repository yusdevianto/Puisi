import os;os.chdir(os.path.dirname(os.path.abspath(__file__)))
import json
K=json.load(open('kata.json',encoding='utf-8'))
P=dict(TL=[450,230,720,-3],TR=[1480,230,720,3],ML=[340,480,520,-3],MR=[1600,500,520,3],BL=[480,965,820,-2],BR=[1440,965,820,2],T=[960,130,1300,0],B=[960,985,1450,0],LL=[330,800,520,-3],RR=[1600,800,520,3])
P['XR']=[1650,480,440,3];P['XL']=[290,480,440,-3];P['BW']=[660,985,1150,-1];P['MLw']=[400,470,640,-3];P['LLw']=[390,830,640,-3];P['TLs']=[340,240,520,-4];P['TRs']=[1600,240,520,4]
# mulai, adegan, kamera, transisi, fokus potret, posisi landscape, posisi potret, kalimat ('/' = caption baru, *kata* = sorotan)
Z=[
(0,'judul',[960,600,1.14,960,540,1.0],'c',960,'','',''),
(6.2,'gerbang',[960,560,1.0,970,560,1.14],'g',975,'ML','B','*Ada* orang-orang yang *datang* ke dalam hidup kita…'),
(10.2,'tenda',[960,600,1.14,960,540,1.0],'w',960,'ML','T','Bukan untuk *menetap* selamanya,'),
(12.85,'titip',[960,560,1.0,960,600,1.18],'x',960,'ML','T','melainkan untuk *meninggalkan* sesuatu'),
(15.8,'jampasir',[960,420,1.12,960,600,1.05],'g',960,'MR','T','yang bahkan *waktu* pun tak mampu menghapusnya.'),
(20.8,'hamok',[960,540,1.0,980,600,1.14],'a',970,'TLs ML','T B','Dulu, / aku pernah *berpikir*'),
(24.1,'kelingking',[960,540,1.18,960,540,1.0],'x',965,'BW','B','bahwa selama kita saling *memiliki,*'),
(26.75,'duaayun',[960,560,1.0,960,560,1.12],'w',960,'LL','B','tak ada yang perlu *dikhawatirkan.*'),
(30.3,'halte',[900,560,1.0,980,560,1.12],'w',980,'ML','T','Kita bisa *bertemu* esok hari.'),
(32.7,'kaleng',[960,540,1.14,960,540,1.0],'x',965,'LL','T','Bercerita lagi *minggu depan.*'),
(35.2,'bianglala',[960,620,1.18,960,520,1.0],'o',960,'MR','B','*Tertawa* bersama di waktu yang akan datang.'),
(39.4,'kartu',[960,560,1.0,940,540,1.12],'g',985,'ML','T','Aku terlalu *yakin*'),
(41.5,'jamsaku',[960,540,1.0,960,560,1.14],'z',960,'XL','B','bahwa kebahagiaan itu akan *selalu* punya waktu.'),
(46.2,'balon',[1000,600,1.1,960,500,1.0],'g',1000,'ML LL','T B','Sampai suatu hari, / aku *menyadari…*'),
(51.0,'pasir',[960,540,1.0,940,580,1.14],'x',985,'ML','T','Bahwa tidak semua yang kita *genggam*'),
(53.45,'layang',[1020,600,1.12,940,500,1.0],'w',985,'ML','B','ditakdirkan untuk tetap berada di *tangan kita.*'),
(58.0,'toko',[960,540,1.0,980,580,1.12],'g',1000,'TLs LL','B B','Kini, / tempat-tempat yang dahulu kita *datangi*'),
(63.2,'karusel',[960,560,1.14,960,540,1.0],'x',960,'ML','B','masih *berdiri* seperti biasa.'),
(67.0,'jalan',[920,560,1.0,1000,580,1.12],'w',980,'TLs TRs','T B','Jalan yang pernah kita *lewati* / masih ramai oleh *orang-orang.*'),
(73.0,'langit',[960,600,1.12,960,520,1.0],'a',960,'ML MR','T B','*Langit* yang dulu menjadi saksi cerita kita / masih berwarna *sama.*'),
(79.8,'puzzle',[960,500,1.0,940,560,1.14],'g',960,'MR RR','T B','Hanya saja, / ada satu hal yang *berubah…*'),
(85.1,'ayunkosong',[960,540,1.12,960,560,1.0],'g',960,'ML','B','*Kamu* tidak lagi ada di sana.'),
(89.8,'meja',[900,600,1.0,1000,640,1.14],'y',960,'ML TRs','T B','Dan anehnya, / hal-hal *sederhana* justru menjadi'),
(93.62,'simpul',[960,540,1.0,960,560,1.12],'x',965,'BW','B','yang paling sulit untuk *dilupakan.*'),
(97.2,'radio',[900,560,1.0,980,560,1.12],'w',985,'ML','T','Sebuah *lagu* yang tak sengaja terdengar.'),
(100.2,'hujan',[960,540,1.12,960,560,1.0],'x',965,'ML','B','*Aroma hujan* di sore hari.'),
(103.1,'boks',[920,540,1.0,1000,560,1.12],'w',1010,'ML','B','*Percakapan* singkat yang dulu terasa biasa.'),
(106.8,'pintukecil',[960,560,1.0,940,680,1.2],'g',985,'ML','T','Semuanya seperti *pintu kecil*'),
(109.22,'dansa',[960,620,1.2,960,540,1.0],'o',960,'ML MR','T B','yang membawaku *kembali* / ke masa ketika kita masih *bersama.*'),
(115.1,'kotak',[960,560,1.0,960,640,1.16],'g',985,'ML','T','Pernah aku mencoba *melupakan* semuanya.'),
(121.0,'hapusfoto',[960,480,1.08,960,580,1.0],'w',960,'ML','T','Menghapus *foto.*'),
(123.6,'memutar',[900,640,1.0,1000,480,1.12],'k',960,'MLw','B','*Menghindari* tempat-tempat tertentu.'),
(127.0,'bungkam',[960,540,1.0,980,520,1.14],'z',985,'LL','B','Bahkan memaksa diri untuk *tidak menyebut* namamu.'),
(132.7,'sapu',[1000,600,1.12,960,540,1.0],'g',1010,'ML MR','T B','Namun semakin *keras* aku berusaha, / semakin aku *mengerti…*'),
(139.3,'papantulis',[960,480,1.0,960,460,1.1],'x',965,'LLw','B','Kenangan tidak selalu *tinggal*'),
(142.36,'ombak',[960,560,1.0,960,600,1.08],'a',960,'T','B','di dalam sesuatu yang bisa kita *hapus.*'),
(146.6,'teko',[960,540,1.0,940,580,1.14],'w',965,'ML LL','T B','Kadang ia *bersembunyi* / di dalam *kebiasaan,*'),
(151.0,'kepala',[960,560,1.0,980,540,1.18],'x',960,'ML','B','di dalam *ingatan,*'),
(153.4,'rumahhati',[960,540,1.0,970,640,1.22],'h',960,'ML MR','T B','dan di *sudut hati* / yang tak pernah kita *tunjukkan* kepada siapa pun.'),
(160.0,'botol',[960,520,1.1,960,600,1.0],'g',960,'ML LL','T B','Aku tidak tahu / apakah kamu masih *mengingat* semuanya.'),
(165.9,'rak',[1000,500,1.14,960,540,1.0],'w',985,'ML LL','T B','Mungkin bagimu, / itu hanya bagian *kecil* dari masa lalu.'),
(171.4,'popup',[960,620,1.14,960,540,1.0],'k',960,'ML','T','Mungkin kamu sudah menemukan *cerita baru,*'),
(174.5,'eskrim',[960,540,1.0,960,560,1.12],'x',965,'ML MR','B B','dengan *seseorang* yang kini / menjadi alasanmu *tersenyum.*'),
(180.5,'lentera',[1000,640,1.14,960,480,1.0],'g',1000,'TLs LL','T B','Dan jika memang begitu, / aku sungguh *berharap*'),
(185.6,'bahagia',[960,520,1.0,960,560,1.14],'z',960,'ML','B','kamu *bahagia.*'),
(187.9,'jendela5',[960,540,1.12,960,540,1.0],'w',965,'ML LL','T B','Sebab pada akhirnya, / aku mulai *memahami* sesuatu…'),
(194.7,'hatibesar',[960,560,1.0,960,600,1.14],'h',960,'TLs','T','Bahwa *mencintai* seseorang'),
(198.5,'dandelion',[1000,560,1.1,940,520,1.0],'x',985,'ML','B','tidak selalu berarti harus *memilikinya.*'),
(202.8,'syukur',[960,540,1.0,980,560,1.12],'g',985,'ML','T','Ada kalanya kita hanya perlu *bersyukur*'),
(206.22,'komet',[960,480,1.0,960,560,1.1],'x',960,'LL','B','karena pernah *dipertemukan,*'),
(208.3,'simpang',[960,520,1.14,960,540,1.0],'w',965,'ML MR','T B','meskipun akhirnya harus berjalan / ke arah yang *berbeda.*'),
(214.7,'film',[900,480,1.0,1000,520,1.12],'g',960,'LL','B','Aku tidak ingin *mengubah* masa lalu.'),
(218.9,'tali',[960,540,1.12,960,560,1.0],'a',985,'MR','B','Tidak juga ingin *memaksamu* kembali.'),
(223.3,'pos',[960,540,1.0,960,560,1.12],'w',985,'ML','B','Aku hanya ingin *berterima kasih*'),
(227.3,'matahari',[960,600,1.16,960,540,1.0],'y',965,'ML MR','T B','karena pernah menjadi *bagian* / dari hari-hari yang begitu *indah.*'),
(233.55,'gantung',[960,480,1.0,960,520,1.1],'g',930,'LL','B','Sebab meskipun semuanya telah *berlalu,*'),
(237.6,'terarium',[960,540,1.0,960,600,1.16],'x',960,'ML LL','B B','ada hal-hal yang tetap *hidup* / di dalam *ingatan.*'),
(241.1,'origami',[960,700,1.12,960,560,1.0],'w',960,'TLs LL','T B','Dan mungkin, / itulah cara paling *sederhana*'),
(245.53,'rumahmalam',[960,540,1.0,1000,560,1.18],'g',985,'ML','B','bagi seseorang untuk tetap *tinggal…*'),
(248.2,'bus',[940,560,1.0,980,560,1.12],'w',985,'LL','T','Bukan di *samping* kita,'),
(250.9,'danau',[960,600,1.12,960,540,1.0],'x',960,'LL','B','bukan di *hadapan* mata kita,'),
(253.7,'koperbuka',[960,620,1.1,960,540,1.0],'g',960,'ML LL','T B','melainkan di dalam *kenangan* / yang *diam-diam*'),
(257.45,'kelana',[960,560,1.0,940,560,1.12],'w',965,'ML','T','selalu kita *bawa* ke mana pun kita *pergi.*'),
(261.55,'jejak',[960,640,1.12,960,540,1.0],'y',985,'ML LL','T B','Karena ternyata, / tidak semua yang telah *pergi*'),
(266.6,'gantungan',[960,540,1.0,900,560,1.16],'x',960,'LL','B','benar-benar *kehilangan* tempatnya.'),
(270.7,'teleskop',[1000,600,1.1,940,500,1.0],'g',985,'ML','B','Ada yang sudah lama *meninggalkan* kehidupan kita…'),
(275.1,'pagi',[1000,560,1.0,960,540,1.14],'y',985,'ML','B','Namun *sampai hari ini,*'),
(281.6,'rasi',[960,600,1.12,960,540,1.0],'g',985,'ML','B','masih menjadi bagian *terindah*'),
(284.6,'akhir',[1000,560,1.12,960,540,1.0],'a',930,'ML','B','yang tak pernah bisa kita *lupakan.*'),
]
END=290
W=K[6:];wi=0;LN=[]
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
