// Puisi 11: d3.js — Adegan Bait 3, 4 & 5 (Lelah pikiran, Ayah & Ibu, Persahabatan & waktu)
Object.assign(S,{
// Bait 3: Pagi kewajiban, malam pikiran pasar, pertanyaan tanpa suara, lelah tak terlihat, bahasa kedewasaan
pagikewajiban:()=>[...R_KREM,lap(.62,L=>{meja(L,672,566,380,152);bukuBuka(L,660,548,.82,-3);cangkir(L,790,564,.82,['#fdf4e6','#d9b0a0'])}),bayT(620,120),DV_DD,uap(790,534,.74,2,.45),debu(22,'#fff3c4',.9)],
malampikiran:()=>[...R_MALAM,lap(.62,L=>{jamD(L,920,210,54,30,180)}),bayT(672,110),DV_FR_SD,nyala(672,460,130,'#ffd99c',.74,.38),debu(18,'#e8dcff',.9)],
menahandiri:()=>[...R_UNGU,bayT(672,126),DV_PL,debu(14,'#d9d0ee',.9)],
kotamalamsepi:()=>[...K_MALAM,B_DUK,LAMPU_J(480),bayT(620,110),DV_DD_SD,nyala(480,304,135,'#ffd994',.58,.46),debu(16,'#e8e2ff',.88)],
tetapberangkat:()=>[...K_HUJAN,LAMPU_J(860),bayT(640,95),DV_JL,hujan(110,.9,.44)],
tidakapaapa:()=>[...K_SENJA,bayT(672,100),DV_FR_SN,debu(18,'#fff0cc',.9)],
ranjangtertinggal:()=>[...R_MALAM,lap(.58,L=>ranjang(L,672,732,480,'#6e7d94','#48546c')),bayT(672,180,.46),Q('dv',604,{y:752,pose:'duduk',hip:-118,tanpaKaki:1,raut:'sedih',nod:14,d:.68}),debu(16,'#e2d8f0',.88)],

// Bait 4: Ayah, Ibu, manusia yang pernah muda, piring meja makan, atap yang tak bocor, rumah = orang
ayahpunggung:()=>[...T_SENJA,bayT(672,100),AY_BK,debu(22,'#fff2c4',.9)],
ayahmalam:()=>[...R_MALAM,lap(.62,L=>{meja(L,672,566,380,152);lilin11(L,790,564,.9)}),bayT(620,120),AY_SD,nyala(790,518,100,'#ffe098',.68,.5),debu(16,'#fff0cc',.88)],
ayahberdiri:()=>[...T_FAJAR,bayT(672,100),AY_FR,burung(21,.24,5,260,170,22),debu(22,'#fff4cc',.9)],
ibutersenyum:()=>[...R_HANGAT,lap(.62,L=>{meja(L,672,566,380,152);cangkir(L,606,564,.88,['#fdf4e6','#d9b0a0'])}),bayT(672,105),IB_FR,uap(606,534,.74,2,.45),debu(20,'#fff3c4',.9)],
ortuberdua:()=>[...T_SENJA,B_DUK,bayT(672,180,.5),PAIR_AI_DD,debu(22,'#fff3c4',.9)],
ortuatap:()=>[...R_HANGAT,bayT(672,150,.5),PAIR_AI,debu(20,'#fff2c4',.9)],
ortuhujan:()=>[...K_HUJAN,bayT(672,140,.55),PAIR_AI,lap(.76,L=>payung11(L,672,298,1.42,['#5c6e86','#3a4860'],-2),naik(1.4,1.8),1.4),hujan(120,.92,.46)],
mejamakanortu:()=>[...R_KREM,lap(.62,L=>{meja(L,672,566,420,152);L.isi(bulat(672,558,52,11),'#fdf4e6','#e0c8be',[632,554,712,566],1.6);L.isi(bulat(672,552,32,10),'#f4d38c','#c98c54',[652,544,692,558],1.3)}),bayT(672,180,.48),PAIR_AI_DD,uap(672,534,.74,3,.48),debu(20,'#fff4cc',.9)],
rumahberteduh:()=>[...B_SENJA,lap(.32,L=>bukit(L,586,52,...BK.senja,11)),lap(.48,L=>{L.titik('bidang',[-90,608,1434,850],...TN.senja,672,626,540,1.5);rumah(L,672,626,1.42);L.cat(bulat(672,550,190,120),'#ffe49c',{op:.38,buram:18,tepi:0})}),nyala(672,550,160,'#ffe49c',.52,.52),PAIR_AI_BK,debu(24,'#fff4cc',.92)],
fotoorangtua:()=>[...R_HANGAT,lap(.6,L=>{bingkai(L,672,250,148,166,L=>mini11(L,0,64,1.1,'ay','ib',26),0)}),bayT(672,105),DV_BK,debu(20,'#fff3c4',.9)],

// Bait 5: Persahabatan, sepeda sore, foto rindu tanpa alamat, berpisah tanpa salah
sepedasore:()=>[...T_SENJA,lap(.58,L=>sepeda(L,672,718,1.35,['#c95c54','#8a3c42'])),bayT(672,140,.5),KC_SN,kelopak(14,['#f7b8a2','#ee9488','#fce0a6'],.94,1,33)],
temantawa:()=>[...T_SENJA,POHON_L(300,['#e58a86','#f9bd9a','#c0688a'],1.04,11),bayT(672,200,.48),TM2_SI,Q('kc',654,{s:.74,raut:'bahagia'}),TM_SI,kelopak(12,['#f7b8a2','#ee9488','#fce0a6'],.94,1,37)],
temanjauh:()=>[...K_SENJA,bayT(672,160,.48),Q('dv',560,{raut:'tenang'}),pudarE(Q('tm',784,{hadap:-1,raut:'tenang'}),t=>1-.58*halus(.5,3.2,t)),debu(18,'#fff0cc',.9)],
fototeman:()=>[...R_UNGU,lap(.6,L=>{bingkai(L,672,250,154,164,L=>{mini11(L,-28,62,.86,'kc','tm2',20);mini11(L,34,62,.86,'tm')},-2)}),bayT(672,105),DV_BK,debu(18,'#f0dcf0',.9)],
kursisepi:()=>[...T_LEMBA,B_DUK,bayT(672,110),DV_DD_SD,kelopak(10,['#e8a89a','#c98aa0','#f7cca0'],.9,1,41)],
berpisahbaik:()=>[...T_LEMBA,bayT(672,160,.48),Q('dv',570,{v:'belakang'}),Q('tm2',774,{v:'belakang'}),burung(29,.24,5,240,170,22),debu(20,'#f0dcf0',.9)],
});
