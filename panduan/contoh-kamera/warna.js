// CONTOH ANGLE & KAMERA gaya WARNA: satu adegan untuk tiap kode. Ini contoh cara menggambar, BUKAN untuk disalin utuh:
// tiap puisi tetap memakai tokoh, tempat, dan benda baru. Kode kameranya ada di komentar. Penjelasan: panduan/kamera.md
Object.assign(S,{
// 'BAWAH,960': tokoh besar dan terpotong di bawah, gedung menyempit ke atas
k_bawah:o=>pl(bg(P3)+sun(960,250,150,P4,Y3)+cA(420,250,.8,'#ffffff',Y4)+cA(1500,190,.7,'#ffffff',Y4),.1)+pl(gedungMiring(560,250,560,90,B4,Y3)+gedungMiring(1370,250,600,-90,B4,Y3),.3)+pl(gedungMiring(250,430,900,170,B3)+gedungMiring(1680,460,960,-190,B2),.42)+pl(figH({who:'r',x:960,y:1330,z:1.95,f:1,K:[[12,2],[-14,-16]],A:[-14,8],B:[24,44],nod:-14,lean:-4,mood:'tekad',wind:14,ns:1}),.7),
// 'ATAS,960,540': alas memenuhi layar (tidak ada langit), tokoh berbaring
k_atas:o=>pl(bg(B4)+[[180,190],[420,900],[820,90],[1130,1000],[1560,140],[1790,820],[1760,470],[130,600]].map((q,i)=>bungaA(q[0],q[1],1.25,i%2?P1:P4)).join(''),.3)+pl(tikar(960,540)+tidur({who:'r',K:[[7,2],[-9,-5]],A:[70,118],B:[-46,-66],mood:'damai'},330,620,76)+tidur({who:'d',K:[[10,4],[-7,-3]],A:[40,66],B:[-70,-112],mood:'senyum'},1650,830,-74),.6),
// 'BAHU': punggung besar di depan (d 1) otomatis buram, lawan bicara tajam
k_bahu:o=>pl(bg(P2)+papan(P3)+win(1240,110,420,430,Y3,c(1540,260,70,Y1)),.15)+pl(rc(-300,930,2600,400,B2),.4)+pl(figH({who:'r',x:1180,y:1500,z:1.7,depan:1,ns:1,A:[34,-128],B:[-34,128],mood:'haru',nod:3}),.7)+pl(blk('d',560,1290,3.7),1),
// 'INTIP,960,560': celah pintu di depan (d 1), tokoh tidak tahu sedang dilihat
k_intip:o=>pl(bg(B1)+papan(B2)+win(1050,140,300,330,N,moon(1190,280,52)),.15)+pl(rc(-300,840,2600,600,N)+rc(-300,840,2600,8,B3)+p('M1050 470H1350L1180 1000H640Z',B4,'opacity=".28"'),.42)+pl(F('r',900,960,.98,{f:1,pose:'knees',A:[70,64],B:[76,66],nod:20+2*sin(TT*2),mood:'tersedu'}),.7)+pl(celahPintu(),1),
// 'MATA,960,600': dunia dari mata tokoh, hanya tangannya yang terlihat
k_mata:o=>pl(bg(P3)+sun(960,330,140,'#ffc3d6',Y3)+hills(700,P2,1,70)+rc(-300,700,2600,900,B3)+p('M900 700H1020L1500 1300H420Z',Y3)+pohon(330,820,1.2,B2,B3,B1)+pohon(1600,820,1.3,B2,B3,B1),.3)+pl(fotoTangan(rc(-296,0,592,82,B4)+g(figH({who:'r',x:225,y:640,z:.92,depan:1,ns:1,mood:'tertawa',A:[10,14],B:[-10,-14]})+figH({who:'d',x:385,y:650,z:.92,depan:1,ns:1,mood:'senyum',A:[10,14],B:[-10,-14]}),'translate(-296 -268)')),.75),
// 'DETAIL,960,540': satu wajah atau satu benda memenuhi layar
k_detail:o=>pl(bg(B2),.1)+pl(mukaDekat({who:'r',mood:'haru',nod:4}),.72),
// 'JAUH': tokoh kecil sekali, dunia besar
k_jauh:o=>pl(bg(N)+stars(90,900)+moon(1180,420,300),.1)+pl(hills(960,B1,2,120),.35)+pl(p('M-400 1010Q700 760 1160 850Q1600 930 2400 900V1500H-400Z',B2)+ln('M-400 1010Q700 760 1160 850Q1600 930 2400 900',N,6)+figH({who:'r',x:1080,y:842,z:.27,f:1,K:[[3,0],[-4,-4]],A:[4,10],nod:-10,mood:'rindu',wind:16}),.7),
// 'PANTUL,960,640': tokoh hanya kaki, wajahnya terlihat di genangan
k_pantul:o=>pl(bg(B2)+[...Array(8)].map((_,i)=>ln(`M-300 ${40+i*180}H2300`,B1,7)+[...Array(9)].map((_,j)=>ln(`M${j*300+(i%2)*150-280} ${40+i*180}v180`,B1,7)).join('')).join(''),.6)+pl(genangan(figH({who:'r',x:960,y:250,z:1.12,K:[[5,2],[-6,-8]],A:[8,18],mood:'rindu',nod:10,ns:1,wind:5}),250,{isi:c(1420,820,120,Y3)+cA(420,700,.8,P4,'#fff')}),.6),
// 'FOKUS': surat (d 1) tajam dulu, lalu fokus pindah ke wajah (d .6). 'FOKUS_BALIK' kebalikannya
k_fokus:o=>pl(bg(Y3)+papan(Y4)+win(1130,120,470,430,B4,cA(1380,390,.5,'#ffffff','#ffffff')),.15)+pl(figH({who:'d',x:1210,y:1420,z:1.55,depan:1,ns:1,A:[8,14],B:[-8,-14],nod:10,mood:'haru'}),.6)+pl(rc(-300,930,2600,500,P2)+rc(-300,930,2600,9,N)+g(orc(-250,-170,500,340,Y4,8,10)+ln('M-190 -90H120M-190 -30H180M-190 30H60',B3,14)+heart(150,90,.9,P1),'translate(700 800) rotate(-9)'),1),
// 'NAIK,960,690': mulai dekat di tokoh, terbuka ke seluruh kota. Tokohnya digambar kecil
k_naik:o=>pl(bg(P2)+c(960,250,210,P3)+c(960,250,140,Y4)+cA(300,240,.8,'#ffffff',Y4)+cA(1650,200,.7,'#ffffff',Y4),.1)+pl(rc(-300,690,2600,900,B4)+suarkota(720,B3,Y2,6),.3)+pl(rc(-300,700,2600,900,B2)+[0,1,2,3,4,5,6].map(i=>rumahS(i*330-20,800+(i%2)*22,.62,[Y3,P4,B5][i%3],[P1,B3,P2][i%3])).join(''),.44)+pl(p('M-900 1000Q960 780 2900 1000V2400H-900Z',B1)+ln('M-900 1000Q960 780 2900 1000',N,7)+figH({who:'r',x:960,y:900,z:.62,f:1,A:[4,10],K:[[3,0],[-5,-6]],nod:-8,mood:'rindu',wind:9}),.8),
// 'TEMBUS,1090,565' ke tengah jendela, lalu adegan sesudahnya bertransisi 't'
k_luar:o=>pl(bg(N)+stars(60,500)+moon(330,190,70),.1)+pl(rc(-900,1040,4000,900,B1)+orc(500,300,1180,900,B3,0,10)+ol('M400 320L1090 -60L1780 320Z',P1,10)+orc(620,640,240,460,P2,8,9)+c(820,870,14,Y1)+rc(925,400,330,330,Y3)+`<clipPath id="jT"><rect x="925" y="400" width="330" height="330"/></clipPath><g clip-path="url(#jT)">${figH({who:'d',x:1110,y:880,z:.62,ns:1,A:[40,134],B:[30,130],nod:12,mood:'rindu'})}</g>`+rc(925,400,330,330,'none',6,`stroke="${N}" stroke-width="24"`)+rc(925,400,330,330,'none',6,`stroke="${P1}" stroke-width="12"`),.8),
k_dalam:o=>pl(bg(Y3)+papan(Y4)+orc(300,150,280,330,B4,8,9)+heart(440,320,1.3,P1),.15)+pl(figH({who:'d',x:1010,y:1390,z:1.6,ns:1,A:[40,134],B:[30,130],nod:12,mood:'rindu'})+rc(-300,1000,2600,400,Y1)+rc(-300,1000,2600,9,N),.7),
// 'IKUT,960,560': tokoh berjalan di tempat (x tetap), dunia yang bergulir. Lapisan dekat lebih cepat
k_ikut:o=>pl(bg(B5)+c(1500,230,100,Y1),.1)+pl(gulir(60,[0,480,960,1440,1920].map((x,i)=>rumahS(x+240,860,.9,[Y3,P4,B5][i%3],[P1,B3,P2][i%3])).join('')),.4)+pl(rc(-300,840,2600,600,P3)+rc(-300,840,2600,8,N)+gulir(170,[0,1,2].map(i=>lamp(400+i*800,890,520)).join('')),.5)+pl(jalan({who:'r',x:940,y:985,z:1.12,f:1,mood:'tekad',wind:12}),.72)+pl(gulir(330,[0,1].map(i=>rc(420+i*1200,-300,110,1700,N)+c(475+i*1200,-60,300,B1)+c(700+i*1200,0,200,B2)).join('')),1),
// 'TIGA,960,480': arahkan x,y ke wajah; tiga jarak dalam satu gambar tanpa ganti adegan
k_tiga:o=>pl(bg(B3)+c(960,300,420,B4)+hills(800,B2,2,80),.7)+pl(rc(-300,880,2600,900,B1)+rc(-300,880,2600,8,N)+lamp(1420,900,560)+bench(900,940,1.15)+figH({who:'r',x:960,y:960,z:.92,depan:1,ns:1,A:[8,16],B:[-8,-16],nod:5+2*sin(TT*1.6),mood:'tersedu'}),.8)+pl(rain(90),.8),
// transisi 's' dari k_sapu1 ke k_sapu2: menyapu dari satu orang ke orang lain
k_sapu1:o=>pl(bg(P3)+papan(P4)+win(1180,120,360,400,Y3),.15)+pl(rc(-300,900,2600,500,P1)+rc(-300,900,2600,9,N),.4)+pl(figH({who:'r',x:880,y:1300,z:1.45,f:1,ns:1,A:[60,150],B:[10,20],mood:'kaget',nod:-3}),.7),
k_sapu2:o=>pl(bg(B2)+papan(B3)+win(330,120,360,400,N,moon(510,300,50)),.15)+pl(rc(-300,900,2600,500,B1)+rc(-300,900,2600,9,N),.4)+pl(figH({who:'d',x:1060,y:1300,z:1.45,ns:1,A:[10,20],B:[-6,8],mood:'sedih',nod:10}),.7),
});
