// Puisi 10: adegan 36 - 52
Object.assign(S,{
// 36. "Dan ada pula yang tahun ini harus kita relakan."
kursikosong:()=>[
 ...kamar('ungu',L=>{
  jendela(L,960,112,240,280,{p:'senja',tirai:'#9f7088',mt:1,seed:63});
  cahaya(L,kur('!840,112 !1080,112 !900,660 !540,660'),.35,'#ffdca8');
 },L=>{bay(L,672,722,120,.55);kursi(L,672,718,1.2,0,['#b0785a','#784a40'])}),
 lap(.68,L=>L.isi(kur('!628,530 676,522 !710,552 706,612 !650,624 624,580'),'#9c7a8e','#6a4a60',[640,520,700,620],1.6)),
 kelopak(8,['#e8a89a','#d9a0a8','#fbd0a6'],.88,1,66),
 debu(20,'#fff0cc',.9)
],
// 37. "Seseorang yang dulu begitu dekat,"
bingkaikenangan:()=>[
 ...kamar('hangat',L=>{
  jendela(L,340,120,200,250,{p:'lembayung',tirai:'#a87890',mt:1,seed:65});
 },L=>bay(L,672,722,120)),
 lap(.62,L=>{meja(L,672,560,360,158);bingkai(L,672,494,142,164,L=>{mini10(L,0,62,1.08,'ot1','ot2',26)},-2);lilin(L,536,556,.92)}),
 nyala(536,512,95,'#ffe098',.68,.52),
 Q('sa',818,{y:722,pose:'duduk',hip:-142,hadap:-1,raut:'sedih',nod:10,A:[44,86],d:.6}),
 debu(20,'#fff2c4',.9)
],
// 38. "kini hanya tinggal nama dalam doa."
namadalamdoa:()=>[
 LG('lembayung',672,260,{r:130}),
 lap(.35,L=>bukit(L,600,48,...BK.lembayung,67)),
 lenteraNaik(11,.36,71),
 lap(.56,L=>{L.titik('bidang',[-90,618,1434,850],...TN.lembayung,672,630,520,1.5);bay(L,672,718,100,.5)}),
 Q('sa',672,{y:716,s:1.12,raut:'pejam',nod:-8,A:[66,126],B:[62,120],T:'buka',U:'buka'}),
 nyala(672,420,130,'#ffe7a8',.66,.46),
 debu(24,'#fff4d0',.92)
],
// 39. "Kehilangan itu tidak pernah benar-benar sembuh."
lukataksembuh:()=>[
 LG('malam',672,200,{r:58,sinar:0,w:['#fff8e0','#d9c4d2']}),
 lap(.1,L=>bintangK(L,55,73)),
 lap(.35,L=>laut(L,556,'malam',672)),
 lap(.56,L=>{L.isi(kur('!540,584 !804,584 !920,850 !424,850'),'#8a6268','#543c4c',[672,584,672,850],2);bay(L,672,718,92,.55)}),
 Q('sa',672,{y:716,v:'belakang',s:1.1,nod:10}),
 hujan(70,.85,.28),
 debu(14,'#d9d0f0',.9)
],
// 40. "Kita hanya belajar hidup berdampingan dengan rindunya."
hidupdenganrindu:()=>[
 taman('lembayung',{x:672,y:280,r:144,sd:75,isi:L=>{bangku(L,672,704,310,['#9c7066','#68464e']);bay(L,672,722,150,.5)}}),
 Q('sa',624,{y:718,pose:'duduk',hip:-142,raut:'tenang',nod:-4,A:[28,74],d:.7}),
 lap(.72,L=>bungaL(L,734,634,1.3,['#e8a89a','#fbd8c0'])),
 kelopak(14,['#e5a09a','#f7c4aa','#c98aa0'],.92,1,78),
 debu(18,'#fff0cc',.9)
],
// 41. "Maka malam ini, jangan hanya menghitung apa yang belum tercapai."
daftarbelum:()=>[
 ...kamar('malam',L=>{
  jendela(L,350,118,210,250,{p:'malam',tirai:'#7d6490',mt:1,seed:79});
 },L=>{bay(L,672,724,180);kursi(L,534,720,1.04,0)}),
 lap(.66,L=>{meja(L,696,558,390,158);bukuT(L,658,542,152,92,-4);lilin(L,806,556,.92)}),
 nyala(806,512,100,'#ffe098',.68,.5),
 Q('sa',546,{y:720,pose:'duduk',hip:-142,raut:'tenang',nod:10,A:[48,92],T:'genggam',d:.6}),
 debu(20,'#fff0cc',.9)
],
// 42. "Hitung juga siapa yang masih bisa kita peluk,"
pelukhangat:()=>[
 ...kamar('hangat',L=>{
  jendela(L,672,112,280,270,{p:'senja',tirai:'#d98670',mt:1,seed:82});
 },L=>bay(L,672,722,126,.5)),
 nyala(672,492,145,'#ffe6a0',.68,.48),
 Q('sa',644,{y:718,s:1.12,raut:'damai',hadap:1,A:[36,78],lean:8}),
 Q('ba',700,{y:718,s:1.14,raut:'damai',hadap:-1,A:[36,78],lean:8}),
 lap(.76,L=>hati(L,672,188,.58,['#f2b568','#ffe8a4']),naik(3,1.8),1.4),
 debu(24,'#fff4cc',.92)
],
// 43. "siapa yang masih bisa kita telepon,"
teleponmalam:()=>[
 ...kamar('malam',L=>{
  jendela(L,960,118,220,250,{p:'malam',tirai:'#886a94',mt:1,seed:84});
 },L=>bay(L,672,722,115,.5)),
 (()=>{const e=Q('sa',672,{y:718,s:1.14,raut:'senyum',nod:6,A:[62,158],T:'genggam'});return[...e,pg(e,L=>hp(L,0,-10,24,42,10),{d:.74})]})(),
 nyala(704,408,70,'#ffe7b0',.75,.42),
 debu(18,'#e8e0ff',.9)
],
// 44. "dan siapa yang masih menunggu kita pulang."
menunggupulang:()=>[
 LG('senja',672,300,{r:150}),
 lap(.32,L=>bukit(L,584,48,...BK.senja,86)),
 lap(.48,L=>{L.titik('bidang',[-90,606,1434,850],...TN.senja,672,624,540,1.5);rumah(L,672,630,1.42);L.cat(kur('!620,630 !724,630 !800,850 !544,850'),'#ffe09c',{op:.38,buram:12,tepi:0});bay(L,672,720,110,.5)}),
 nyala(672,566,130,'#ffe49c',.56,.52),
 Q('ot1',672,{y:706,s:.92,raut:'senyum',A:[86,132],gA:t=>6*Sn(t*3)}),
 debu(24,'#fff4cc',.92)
],
// 45. "Karena tahun boleh berganti,"
kalenderberganti:()=>[
 ...mimpi('#7d6c98','#f5c2a0','#b98ca8',{y:330}),
 lap(.6,L=>kalender(L,606,420,1.18,'31',-8)),
 lap(.64,L=>kalender(L,742,400,1.18,'01',7),naik(4,1.6),1.3),
 lenteraNaik(8,.38,91),
 debu(24,'#fff4d0',.92)
],
// 46. "tetapi orang-orang tercinta tidak selalu menunggu."
menunggujauh:()=>[
 LG('lembayung',672,300,{r:140}),
 lap(.32,L=>bukit(L,590,52,...BK.lembayung,93)),
 lap(.55,L=>{L.titik('bidang',[-90,614,1434,850],...TN.lembayung,672,626,520,1.5);rumput(L,626,830,72);bay(L,620,718,90);bay(L,760,702,60,.4)}),
 Q('sa',616,{y:718,s:1.08,raut:'sedih',A:[60,124],nod:-4}),
 pudarE(Q('ot1',756,{y:696,s:.92,v:'belakang',raut:'tenang',d:.66}),t=>1-.6*halus(.6,3.4,t)),
 kelopak(10,['#e8a89a','#d9a0a8','#fbd0a6'],.92,1,96)
],
// 47. "Untuk tahun yang akan datang, kita tidak perlu meminta hidup yang sempurna."
fajarbaru:()=>[
 LG('fajar',672,300,{r:174,w:['#fffce8','#ffe2a2']}),
 lap(.3,L=>bukit(L,584,56,...BK.fajar,97)),
 lap(.52,L=>{L.titik('bidang',[-90,606,1434,850],...TN.fajar,672,626,560,1.5);rumput(L,620,830,90,RM.fajar,21);bay(L,672,718,160,.48)}),
 Q('sa',618,{y:716,v:'belakang',s:1.08}),
 Q('ba',726,{y:716,v:'belakang',s:1.1}),
 burung(29,.26,6,260,170,28),
 lenteraNaik(6,.34,101),
 debu(28,'#fff6d4',.94)
],
// 48. "Cukup mintalah hati yang lebih lapang,"
hatilapang:()=>[
 LG('pagi',672,290,{r:162}),
 lap(.32,L=>bukit(L,594,44,...BK.pagi,103)),
 lap(.54,L=>{L.titik('bidang',[-90,616,1434,850],...TN.pagi,672,630,520,1.5);rumput(L,628,830,78,RM.pagi,23);bay(L,672,718,105,.45)}),
 Q('sa',672,{y:716,v:'depan',s:1.14,raut:'damai',A:[38,118],B:[38,118]}),
 nyala(672,494,155,'#ffe8a6',.74,.5),
 debu(26,'#fff6d4',.92)
],
// 49. "agar tidak mudah membandingkan hidup sendiri dengan hidup orang lain."
duajendela:()=>[
 ...kamar('hangat',L=>{
  jendela(L,460,126,230,270,{p:'pagi',tirai:'#e2a07a',mt:1,seed:105});
  jendela(L,884,126,230,270,{p:'senja',tirai:'#9f7c98',mt:1,seed:108});
  kb(L,660,0,24,648,['#8f5f4c','#5c3c36']);
 },L=>bay(L,540,722,95)),
 Q('sa',540,{y:718,s:1.08,raut:'tenang',nod:-4,A:[16,28]}),
 lap(.72,L=>bungaL(L,460,644,1.2,['#f09a8c','#ffe4b8'])),
 debu(20,'#fff3c4',.9)
],
// 50. "Cukup mintalah tubuh yang sehat,"
tubuhsehat:()=>[
 taman('pagi',{x:672,y:280,r:154,sd:111,isi:L=>{pohon(L,280,624,1.0,['#9cb898','#d9e2b4','#6a8874'],19);pohon(L,1060,624,1.0,['#9cb898','#d9e2b4','#6a8874'],23);bay(L,672,720,160,.45)}}),
 Q('ba',616,{y:718,pose:'jalan',s:1.08,raut:'senyum',A:[24,42]}),
 Q('sa',728,{y:718,pose:'jalan',s:1.06,raut:'senyum',A:[24,42]}),
 burung(31,.26,5,300,170,26),
 debu(24,'#fff6d0',.92)
],
// 51. "agar masih bisa bekerja, beribadah,"
bekerjaibadah:()=>[
 ...kamar('krem',L=>{
  jendela(L,672,110,300,270,{p:'pagi',tirai:'#d9a080',mt:1,seed:114});
  cahaya(L,kur('!522,110 !822,110 !980,648 !360,648'),.42,'#fff2c0');
 },L=>{sajadah(L,806,706,200,62,['#5f8c7f','#3f625a']);kursi(L,496,720,1.0,0);bay(L,536,722,110,.46);bay(L,806,720,90,.46)}),
 lap(.62,L=>{meja(L,568,568,240,148);bukuT(L,568,554,110,64,-2)}),
 Q('ba',502,{y:720,pose:'duduk',hip:-142,s:1.0,raut:'senyum',A:[42,84],d:.6}),
 Q('sa',806,{y:714,pose:'berlutut',s:1.0,hadap:-1,raut:'damai',A:[68,128],B:[62,120],T:'buka',U:'buka',d:.66}),
 debu(24,'#fff5d0',.92)
],
// 52. "dan menemani orang-orang yang kita cintai."
menemanicinta:()=>[
 taman('senja',{x:672,y:280,r:156,sd:117,isi:L=>{bangku(L,672,704,420,['#b98362','#7f5348']);bay(L,672,724,230,.5)}}),
 Q('ot1',540,{y:718,pose:'duduk',hip:-142,s:1.0,raut:'senyum'}),
 Q('sa',642,{y:718,pose:'duduk',hip:-142,s:1.02,raut:'bahagia'}),
 Q('ba',738,{y:718,pose:'duduk',hip:-142,s:1.04,hadap:-1,raut:'senyum'}),
 Q('ot2',832,{y:718,pose:'duduk',hip:-142,s:1.02,hadap:-1,raut:'senyum'}),
 debu(24,'#fff3c4',.92)
],
});
