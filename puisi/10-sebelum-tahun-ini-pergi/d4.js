// Puisi 10: adegan 53 - 69 + thutuh (thumbnail utama)
Object.assign(S,{
// 53. "Cukup mintalah rezeki yang berkah,"
rezekiberkah:()=>[
 ...kamar('krem',L=>{
  jendela(L,350,118,210,250,{p:'pagi',tirai:'#e2a07a',mt:1,seed:121});
  cahaya(L,kur('!245,118 !455,118 !780,648 !380,648'),.4,'#fff2c0');
 },L=>bay(L,672,724,210,.48)),
 lap(.66,L=>mejaMakan(L,672,566,430,154)),
 Q('sa',526,{y:720,s:1.06,raut:'senyum',A:[48,88],T:'buka'}),
 Q('ba',818,{y:720,s:1.08,hadap:-1,raut:'senyum',A:[48,88],T:'buka'}),
 uap(672,538,.74,3,.52),
 debu(24,'#fff4cc',.92)
],
// 54. "meskipun tidak selalu banyak, tetapi cukup untuk membuat rumah tetap hangat."
rumahhangat:()=>[
 LG('senja',672,290,{r:156}),
 lap(.32,L=>bukit(L,584,48,...BK.senja,123)),
 lap(.46,L=>{L.titik('bidang',[-90,606,1434,850],...TN.senja,672,624,540,1.5);rumah(L,672,630,1.44);L.cat(bulat(672,554,190,120),'#ffe49c',{op:.35,buram:18,tepi:0});pohon(L,320,636,1.08,['#e58a86','#f9bd9a','#c0688a'],17);pohon(L,1024,636,1.08,['#e58a86','#f9bd9a','#c0688a'],21)}),
 nyala(672,554,160,'#ffe49c',.54,.55),
 Q('ka',590,{y:720,s:.72,raut:'bahagia'}),
 Q('la',654,{y:720,s:.7,raut:'bahagia',hadap:-1}),
 Q('sa',732,{y:718,s:1.0,raut:'senyum',hadap:-1}),
 debu(26,'#fff4cc',.94)
],
// 55. "Dan jika tahun depan tetap membawa ujian,"
ujiandepan:()=>[
 LG('hujan',672,260,{r:0,gelap:1}),
 lap(.32,L=>bukit(L,586,56,...BK.hujan,126)),
 lap(.55,L=>{L.titik('bidang',[-90,610,1434,850],...TN.hujan,672,626,520,1.5);rumput(L,624,830,78,RM.hujan,26);bay(L,672,720,140,.55)}),
 Q('sa',622,{y:718,s:1.06,raut:'tenang',A:[24,36]}),
 Q('ba',722,{y:718,s:1.08,hadap:-1,raut:'tenang',A:[98,162],T:'genggam'}),
 lap(.76,L=>payung(L,670,298,1.4,['#9a5a5c','#6a3a48'],-2),naik(1.5,1.8),1.4),
 hujan(125,.92,.44)
],
// 56. "semoga kita tidak menjalaninya sendirian."
tidaksendirian:()=>[
 LG('lembayung',672,290,{r:146}),
 lap(.32,L=>bukit(L,584,48,...BK.lembayung,129)),
 lap(.54,L=>{L.titik('bidang',[-90,606,1434,850],...TN.lembayung,672,624,540,1.5);L.cat(kur('!570,850 644,606 !700,606 774,850'),'#dfae8c',{ke:'#b97a66',arah:[672,606,672,850],tepi:.25});bay(L,672,718,160,.5)}),
 Q('sa',618,{y:716,v:'belakang',pose:'jalan',s:1.06}),
 Q('ba',726,{y:716,v:'belakang',pose:'jalan',s:1.08}),
 debu(24,'#fff4cc',.9)
],
// 57. "Semoga masih ada tangan yang menggenggam,"
tanganerat:()=>[
 ...mimpi('#8c6a88','#f5c698','#c48ca0',{y:380}),
 Q('sa',612,{y:722,s:1.18,raut:'senyum',A:[58,84],T:'genggam'}),
 Q('ba',732,{y:722,s:1.2,hadap:-1,raut:'senyum',A:[58,84],T:'genggam'}),
 nyala(672,542,125,'#ffe8a6',.75,.55),
 lap(.76,L=>hati(L,672,390,.8,['#f2b568','#ffe8a4']),naik(3,1.8),1.4),
 debu(24,'#fff4d0',.92)
],
// 58. "masih ada bahu untuk bersandar,"
bahubersandar:()=>[
 taman('senja',{x:672,y:280,r:154,sd:131,isi:L=>{bangku(L,672,704,350,['#b98362','#7f5348']);bay(L,672,724,180,.5)}}),
 Q('ba',618,{y:718,pose:'duduk',hip:-142,s:1.08,raut:'damai',A:[24,68]}),
 Q('sa',712,{y:718,pose:'duduk',hip:-142,s:1.06,hadap:-1,raut:'damai',lean:16,nod:12,A:[28,74]}),
 kelopak(10,['#f7b8a2','#ee9488','#fce0a6'],.92,1,134),
 debu(20,'#fff3c4',.9)
],
// 59. "dan masih ada rumah untuk pulang."
lenterapulang:()=>[
 LG('malam',672,190,{r:58,sinar:0,w:['#fff6dc','#e6c9c2']}),
 lap(.1,L=>bintangK(L,60,136)),
 lap(.45,L=>{L.titik('bidang',[-90,606,1434,850],...TN.malam,672,626,540,1.5);rumah(L,672,630,1.44);L.cat(bulat(672,554,200,126),'#ffe49c',{op:.42,buram:18,tepi:0})}),
 nyala(672,554,170,'#ffe49c',.52,.58),
 Q('sa',618,{y:720,v:'belakang',s:.94}),
 Q('ba',722,{y:720,v:'belakang',s:.96}),
 lenteraNaik(6,.34,138),
 debu(24,'#fff4d0',.92)
],
// 60. "Selamat tinggal, tahun yang telah mengajarkan kami bertahan."
lambaikanlama:()=>[
 LG('senja',672,330,{r:168}),
 lap(.3,L=>laut(L,530,'senja',672)),
 lap(.6,L=>{L.isi(kur('!540,564 !804,564 !920,850 !424,850'),'#b98362','#7f5348',[672,564,672,850],2);bay(L,672,718,160,.5)}),
 Q('sa',622,{y:716,v:'belakang',s:1.06,A:[124,158],gA:t=>12*Sn(t*3.2)}),
 Q('ba',722,{y:716,v:'belakang',s:1.08,A:[124,158],gA:t=>-12*Sn(t*3.2)}),
 burung(37,.24,6,220,165,24),
 debu(26,'#fff4cc',.94)
],
// 61. "Terima kasih untuk setiap luka yang membuat kami dewasa,"
lukajadibunga:()=>[
 taman('pagi',{x:672,y:280,r:156,sd:141,isi:L=>{pohon(L,672,640,1.32,['#e89a90','#fbd3a8','#c47888'],28);bay(L,672,720,170,.48)}}),
 Q('sa',622,{y:718,s:1.04,raut:'damai',A:[24,62]}),
 Q('ba',722,{y:718,s:1.06,hadap:-1,raut:'senyum',A:[24,62]}),
 kelopak(18,['#f7b8a2','#ee9488','#fce0a6','#f0a4b0'],.96,1,143),
 debu(26,'#fff6d4',.94)
],
// 62. "dan untuk setiap kebahagiaan kecil yang sering kami lupa syukuri."
bahagiakecil:()=>[
 ...kamar('krem',L=>{
  jendela(L,672,110,320,270,{p:'pagi',tirai:'#e2a07a',mt:1,seed:145});
  cahaya(L,kur('!512,110 !832,110 !980,648 !360,648'),.44,'#fff2c0');
 },L=>bay(L,672,722,190,.46)),
 lap(.66,L=>{meja(L,672,566,380,152);cangkir(L,614,562,.9,['#fdf4e6','#e0b8a8']);cangkir(L,730,562,.9,['#9fb6d0','#6d83b0']);bungaL(L,672,562,1.15,['#ee9a92','#ffe4b8'])}),
 Q('sa',522,{y:720,s:1.04,raut:'bahagia',A:[48,88]}),
 Q('ba',822,{y:720,s:1.06,hadap:-1,raut:'bahagia',A:[48,88]}),
 uap(614,528,.74,2,.45),
 uap(730,528,.74,2,.45),
 debu(24,'#fff5d0',.92)
],
// 63. "Selamat datang, tahun yang baru."
selamatdatang:()=>[
 LG('fajar',672,280,{r:176,w:['#fffce8','#ffe2a2']}),
 kembangApi(440,210,110,.2,0,'#ffd67c'),
 kembangApi(900,190,120,.2,1.2,'#ffb4a2'),
 kembangApi(672,150,95,.2,2.1,'#fff0b8'),
 lenteraNaik(10,.34,149),
 lap(.35,L=>kota(L,{seed:57,p:'senja',y:604,t:[100,220],nyala:.65})),
 lap(.56,L=>{ubin(L,{y:604,p:'senja'});bay(L,672,720,240,.46)}),
 Q('sa',532,{y:718,s:1.04,raut:'bahagia',A:[34,70]}),
 Q('ba',630,{y:718,s:1.06,raut:'bahagia',A:[116,148]}),
 Q('ka',730,{y:720,s:.72,raut:'bahagia',A:[34,70]}),
 Q('la',818,{y:720,s:.68,raut:'bahagia',A:[116,148]}),
 debu(28,'#fff6d4',.94)
],
// 64. "Kami tidak tahu apa yang akan kamu bawa."
jalanfajar:()=>[
 LG('fajar',672,290,{r:168,w:['#fffce8','#ffe2a6']}),
 lap(.32,L=>bukit(L,584,54,...BK.fajar,151)),
 lap(.52,L=>{L.titik('bidang',[-90,606,1434,850],...TN.fajar,672,626,560,1.5);L.cat(kur('!540,850 644,606 !700,606 804,850'),'#ffe0a8',{ke:'#c98f66',arah:[672,606,672,850],tepi:.25});bay(L,672,718,160,.46)}),
 Q('sa',618,{y:716,v:'belakang',s:1.06}),
 Q('ba',726,{y:716,v:'belakang',s:1.08}),
 burung(41,.24,6,260,170,26),
 debu(26,'#fff6d4',.92)
],
// 65. "Tetapi malam ini kami berjanji satu hal:"
janjimalam:()=>[
 LG('lembayung',672,240,{r:100,w:['#fff6dc','#f3c6a8']}),
 lenteraNaik(10,.36,155),
 lap(.35,L=>bukit(L,594,48,...BK.lembayung,157)),
 lap(.56,L=>{L.titik('bidang',[-90,616,1434,850],...TN.lembayung,672,628,520,1.5);bay(L,672,720,140,.5)}),
 Q('sa',618,{y:718,s:1.1,raut:'senyum',A:[60,92],T:'genggam'}),
 Q('ba',726,{y:718,s:1.12,hadap:-1,raut:'senyum',A:[60,92],T:'genggam'}),
 nyala(672,540,120,'#ffe8a6',.74,.5),
 debu(22,'#fff4d0',.92)
],
// 66. "kami akan lebih menghargai waktu,"
menghargaiwaktu:()=>[
 ...kamar('hangat',L=>{
  jendela(L,350,118,210,250,{p:'fajar',tirai:'#e2a07a',mt:1,seed:159});
  jamD(L,672,250,86,356,346);
 },L=>bay(L,672,722,140,.46)),
 nyala(672,250,150,'#ffe8a6',.48,.42),
 Q('sa',616,{y:718,s:1.06,raut:'damai',nod:-6}),
 Q('ba',728,{y:718,s:1.08,hadap:-1,raut:'senyum',nod:-6}),
 debu(24,'#fff4d0',.92)
],
// 67. "lebih menjaga orang-orang tercinta,"
jagakeluarga:()=>[
 taman('senja',{x:672,y:280,r:160,sd:161,isi:L=>{bay(L,672,720,270,.46)}}),
 Q('ot1',496,{y:718,s:.98,raut:'senyum'}),
 Q('ba',588,{y:718,s:1.06,raut:'senyum'}),
 Q('sa',672,{y:718,s:1.04,raut:'bahagia'}),
 Q('ka',746,{y:720,s:.72,raut:'bahagia'}),
 Q('la',814,{y:720,s:.68,raut:'bahagia',hadap:-1}),
 Q('ot2',886,{y:718,s:1.0,hadap:-1,raut:'senyum'}),
 debu(24,'#fff4cc',.92)
],
// 68. "dan lebih sering mengucapkan terima kasih,"
terimakasih:()=>[
 taman('fajar',{x:672,y:280,r:166,sd:165,isi:L=>{bay(L,672,720,160,.45)}}),
 Q('sa',622,{y:718,s:1.12,raut:'bahagia',hadap:1,A:[52,96],B:[46,90],T:'buka',U:'buka'}),
 Q('ba',726,{y:718,s:1.14,hadap:-1,raut:'bahagia',A:[52,96],B:[46,90],T:'buka',U:'buka'}),
 lap(.76,L=>hati(L,674,394,.96,['#f2b568','#ffe8a4']),naik(3.5,1.8),1.4),
 kelopak(16,['#f7b8a2','#ee9488','#fce0a6'],.95,1,167),
 debu(28,'#fff6d4',.94)
],
// 69. "sebelum semuanya hanya menjadi kenangan."
penutupkenangan:()=>[
 LG('senja',672,300,{r:172,w:['#fffce8','#ffe2a2']}),
 lenteraNaik(14,.32,171),
 lap(.32,L=>bukit(L,584,54,...BK.senja,173)),
 lap(.52,L=>{L.titik('bidang',[-90,606,1434,850],...TN.senja,672,626,560,1.5);rumah(L,672,624,1.38);L.cat(bulat(672,550,200,126),'#ffe49c',{op:.42,buram:18,tepi:0});bay(L,672,718,160,.46)}),
 nyala(672,550,170,'#ffe49c',.54,.55),
 Q('sa',620,{y:716,v:'belakang',s:1.06}),
 Q('ba',724,{y:716,v:'belakang',s:1.08}),
 burung(43,.24,6,260,168,26),
 debu(30,'#fff6d4',.94)
],
// Thumbnail utama (landscape 1920x1080): judul di kiri, keluarga dan rumah hangat di kanan
thutuh:()=>[
 LG('senja',960,300,{r:176,w:['#fffce8','#ffe2a2']}),
 lenteraNaik(10,.32,181),
 lap(.32,L=>bukit(L,588,52,...BK.senja,183)),
 lap(.48,L=>{L.titik('bidang',[-90,610,1434,850],...TN.senja,960,628,560,1.5);rumah(L,1020,626,1.36);L.cat(bulat(1020,552,190,120),'#ffe49c',{op:.42,buram:18,tepi:0});pohon(L,1260,636,1.02,['#e58a86','#f9bd9a','#c0688a'],29);bay(L,940,722,200,.48)}),
 nyala(1020,552,165,'#ffe49c',.52,.52),
 Q('sa',850,{y:718,s:1.12,raut:'senyum',hadap:1,A:[50,92]}),
 Q('ba',968,{y:718,s:1.14,raut:'senyum',hadap:-1,A:[50,92]}),
 Q('ka',1064,{y:720,s:.78,raut:'bahagia',hadap:-1,A:[98,136]}),
 debu(26,'#fff6d4',.94)
],
});
window.TAMBAHAN=['thutuh'];
