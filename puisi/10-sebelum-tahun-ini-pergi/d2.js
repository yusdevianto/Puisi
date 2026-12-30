// Puisi 10: adegan 18 - 35
Object.assign(S,{
// 18. "Ada doa yang belum dijawab tahun ini."
doaditangguh:()=>[
 ...kamar('ungu',L=>{
  jendela(L,672,108,290,290,{p:'malam',tirai:'#906c8e',mt:1,seed:18});
  cahaya(L,kur('!528,108 !816,108 !920,660 !420,660'),.32,'#ffefc4');
 },L=>{sajadah(L,672,704,290,78,['#5f8c7f','#3f625a']);bay(L,672,718,90,.48)}),
 Q('sa',672,{y:714,pose:'berlutut',s:1.08,raut:'pejam',nod:-10,A:[72,134],B:[66,128],T:'buka',U:'buka'}),
 lenteraNaik(5,.32,52),
 debu(20,'#fff0cc',.9)
],
// 19. "Ada rencana yang harus ditunda sekali lagi."
rencanaditunda:()=>[
 ...kamar('hangat',L=>{
  kalender(L,500,248,.9,'31',-3);
  jamD(L,850,218,52,290,140);
 },L=>bay(L,672,724,180)),
 lap(.66,L=>{meja(L,672,560,400,158);koper(L,806,562,.62);bukuT(L,596,544,128,74,-6);cangkir(L,694,560,.74)}),
 Q('ba',548,{y:720,pose:'duduk',hip:-142,raut:'sedih',nod:10,A:[44,86],d:.6}),
 debu(16,'#ffe8bc',.88)
],
// 20. "Tetapi ada juga pertolongan yang datang diam-diam,"
payungdatang:()=>[
 LG('hujan',672,260,{r:0,gelap:1}),
 lap(.35,L=>kota(L,{seed:28,p:'hujan',y:604,t:[100,230],nyala:.36})),
 lap(.55,L=>{ubin(L,{y:604,p:'hujan'});bay(L,672,722,126,.55)}),
 Q('sa',624,{y:722,s:1.08,raut:'kaget',nod:-4,A:[12,24]}),
 Q('ba',722,{y:722,s:1.1,hadap:-1,raut:'senyum',A:[98,162],T:'genggam'}),
 lap(.76,L=>payung(L,666,298,1.34,['#d98e62','#9a5448'],-4),naik(1.5,1.8),1.4),
 hujan(115,.9,.44)
],
// 21. "dari arah yang tidak pernah kita sangka."
cahayataksangka:()=>[
 LG('fajar',672,260,{r:174,w:['#fffce8','#ffe2a2']}),
 lap(.3,L=>bukit(L,590,46,...BK.fajar,29)),
 lap(.46,L=>{L.cat(kur('!540,-90 !804,-90 !960,760 !384,760'),'#fff0b8',{op:.35,buram:14,tepi:0});}),
 lap(.56,L=>{L.titik('bidang',[-90,614,1434,850],...TN.fajar,672,626,520,1.5);rumput(L,626,830,78,RM.fajar,16);bay(L,672,718,120,.45)}),
 Q('sa',672,{y:716,v:'depan',s:1.1,raut:'senyum',nod:-10,A:[28,118],B:[28,118]}),
 burung(17,.26,5,320,165,24),
 debu(30,'#fff5d0',.94)
],
// 22. "Mungkin tahun ini tidak memberi semua yang kita minta."
telapakkosong:()=>[
 LG('lembayung',672,300,{r:128}),
 lap(.35,L=>bukit(L,590,52,...BK.lembayung,31)),
 lap(.55,L=>{L.titik('bidang',[-90,616,1434,850],...TN.lembayung,672,630,520,1.5);rumput(L,628,830,68);bay(L,672,720,90)}),
 Q('ba',660,{y:718,s:1.12,raut:'tenang',nod:10,A:[64,108],B:[58,100],T:'buka',U:'buka'}),
 kelopak(10,['#e6b8a8','#c48ea0','#fbd0a6'],.9,1,45)
],
// 23. "Tetapi tahun ini juga tidak mengambil segalanya."
bungatumbuh:()=>[
 LG('senja',672,310,{r:152}),
 lap(.32,L=>bukit(L,584,48,...BK.senja,34)),
 lap(.55,L=>{L.titik('bidang',[-90,612,1434,850],...TN.senja,672,626,520,1.5);rumput(L,624,830,85);bungaL(L,672,684,1.9,['#f09a8c','#ffe4b8']);bungaL(L,614,700,1.25,['#f5c07c','#fff0c4']);bungaL(L,732,704,1.35,['#e58a86','#fbd3a6']);bay(L,672,718,120,.5)}),
 Q('sa',548,{y:720,pose:'berlutut',s:1.0,raut:'senyum',nod:12,A:[52,96],T:'buka'}),
 nyala(672,630,110,'#ffe7a8',.64,.45),
 debu(24,'#fff4cc',.9)
],
// 24. "Dan untuk itu saja, sudah ada alasan untuk berterima kasih."
syukurkecil:()=>[
 taman('pagi',{x:672,y:280,r:160,sd:38,isi:L=>{bay(L,672,720,160,.45)}}),
 Q('sa',622,{y:718,s:1.08,raut:'damai',A:[24,116],B:[20,110],nod:-6}),
 Q('ba',726,{y:718,s:1.1,hadap:-1,raut:'senyum',A:[24,116],B:[20,110],nod:-6}),
 lap(.76,L=>hati(L,674,404,.82,['#f3b868','#ffe8a4']),naik(3,1.8),1.4),
 debu(28,'#fff6d0',.94)
],
// 25. "Sebelum tahun ini pergi,"
kuncitahun:()=>[
 LG('senja',672,330,{r:162}),
 lap(.3,L=>laut(L,536,'senja',672)),
 lap(.6,L=>{L.isi(kur('!540,564 !804,564 !930,850 !414,850'),'#b98362','#7f5348',[672,564,672,850],2);for(const[y,a,b]of[[596,528,816],[634,510,834],[680,490,854],[734,468,876]])L.garis([[a,y],[b,y]],1.6,T1,{op:.7});bay(L,672,714,130,.55)}),
 Q('sa',622,{y:716,v:'belakang',s:1.06}),
 Q('ba',722,{y:716,v:'belakang',s:1.08}),
 burung(23,.26,5,240,170,22),
 debu(22,'#fff2c4',.9)
],
// 26. "coba ingat lagi siapa saja yang tetap tinggal."
ingatyangtinggal:()=>[
 ...kamar('hangat',L=>{
  bingkai(L,440,226,120,136,L=>mini10(L,0,54,.92,'sa','ba',24),-3);
  bingkai(L,672,194,138,148,L=>{mini10(L,-26,58,.86,'sa','ba',22);mini10(L,28,60,.62,'ka','la',18)},0);
  bingkai(L,904,228,120,136,L=>mini10(L,0,54,.9,'ot1','ot2',24),3);
 },L=>bay(L,672,720,120)),
 lampuGantung(672,175),
 Q('sa',672,{y:718,v:'belakang',s:1.1,nod:-8}),
 nyala(672,188,150,'#ffe4a0',.6,.48),
 debu(20,'#fff3c4',.9)
],
// 27. "Bukan mereka yang hanya datang saat kita tertawa,"
tertawabersama:()=>[
 kota2('senja',{x:672,y:280,r:130,sd:41,isi:L=>bay(L,672,720,260,.5)}),
 Q('ba',510,{y:720,s:1.02,raut:'bahagia',A:[44,108]}),
 Q('sa',618,{y:720,s:1.0,raut:'bahagia',hadap:-1,A:[44,108]}),
 Q('sh',742,{y:720,s:1.0,raut:'bahagia',hadap:-1,A:[52,118]}),
 Q('sh',852,{y:720,s:.98,raut:'senyum',hadap:-1,A:[18,52]}),
 debu(20,'#ffeab4',.9)
],
// 28. "melainkan mereka yang tetap menggenggam tangan kita"
genggamtangan:()=>[
 LG('lembayung',672,300,{r:136}),
 lap(.32,L=>bukit(L,590,48,...BK.lembayung,43)),
 lap(.54,L=>{L.titik('bidang',[-90,614,1434,850],...TN.lembayung,672,626,520,1.5);bay(L,672,720,130,.5)}),
 Q('sa',620,{y:718,s:1.16,raut:'tenang',A:[56,82],T:'genggam'}),
 Q('ba',726,{y:718,s:1.18,hadap:-1,raut:'tenang',A:[56,82],T:'genggam'}),
 nyala(673,540,95,'#ffe6a8',.74,.52),
 debu(22,'#fff0c8',.9)
],
// 29. "ketika hidup terasa tidak baik-baik saja."
hujandibawahpayung:()=>[
 LG('hujan',672,260,{r:0,gelap:1}),
 lap(.35,L=>kota(L,{seed:45,p:'hujan',y:606,t:[100,235],nyala:.4})),
 lap(.55,L=>{ubin(L,{y:606,p:'hujan'});lampuJalan(L,920,680,380,1);bay(L,672,722,126,.55)}),
 nyala(920,300,140,'#ffe3a0',.58,.5),
 Q('sa',628,{y:720,s:1.06,raut:'sedih',nod:10,A:[36,92]}),
 Q('ba',716,{y:720,s:1.08,hadap:-1,raut:'tenang',A:[98,162],T:'genggam'}),
 lap(.76,L=>payung(L,668,298,1.4,['#6d8fb0','#446086'],-3),naik(1.4,1.8),1.4),
 hujan(130,.92,.48)
],
// 30. "Pasangan yang mungkin tidak pandai berkata manis,"
pasangansederhana:()=>[
 ...kamar('hangat',L=>{
  jendela(L,360,126,200,250,{p:'senja',tirai:'#c97a6e',mt:1,seed:48});
  bingkai(L,940,220,120,130,L=>mini10(L,0,50,.92,'sa','ba',24),3);
 },L=>bay(L,672,722,180,.5)),
 lap(.56,L=>sofa(L,672,718,410,['#7f9a94','#546c68'])),
 Q('ba',612,{y:728,pose:'duduk',hip:-142,raut:'tenang',A:[26,74]}),
 Q('sa',730,{y:728,pose:'duduk',hip:-142,hadap:-1,raut:'senyum',lean:8,A:[26,74]}),
 lampuGantung(672,175),
 nyala(672,188,145,'#ffe6a4',.6,.48),
 debu(18,'#fff3c4',.9)
],
// 31. "tetapi selalu memastikan kita makan dan beristirahat."
makanmalam:()=>[
 ...kamar('krem',L=>{
  jendela(L,980,118,220,250,{p:'malam',tirai:'#c97a6e',mt:1,seed:50});
 },L=>{bay(L,672,726,220,.52);kursi(L,486,722,1.02,0);kursi(L,858,722,1.02,1)}),
 lampuGantung(672,165),
 Q('ba',502,{y:722,pose:'duduk',hip:-140,raut:'senyum',A:[48,88],T:'genggam',d:.64}),
 Q('sa',842,{y:722,pose:'duduk',hip:-140,hadap:-1,raut:'bahagia',A:[42,84],d:.64}),
 lap(.72,L=>mejaMakan(L,672,566,420,154)),
 uap(672,538,.74,3,.5),
 nyala(672,180,165,'#ffe49c',.6,.52),
 debu(18,'#fff4cc',.9)
],
// 32. "Anak-anak yang membuat rumah tidak pernah benar-benar sepi,"
rumahramai:()=>[
 ...kamar('krem',L=>{
  jendela(L,350,120,210,250,{p:'senja',tirai:'#e2a07a',mt:1,seed:53});
  bingkai(L,960,220,130,130,L=>mini10(L,0,52,.92,'sa','ba',24),2);
 },L=>{bay(L,672,722,230,.46);L.cat(bulat(672,704,240,36),'#d99c7c',{ke:'#a86c60',arah:[672,668,672,740],tepi:.2})}),
 Q('ka',576,{y:714,s:.76,raut:'bahagia',A:[98,144],B:[86,128],gA:t=>8*Sn(t*5)}),
 Q('la',770,{y:714,s:.72,hadap:-1,raut:'bahagia',A:[100,148],B:[82,126],gA:t=>-8*Sn(t*5)}),
 lap(.74,L=>L.isi(kur('!652,650 672,626 !692,650 !692,684 !652,684'),'#e8a45c','#b9703c',[672,626,672,684],1.6)),
 lampuGantung(672,165),
 debu(24,'#fff4cc',.92)
],
// 33. "tetapi tawa merekalah yang membuat lelah terasa ringan."
tawaanak:()=>[
 taman('senja',{x:672,y:280,r:156,sd:55,isi:L=>{pohon(L,280,624,1.0,['#e58a86','#f9bd9a','#c0688a'],14);bay(L,672,720,240,.46)}}),
 Q('ba',540,{y:718,s:1.08,raut:'bahagia',A:[60,96]}),
 Q('ka',650,{y:714,s:.74,pose:'lari',raut:'bahagia',A:[110,150]}),
 Q('la',760,{y:714,s:.7,pose:'lari',hadap:-1,raut:'bahagia',A:[110,150]}),
 Q('sa',852,{y:718,s:1.04,hadap:-1,raut:'bahagia',A:[42,84]}),
 kelopak(14,['#f7b8a2','#ee9488','#fce0a6'],.94,1,61)
],
// 34. "Orang tua yang doanya tidak pernah kita dengar,"
doaortu:()=>[
 ...kamar('hangat',L=>{
  jendela(L,350,120,210,250,{p:'fajar',tirai:'#b9868a',mt:1,seed:58});
  cahaya(L,kur('!245,120 !455,120 !760,660 !440,660'),.4,'#ffecc0');
 },L=>{sajadah(L,560,706,210,64,['#7f6a86','#544462']);sajadah(L,800,706,210,64,['#5f8c7f','#3f625a']);bay(L,672,724,190,.48)}),
 Q('ot1',560,{y:712,pose:'berlutut',s:1.04,raut:'pejam',nod:-8,A:[68,128],B:[62,122],T:'buka',U:'buka'}),
 Q('ot2',800,{y:712,pose:'berlutut',s:1.06,hadap:-1,raut:'pejam',nod:-8,A:[68,128],B:[62,122],T:'buka',U:'buka'}),
 nyala(672,300,170,'#ffebc0',.5,.45),
 debu(26,'#fff4d0',.92)
],
// 35. "tetapi selalu sampai lebih dulu daripada langkah kita."
cahayalangkah:()=>[
 LG('fajar',672,260,{r:168,w:['#fffce8','#ffe2a6']}),
 lap(.32,L=>bukit(L,584,52,...BK.fajar,61)),
 lap(.52,L=>{L.titik('bidang',[-90,606,1434,850],...TN.fajar,672,624,540,1.5);L.cat(kur('!540,850 640,606 !704,606 804,850'),'#ffe0a8',{ke:'#c98f66',arah:[672,606,672,850],tepi:.25});bay(L,672,720,115,.48)}),
 lap(.6,L=>{L.cat(kur('!590,-90 !754,-90 !820,760 !524,760'),'#fff0b8',{op:.32,buram:14,tepi:0});}),
 Q('sa',672,{y:718,v:'belakang',pose:'jalan',s:1.06}),
 debu(28,'#fff6d4',.94)
],
});
