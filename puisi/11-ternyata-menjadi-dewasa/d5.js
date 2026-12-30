// Puisi 11: d5.js — Adegan Bait 9, 10 & Penutup (Menemui diri kecil, sungai waktu, berdamai, ironi, bahagia) + thutuh
Object.assign(S,{
// Bait 9: Menemui diriku yang kecil, duduk di sampingnya, sungai waktu
temuidirikecil:()=>[...T_SENJA,bayT(672,160,.48),PAIR_DK,kelopak(12,['#f7b8a2','#ee9488','#fce0a6'],.94,1,53),debu(24,'#fff4cc',.92)],
dudukbersamakecil:()=>[...T_SENJA,B_DUK,bayT(672,170,.48),Q('dv',618,{pose:'duduk',hip:-142,raut:'senyum'}),Q('kc',724,{pose:'duduk',hip:-142,s:.74,hadap:-1,raut:'bahagia'}),debu(24,'#fff4cc',.92)],
pelukdirikecil:()=>[...R_MIMPI,bayT(672,150,.48),PAIR_DK,nyala(672,300,145,'#ffe8a6',.52,.44),debu(26,'#fff6d4',.94)],
sungaiwaktu:()=>[...B_SENJA,lap(.32,L=>bukit(L,540,42,...BK.senja,27)),lap(.46,L=>sungai(L,540,'senja')),bayT(672,100),DV_BK,burung(43,.24,6,240,165,24),debu(24,'#fff4cc',.92)],
sungaifajar:()=>[...B_FAJAR,lap(.32,L=>bukit(L,540,42,...BK.fajar,29)),lap(.46,L=>sungai(L,540,'fajar')),bayT(672,100),DV_BK,lenteraNaik(8,.34,61),debu(26,'#fff6d4',.94)],

// Bait 10: Halaman baru, berjalan tanpa memusuhi, bukan pulau sendirian, pelukan, akar & cahaya, penutup
halamanbaru:()=>[...R_KREM,lap(.62,L=>{meja(L,672,566,380,152);bukuBuka(L,672,546,1.1,-2)}),bayT(620,120),DV_DD_SN,debu(22,'#fff5d0',.92)],
berjalandamai:()=>[...T_FAJAR,bayT(640,95),DV_JL,burung(47,.24,6,240,170,26),debu(26,'#fff6d4',.94)],
pelukhangat11:()=>[...R_HANGAT,bayT(672,150,.48),Q('dv',632,{raut:'damai',lean:6,A:[36,78]}),Q('ib',712,{hadap:-1,raut:'damai',lean:6,A:[36,78]}),nyala(672,280,145,'#ffe6a0',.5,.45),debu(24,'#fff4cc',.92)],
bukanpulau:()=>[...B_FAJAR,lap(.35,L=>laut(L,550,'pagi',672)),lap(.6,L=>{L.isi(kur('!540,580 !804,580 !920,850 !424,850'),'#9c7462','#6a4846',[672,580,672,850],2)}),bayT(672,140,.48),PAIR_DK_BK,debu(24,'#fff6d4',.92)],
akarjadiCahaya:()=>[...T_FAJAR,POHON_L(672,['#eaa090','#fbd3a8','#c47888'],1.34,19),bayT(672,150,.5),DV_FR_DM,kelopak(16,['#f7b8a2','#ee9488','#fce0a6'],.96,1,67),debu(26,'#fff6d4',.94)],
penutupsenja:()=>[...T_SENJA,lenteraNaik(12,.32,71),bayT(672,150,.48),PAIR_DK_BK,burung(53,.24,6,240,165,24),debu(28,'#fff6d4',.94)],
penutupbahagia:()=>[...T_FAJAR,lenteraNaik(10,.34,75),bayT(672,110),DV_FR_DM,kelopak(16,['#f7b8a2','#ee9488','#fce0a6'],.96,1,79),debu(28,'#fff6d4',.94)],

// Thumbnail utama (landscape 1920x1080): judul di kiri, aku dewasa & aku kecil di kanan
thutuh:()=>[
 ...LG('senja',960,310,{r:174,w:['#fffce8','#ffe2a2']}),
 lenteraNaik(9,.32,81),
 lap(.32,L=>bukit(L,588,52,...BK.senja,83)),
 lap(.48,L=>{L.titik('bidang',[-90,610,1434,850],...TN.senja,960,628,560,1.5);pohon(L,1250,650,1.02,['#e58a86','#f9bd9a','#c0688a'],25);bay(L,940,722,190,.48)}),
 Q('dv',870,{y:718,s:1.12,raut:'senyum',hadap:1,A:[14,24]}),
 Q('kc',998,{y:720,s:.78,hadap:-1,raut:'bahagia',A:[48,92]}),
 debu(26,'#fff6d4',.94)
],
});
window.TAMBAHAN=['thutuh'];
