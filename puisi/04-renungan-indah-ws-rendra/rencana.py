import os;os.chdir(os.path.dirname(os.path.abspath(__file__)))
import json
K=json.load(open('kata.json',encoding='utf-8'))
P=dict(TL=[450,230,720,-3],TR=[1480,230,720,3],ML=[340,480,520,-3],MR=[1600,500,520,3],BL=[480,965,820,-2],BR=[1440,965,820,2],T=[960,130,1300,0],B=[960,985,1450,0],LL=[330,800,520,-3],RR=[1600,800,520,3])
P['XR']=[1650,480,440,3];P['XL']=[290,480,440,-3];P['BW']=[660,985,1150,-1];P['MLw']=[400,470,640,-3];P['LLw']=[390,830,640,-3];P['TLs']=[340,240,520,-4];P['TRs']=[1600,240,520,4]
# mulai, adegan, kamera, transisi, fokus potret, posisi landscape, posisi potret, kalimat ('/' = caption baru, *kata* = sorotan)
Z=[
(0,'judul',[960,560,1.12,960,540,1.0],'c',960,'','',''),
(6.6,'cermin',[1000,520,1.0,960,500,1.16],'g',985,'MR','B','Seringkali aku *berkata,*'),
(11.4,'pujian',[960,620,1.22,960,540,1.0],'w',960,'TLs MR','T B','ketika semua orang / *memuji* milikku,'),
(17.0,'kado',[960,560,1.0,960,560,1.18],'o',985,'ML TRs','T B','bahwa sesungguhnya / ini hanyalah *titipan.*'),
(22.7,'mobil',[1040,600,1.16,940,560,1.0],'w',985,'TLs BR','T B','Bahwa *mobilku* / hanyalah titipan-Nya.'),
(27.2,'rumah',[960,520,1.0,960,540,1.16],'a',975,'ML RR','T B','Bahwa *rumahku* / hanyalah titipan-Nya.'),
(31.5,'harta',[960,620,1.25,960,560,1.02],'g',985,'ML TRs','T B','Bahwa *hartaku* / hanyalah titipan-Nya.'),
(36.5,'putra',[1000,560,1.0,940,600,1.2],'y',945,'LL MR','T B','Bahwa *putraku* / hanyalah titipan-Nya.'),
(41.7,'tanya',[960,540,1.0,980,560,1.16],'x',1000,'ML','B','Tetapi, mengapa aku tak pernah *bertanya:*'),
(46.5,'cahaya',[960,480,1.15,960,560,1.0],'g',960,'MR','B','Mengapa Dia *menitipkan* padaku?'),
(50.0,'kunci',[1000,560,1.0,960,520,1.2],'w',1010,'ML','B','*Untuk apa* Dia menitipkan ini padaku?'),
(54.1,'label',[960,560,1.15,960,580,1.0],'k',960,'LL','T','Dan kalau bukan *milikku,*'),
(57.7,'benih',[1000,560,1.0,1000,540,1.16],'y',1045,'MLw','B','apa yang harus *kulakukan* untuk milik-Nya itu?'),
(61.7,'ember',[960,480,1.0,960,600,1.18],'x',990,'ML','B','Adakah aku memiliki *hak*'),
(65.6,'kupu',[960,640,1.18,960,520,1.0],'o',960,'MR','B','atas sesuatu yang *bukan* milikku?'),
(69.0,'berat',[1040,560,1.0,900,540,1.12],'g',965,'ML','B','Mengapa hatiku justru terasa *berat,*'),
(72.3,'tarik',[960,520,1.0,960,500,1.16],'x',1000,'LLw','B','ketika titipan itu *diminta kembali* oleh-Nya?'),
(76.95,'petir',[960,560,1.0,980,600,1.2],'w',1010,'LL MR','T B','Ketika diminta kembali, / kusebut itu sebagai *musibah,*'),
(82.4,'ujian',[1000,540,1.0,960,560,1.1],'k',955,'LL','B','kusebut itu sebagai *ujian,*'),
(85.0,'domino',[900,600,1.0,1020,600,1.15],'w',1070,'ML','B','kusebut itu sebagai *petaka,*'),
(88.2,'megafon',[1000,540,1.12,940,540,1.0],'z',960,'RR','B','kusebut itu sebagai *panggilan* apa saja'),
(92.4,'lukis',[960,540,1.0,900,520,1.2],'p',980,'ML','B','untuk melukiskan kalau itu adalah *derita.*'),
(97.4,'doa',[960,500,1.0,980,600,1.18],'g',985,'ML','T','Ketika aku *berdoa,*'),
(100.5,'daftar',[960,400,1.14,960,560,1.0],'a',985,'ML','B','kuminta titipan yang cocok dengan *hawa nafsuku.*'),
(104.7,'koinhujan',[980,560,1.0,980,520,1.12],'x',985,'BR','B','Aku ingin lebih banyak *harta,*'),
(107.8,'menara',[960,700,1.15,960,480,1.0],'w',1000,'MR','B','ingin lebih banyak *mobil,*'),
(110.1,'karpet',[960,560,1.12,960,520,1.0],'y',965,'ML','B','lebih banyak *popularitas,*'),
(112.5,'tolak',[1000,540,1.0,940,520,1.1],'g',980,'BL MR','T B','dan kutolak *sakit,* / kutolak *kemiskinan,*'),
(117.0,'palu',[960,520,1.12,980,600,1.0],'z',1010,'TLs MR','T B','seolah semua “derita” / adalah *hukuman* bagiku.'),
(122.0,'matematika',[900,440,1.14,960,540,1.0],'g',880,'BW','B','Seolah keadilan dan kasih-Nya harus berjalan seperti *matematika:*'),
(128.5,'perisai',[960,640,1.2,960,540,1.0],'x',965,'LL RR','T B','Aku rajin *beribadah,* / maka selayaknyalah derita *menjauh* dariku,'),
(134.75,'ban',[900,560,1.0,1020,580,1.14],'w',1045,'TLs','B','dan *nikmat dunia* kerap menghampiriku.'),
(138.7,'timbang',[960,520,1.0,960,500,1.15],'k',960,'ML','B','Kuperlakukan Dia seolah mitra *dagang,*'),
(142.55,'bungalayu',[960,560,1.0,920,600,1.16],'g',930,'MR','B','dan bukan *kekasih.*'),
(144.9,'poin',[960,540,1.18,960,540,1.0],'z',960,'LL','B','Kuminta Dia membalas *“perlakuan baikku”,*'),
(148.85,'amplop',[1000,560,1.0,960,520,1.14],'w',985,'BW','B','dan *menolak* keputusan-Nya yang tak sesuai keinginanku.'),
(153.4,'gusti',[960,420,1.0,960,560,1.2],'y',970,'ML','B','*Gusti,*'),
(156.45,'planet',[960,560,1.12,960,540,1.0],'x',970,'TLs RR','T B','padahal tiap hari kuucapkan, / *hidup dan matiku* hanya untuk beribadah.'),
(162.75,'satu',[960,540,1.0,960,540,1.12],'o',960,'XL','B','“Ketika langit dan bumi *bersatu,*'),
(166.3,'lepas',[960,560,1.15,960,540,1.0],'p',970,'RR','B','bencana dan keberuntungan *sama saja.”*'),
]
END=173.0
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
