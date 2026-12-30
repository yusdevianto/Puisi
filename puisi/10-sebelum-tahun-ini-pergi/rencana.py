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
def kam(c):
    k,*q=c.split(',');x,y=map(int,q or ('960','580'))
    return {'I':[960,545,1.0,x,y,1.12],'O':[x,y,1.12,960,545,1.0],'G':[900,y,1.04,1020,y,1.1],'H':[1020,y,1.1,900,y,1.04]}[k]
Z=[
(0,'ujungtahun','I,960,560','g',960,'A BB','T B','Malam *ini…* / tahun yang panjang itu akhirnya sampai di *ujungnya.*'),
(6.00,'jendelamalam','O,960,540','x',960,'KI','T','Tidak ada yang benar-benar siap mengucapkan selamat *tinggal,*'),
(11.70,'menangis','I,960,600','n',960,'BB','B','bahkan pada tahun yang pernah membuat kita *menangis.*'),
(16.50,'bukujanji','I,960,580','g',960,'A','T','Di awal tahun, kita pernah berjanji akan menjadi lebih *baik.*'),
(22.40,'tulisharapan','G,960,560','x',960,'BB','B','Kita pernah menulis *harapan* dengan penuh keyakinan.'),
(26.90,'persimpangan','O,960,560','x',960,'A','T','Lalu hidup datang dengan caranya *sendiri,*'),
(31.40,'kertasrencana','I,980,560','w',960,'KI BB','T B','mengubah *rencana,* / menguji *kesabaran,*'),
(35.90,'pohonteguh','I,960,540','x',960,'BB','B','dan mengajarkan kita arti *bertahan.*'),
(39.40,'langkahberat','G,960,600','g',960,'A','T','Ada hari-hari yang terasa begitu *berat,*'),
(42.95,'bangunpagi','I,960,580','x',960,'A','T','sampai bangun pagi saja membutuhkan *keberanian.*'),
(46.70,'malamsunyi','O,960,540','n',960,'A','T','Ada malam-malam yang begitu *sunyi,*'),
(49.90,'bertanyahati','I,960,560','x',960,'KI BB','T B','sampai kita bertanya dalam *hati,* / "Sampai kapan harus *sekuat* ini?"'),
(55.90,'lihatlah','I,960,540','y',960,'A BB','T B','Namun *lihatlah…* / kita masih di *sini.*'),
(60.10,'bernapas','O,960,540','x',960,'BB','B','Masih *bernapas.*'),
(62.30,'bukamata','I,960,560','x',960,'A','T','Masih diberi kesempatan membuka *mata,*'),
(65.40,'orangdisayang','G,960,580','x',960,'BB','B','melihat orang-orang yang kita *sayangi,*'),
(68.05,'pulangrumah','O,960,560','x',960,'A','T','dan pulang ke rumah yang *sama.*'),
(70.90,'doaditangguh','I,960,540','g',960,'A','T','Ada *doa* yang belum dijawab tahun ini.'),
(74.40,'rencanaditunda','H,960,560','x',960,'BB','B','Ada rencana yang harus *ditunda* sekali lagi.'),
(77.95,'payungdatang','G,960,560','x',960,'A','T','Tetapi ada juga *pertolongan* yang datang diam-diam,'),
(81.80,'cahayataksangka','I,960,520','y',960,'BB','B','dari arah yang tidak pernah kita *sangka.*'),
(85.30,'telapakkosong','O,960,580','g',960,'A','T','Mungkin tahun ini tidak memberi semua yang kita *minta.*'),
(89.80,'bungatumbuh','I,960,600','x',960,'BB','B','Tetapi tahun ini juga tidak mengambil *segalanya.*'),
(93.80,'syukurkecil','I,960,560','x',960,'A BB','T B','Dan untuk itu saja, / sudah ada alasan untuk berterima *kasih.*'),
(99.60,'kuncitahun','I,960,560','g',960,'A','T','Sebelum tahun ini *pergi,*'),
(102.50,'ingatyangtinggal','O,960,560','x',960,'BB','B','coba ingat lagi siapa saja yang tetap *tinggal.*'),
(107.60,'tertawabersama','G,960,580','x',960,'A','T','Bukan mereka yang hanya datang saat kita *tertawa,*'),
(111.40,'genggamtangan','I,960,560','n',960,'BB','B','melainkan mereka yang tetap *menggenggam* tangan kita'),
(115.35,'hujandibawahpayung','I,960,580','x',960,'A','T','ketika hidup terasa tidak *baik-baik* saja.'),
(118.90,'pasangansederhana','G,960,560','g',960,'A','T','Pasangan yang mungkin tidak pandai berkata *manis,*'),
(122.85,'makanmalam','I,960,580','x',960,'BB','B','tetapi selalu memastikan kita *makan* dan beristirahat.'),
(126.80,'rumahramai','O,960,560','x',960,'A','T','*Anak-anak* yang membuat rumah tidak pernah benar-benar sepi,'),
(130.80,'tawaanak','I,960,580','y',960,'BB','B','tetapi *tawa* merekalah yang membuat lelah terasa ringan.'),
(134.65,'doaortu','I,960,560','g',960,'A','T','*Orang* tua yang doanya tidak pernah kita dengar,'),
(139.00,'cahayalangkah','O,960,540','x',960,'BB','B','tetapi selalu sampai lebih *dulu* daripada langkah kita.'),
(143.30,'kursikosong','I,960,580','g',960,'A','T','Dan ada pula yang tahun ini harus kita *relakan.*'),
(147.65,'bingkaikenangan','I,960,540','n',960,'BB','B','Seseorang yang dulu begitu *dekat,*'),
(150.45,'namadalamdoa','O,960,540','x',960,'A','T','kini hanya tinggal *nama* dalam doa.'),
(153.40,'lukataksembuh','I,960,580','x',960,'BB','B','*Kehilangan* itu tidak pernah benar-benar sembuh.'),
(156.95,'hidupdenganrindu','H,960,560','x',960,'A','T','Kita hanya belajar hidup berdampingan dengan *rindunya.*'),
(160.95,'daftarbelum','I,960,560','g',960,'A BB','T B','Maka malam ini, / jangan hanya menghitung apa yang belum *tercapai.*'),
(166.90,'pelukhangat','I,960,560','x',960,'A','T','Hitung juga siapa yang masih bisa kita *peluk,*'),
(170.85,'teleponmalam','G,960,560','x',960,'BB','B','siapa yang masih bisa kita *telepon,*'),
(173.45,'menunggupulang','O,960,560','x',960,'A','T','dan siapa yang masih *menunggu* kita pulang.'),
(176.65,'kalenderberganti','I,960,560','w',960,'BB','B','Karena tahun boleh *berganti,*'),
(179.25,'menunggujauh','O,960,560','n',960,'A','T','tetapi orang-orang tercinta tidak selalu *menunggu.*'),
(183.40,'fajarbaru','I,960,540','y',960,'A BB','T B','Untuk tahun yang akan datang, / kita tidak perlu meminta hidup yang *sempurna.*'),
(190.00,'hatilapang','O,960,560','x',960,'A','T','Cukup mintalah *hati* yang lebih lapang,'),
(193.15,'duajendela','G,960,540','x',960,'KI BB','T B','agar tidak mudah *membandingkan* hidup sendiri / dengan hidup orang lain.'),
(197.90,'tubuhsehat','I,960,560','x',960,'A','T','Cukup mintalah *tubuh* yang sehat,'),
(200.45,'bekerjaibadah','H,960,560','x',960,'A BB','T B','agar masih bisa *bekerja,* / *beribadah,*'),
(204.60,'menemanicinta','I,960,560','x',960,'BB','B','dan menemani orang-orang yang kita *cintai.*'),
(207.95,'rezekiberkah','I,960,580','g',960,'A','T','Cukup mintalah *rezeki* yang berkah,'),
(211.25,'rumahhangat','O,960,560','x',960,'A BB','T B','meskipun tidak selalu *banyak,* / tetapi cukup untuk membuat rumah tetap *hangat.*'),
(217.45,'ujiandepan','I,960,540','g',960,'A','T','Dan jika tahun depan tetap membawa *ujian,*'),
(221.45,'tidaksendirian','G,960,560','x',960,'BB','B','semoga kita tidak menjalaninya *sendirian.*'),
(225.15,'tanganerat','I,960,560','x',960,'A','T','Semoga masih ada *tangan* yang menggenggam,'),
(229.25,'bahubersandar','I,960,560','x',960,'BB','B','masih ada *bahu* untuk bersandar,'),
(232.00,'lenterapulang','O,960,560','x',960,'A','T','dan masih ada *rumah* untuk pulang.'),
(235.45,'lambaikanlama','G,960,540','g',960,'A BB','T B','Selamat *tinggal,* / tahun yang telah mengajarkan kami bertahan.'),
(240.05,'lukajadibunga','I,960,580','p',960,'A','T','Terima kasih untuk setiap *luka* yang membuat kami dewasa,'),
(244.35,'bahagiakecil','O,960,580','x',960,'BB','B','dan untuk setiap kebahagiaan *kecil* yang sering kami lupa syukuri.'),
(249.50,'selamatdatang','I,960,520','y',960,'A BB','T B','Selamat *datang,* / tahun yang baru.'),
(252.65,'jalanfajar','G,960,560','x',960,'A','T','Kami tidak tahu apa yang akan kamu *bawa.*'),
(255.50,'janjimalam','I,960,560','x',960,'BB','B','Tetapi malam ini kami *berjanji* satu hal:'),
(258.85,'menghargaiwaktu','I,960,560','x',960,'A','T','kami akan lebih menghargai *waktu,*'),
(261.45,'jagakeluarga','G,960,560','x',960,'BB','B','lebih menjaga orang-orang *tercinta,*'),
(263.85,'terimakasih','I,960,560','x',960,'A','T','dan lebih sering mengucapkan terima *kasih,*'),
(266.60,'penutupkenangan','O,960,540','n',960,'BB','B','sebelum semuanya hanya menjadi *kenangan.*'),
]
Z=[(z[0],z[1],kam(z[2]) if isinstance(z[2],str) else z[2],*z[3:]) for z in Z]
Z=[(round(z[0]+(OFF if n else 0),2),)+z[1:] for n,z in enumerate(Z)]
END=274.0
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
T=[z[0] for z in Z]+[END];d=[b-a for a,b in zip(T,T[1:])];print('OK',len(Z),'shots, max:',round(max(d),2),'min:',round(min(d),2),'lines:',len(LN))
