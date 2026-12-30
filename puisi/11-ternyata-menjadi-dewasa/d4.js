// Puisi 11: d4.js — Adegan Bait 6, 7 & 8 (Membandingkan, kehilangan kepolosan, pulang & sehat & cukup)
Object.assign(S,{
// Bait 6: Kehidupan orang lain, timbangan, bunga & akar gelap, jendela tetangga
oranglaincepat:()=>[...K_SENJA,bayT(672,190,.48),Q('tm',510,{pose:'jalan',raut:'senyum'}),Q('tm2',596,{pose:'jalan',raut:'senyum'}),Q('dv',780,{raut:'sedih',hadap:-1}),debu(18,'#fff0cc',.9)],
timbanganlain:()=>[...R_UNGU,lap(.62,L=>timbangan(L,672,626,1.25,14)),bayT(672,120),DV_FR_SD,debu(16,'#e8d8ee',.9)],
bungaakar:()=>[...T_PAGI,lap(.58,L=>{bungaL(L,672,616,2.1,['#f09a8c','#ffe4b8']);for(const dx of[-26,0,26])L.garis(kur(`672,620 ${672+dx},660 ${672+dx*1.4},708`,0),3,'#5c3c38',{op:.75})}),bayT(672,100),DV_SI_SN,debu(22,'#fff5d0',.9)],
jendelatetangga:()=>[...R_HANGAT,lap(.56,L=>{jendela(L,450,126,220,250,{p:'pagi',tirai:'#e2a07a',mt:1,seed:10});jendela(L,894,126,220,250,{p:'senja',tirai:'#9f7c98',mt:1,seed:12});kb(L,660,0,24,648,['#8f5f4c','#5c3c36'])}),bayT(540,95),DV_SI_SN,debu(20,'#fff3c4',.9)],
kapanGiliranku:()=>[...T_LEMBA,bayT(672,95),DV_FR_SD,nyala(672,490,130,'#ffd99c',.74,.38),debu(18,'#f0dcf0',.9)],

// Bait 7: Perubahan diri sendiri, hati-hati, kacamata kedewasaan, kepolosan
polosmasaLalu:()=>[...T_PAGI,bayT(672,95),KC_SN,kelopak(14,['#f7b8a2','#ee9488','#fce0a6'],.94,1,45),debu(22,'#fff6d4',.9)],
kacamatadewasa:()=>[...R_MIMPI,lap(.64,L=>kacamata(L,672,380,1.45)),bayT(672,110),DV_FR,debu(22,'#fff4d0',.9)],
berjalanhujan:()=>[...K_HUJAN,bayT(660,95),DV_JL,lap(.76,L=>payung11(L,660,298,1.32,['#627894','#3c4e68'],-3),naik(1.4,1.8),1.4),hujan(120,.92,.46)],
berdirisendiri:()=>[...B_LEMBA,lap(.35,L=>laut(L,550,'senja',672)),lap(.6,L=>{L.isi(kur('!540,580 !804,580 !920,850 !424,850'),'#9c7462','#6a4846',[672,580,672,850],2)}),bayT(672,95),DV_BK,burung(33,.24,5,240,170,22),debu(18,'#fff0cc',.9)],
tanganterbuka:()=>[...T_LEMBA,bayT(672,100),Q('dv',672,{v:'depan',raut:'tenang',A:[38,118],B:[38,118]}),debu(18,'#f0dcf0',.9)],

// Bait 8: Tidak membenci usia, arti pulang, arti sehat, arti cukup, kopi hangat, cita-cita & bumi
kopihangat:()=>[...R_KREM,lap(.62,L=>mejaKopi(L,672,568,360,150)),bayT(620,120),DV_DD_SN,uap(612,534,.74,2,.5),uap(732,534,.74,2,.5),debu(22,'#fff4cc',.92)],
pulangkeRumah:()=>[...B_FAJAR,lap(.32,L=>bukit(L,584,54,...BK.fajar,13)),lap(.48,L=>{L.titik('bidang',[-90,606,1434,850],...TN.fajar,672,626,540,1.5);rumah(L,672,626,1.4);L.cat(bulat(672,550,190,120),'#ffe49c',{op:.38,buram:18,tepi:0})}),nyala(672,550,160,'#ffe49c',.52,.5),DV_BK,debu(24,'#fff6d4',.92)],
pagisehat:()=>[...T_PAGI,POHON_L(300,['#9cb898','#d9e2b4','#6a8874'],1.02,19),POHON_L(1040,['#9cb898','#d9e2b4','#6a8874'],1.02,21),bayT(640,95),DV_JL,burung(37,.26,5,260,165,24),debu(24,'#fff6d4',.92)],
percakapankeluarga:()=>[...T_SENJA,B_DUK,bayT(672,220,.48),Q('ay',548,{pose:'duduk',hip:-142,raut:'senyum'}),Q('dv',672,{pose:'duduk',hip:-142,raut:'bahagia'}),Q('ib',796,{pose:'duduk',hip:-142,hadap:-1,raut:'senyum'}),debu(22,'#fff3c4',.9)],
citacitalangit:()=>[...T_FAJAR,bayT(672,100),DV_FR_DM,burung(41,.24,6,260,160,26),lenteraNaik(6,.36,51),debu(26,'#fff6d4',.94)],
});
