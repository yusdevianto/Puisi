// Puisi 11: d2.js — Adegan Bait 1 & 2 (Kemerdekaan masa kecil, gunung, lorong, uang & tagihan)
Object.assign(S,{
// Bait 1: Dahulu mengira dewasa = kemerdekaan, gunung, pohon, senyum menyembunyikan reruntuhan, seragam -> pekerjaan
bukitkecil:()=>[...T_PAGI,bayT(672,95),KC_SN,burung(5,.26,5,260,165,24),debu(22,'#fff5d0',.9)],
negerijauh:()=>[...T_FAJAR,bayT(672,90),KC_BK,lenteraNaik(6,.36,11),burung(9,.24,5,240,175,26)],
kakibebas:()=>[...T_PAGI,bayT(640,95),KC_JL,kelopak(12,['#f7b8a2','#ee9488','#fce0a6'],.94,1,15)],
gunungmegah:()=>[...B_SENJA,lap(.35,L=>gunung(L,0)),lap(.55,L=>{L.titik('bidang',[-90,608,1434,850],...TN.senja,672,626,540,1.5)}),bayT(672,90),KC_BK,burung(13,.24,5,260,160,22)],
gunungretak:()=>[...B_LEMBA,lap(.35,L=>gunung(L,1)),lap(.55,L=>{L.titik('bidang',[-90,608,1434,850],...TN.lembayung,672,626,540,1.5)}),bayT(672,100),DV_BK,debu(18,'#e8d8ee',.9)],
pohonakar:()=>[...T_LEMBA,POHON_L(672,['#d98478','#f5c294','#9e5c78'],1.34,14),bayT(672,150,.55),DV_SI_SD,kelopak(12,['#e5a09a','#c98aa0','#f7cca0'],.9,1,19)],
senyumreruntuhan:()=>[...R_UNGU,bayT(672,105),DV_FR_SN,nyala(672,490,130,'#ffd99c',.74,.38),debu(18,'#f0dcf0',.9)],
seragamkerja:()=>[...R_KREM,bayT(672,120),lap(.62,L=>{meja(L,672,566,380,152);bukuBuka(L,672,548,.86,-2)}),DV_DD,debu(20,'#fff3c4',.9)],
dongengkecil:()=>[...R_HANGAT,lap(.58,L=>ranjang(L,672,732,480,'#e8a878','#b06a5a')),bayT(672,180,.46),Q('kc',604,{y:752,s:.72,pose:'duduk',hip:-118,tanpaKaki:1,raut:'bahagia',d:.68}),nyala(672,300,150,'#ffe6a0',.5,.45),debu(20,'#fff3c4',.9)],
waktumenahan:()=>[...T_SENJA,bayT(672,100),lap(.64,L=>jamD(L,672,260,82,350,120)),KC_BK,debu(22,'#fff2c4',.9)],
tidakbisakembali:()=>[...T_LEMBA,bayT(672,130),PAIR_DK_BK,kelopak(12,['#e8a89a','#f7c4aa','#c98aa0'],.9,1,23)],

// Bait 2: Tiba di usia impian, gerbang vs lorong, harga pilihan, tanggung jawab, uang & gaji & tagihan
gerbangpanjang:()=>[...B_LEMBA,lap(.38,L=>{gerbang(L,672,626,1.35)}),lap(.55,L=>{L.titik('bidang',[-90,626,1434,850],...TN.lembayung,672,640,540,1.5)}),bayT(672,100),DV_BK,debu(18,'#f0dcf0',.9)],
lorongdewasa:()=>[...R_MALAM,lap(.55,L=>{for(const dx of[-210,210])kb(L,672+dx-16,120,32,540,['#6a5878','#403452']);cahaya(L,kur('!540,120 !804,120 !960,648 !384,648'),.26,'#d9c4e0')}),bayT(672,100),DV_BK,debu(16,'#e2d8f0',.9)],
persimpanganharga:()=>[...T_SENJA,lap(.56,L=>{L.cat(kur('!590,850 644,608 !700,608 754,850'),'#dfae8c',{ke:'#b97a66',arah:[672,608,672,850],tepi:.25});kb(L,790,428,14,210,['#8f5f4c','#5e3e38']);L.isi(kur('!796,448 898,434 !912,454 898,472 796,478'),'#d99c6e','#a86a4c',[796,434,904,478],1.8);L.isi(kur('!792,494 696,484 !680,502 696,520 792,524'),'#b98692','#8a5c72',[684,484,792,524],1.8)}),bayT(642,95),DV_BK,debu(18,'#fff0cc',.9)],
langkahberatkota:()=>[...K_SENJA,LAMPU_J(860),bayT(650,95),DV_JL,nyala(860,304,130,'#ffe3a0',.64,.46),debu(18,'#fff0cc',.9)],
amplopgaji:()=>[...R_HANGAT,lap(.62,L=>{meja(L,672,566,380,152);amplop(L,610,548,.92,-6,['#f6d89c','#d9a058']);amplop(L,742,550,.88,8,['#fdf3e2','#e8c8b8'])}),bayT(620,120),DV_DD,debu(18,'#fff2c4',.9)],
pintutagihan:()=>[...R_UNGU,lap(.56,L=>{pintu(L,672,648,166,340,['#8a625a','#5e3e40']);amplop(L,614,430,.62,-12);amplop(L,726,466,.62,10);amplop(L,666,512,.62,-4)}),bayT(590,100),DV_SI_SD,debu(14,'#e8d8ee',.88)],
hitunglangkah:()=>[...K_MALAM,LAMPU_J(480),bayT(660,95),DV_JL,nyala(480,304,135,'#ffd994',.58,.48),debu(16,'#e8e2ff',.88)],
sedikituangbahagia:()=>[...T_PAGI,POHON_L(320,['#eaa090','#fbd3a8','#c47888'],1.02,8),bayT(640,95),KC_JL,kelopak(14,['#f7b8a2','#ee9488','#fce0a6'],.94,1,27)],
kenaluangkehilanganwaktu:()=>[...R_MALAM,lap(.62,L=>{meja(L,672,566,380,152);jamD(L,672,226,64,340,180);amplop(L,710,548,.82,4)}),bayT(620,120),DV_DD_SD,nyala(672,226,120,'#ffd99c',.4,.35),debu(16,'#e8e0ff',.88)],
});
