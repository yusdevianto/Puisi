// KEDALAMAN & CAHAYA gaya SENJA, dipakai puisi 12 ke atas. Dimuat setelah kamera.js. Panduan: panduan/kedalaman.md
const DEPAN=1.21;   // kedalaman benda yang lewat dekat kamera; mesin memburamkannya
const saring=(isi,s)=>{const i='sr'+(_kb++%99);return`<filter id="${i}" x="-960" y="-1080" width="3840" height="3240" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">${isi}</filter><g filter="url(#${i})">${s}</g>`};
// makin jauh makin pudar: jauh(lapisan, 0 sampai 1, warna langitnya)
const jauh=(e,o=.6,w='#fbd3ae')=>({...e,saring:s=>saring(`<feFlood flood-color="${w}" flood-opacity="${o}"/><feComposite in2="SourceAlpha" operator="in" result="f"/><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="f"/></feMerge>`,s)});
// garis cahaya di tepi tokoh: terangTepi(orang(...), geser x, geser y, warna). Cahaya dari kanan atas = -12,14; dari belakang atas = 0,16
const terangTepi=(A,dx=0,dy=16,w='#ffe9b0',o=.85)=>{const f=s=>saring(`<feOffset in="SourceAlpha" dx="${dx}" dy="${dy}" result="o"/><feComposite in="SourceAlpha" in2="o" operator="out"/><feGaussianBlur stdDeviation="5" result="b"/><feFlood flood-color="${w}" flood-opacity="${o}"/><feComposite in2="b" operator="in"/><feComposite in2="SourceAlpha" operator="in" result="r"/><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="r"/></feMerge>`,s);return[A].flat(9).filter(Boolean).map(e=>({...e,saring:f}))};
// kabut tipis di kaki bukit atau kota: satuan 1344x756
const kabut=(d,y,o=.65,w='#fff0cf',seed=1)=>lap(d,L=>{benih=seed*577;for(let i=0;i<3;i++)L.cat(bulat(acak(420,-40)+i*430,y+acak(14,-14),acak(560,400),acak(36,26)),w,{op:o,buram:16,tepi:0,ragam:.12,goyang:6})},t=>ges_(6*t,0));
// benda depan ditempel di sudut layar: sisi -1 kiri, 1 kanan; atas 1 atau 0. Di potret ikut bergeser ke tepi yang terlihat
const diSudut=(lukis,sisi,atas,z=1,tinggi=0)=>lap(DEPAN,sisi<0?lukis:L=>L.di(1344,0,1,0,1,lukis),()=>sudutLayar(sisi,atas,z,tinggi));
const _daunD=(L,x,y,r,s,c)=>L.di(x,y,s,r,0,L=>{L.isi(kur('!0,0 26,-24 72,-26 !118,2 74,24 26,20'),c[0],c[1],[10,-20,100,16],2)});
const tiraiDepan=(sisi=-1,{c=['#a4465c','#5c2a4c','#4a2142'],z=1}={})=>diSudut(L=>{const T=kur('!-90,-60 !330,-60 300,120 226,330 130,470 !96,500 120,640 !150,860 !-90,860');L.isi(T,c[0],c[1],[330,100,0,300],3);for(const q of[[20,40],[90,70],[150,96],[210,116],[268,130]])L.garis(kur(`${q[0]},-50 ${q[0]-6},150 ${q[1]},330 ${70+q[0]*.2},490`,0),5,c[2],{op:.6})},sisi,1,z,1);
const rantingDepan=(sisi=-1,{c=[['#a4506a','#6a2f52'],['#c76a72','#8a4060']],z=1}={})=>diSudut(L=>{L.garis(kur('-90,96 60,60 220,72 330,112 470,84',0),20,'#4a2a3c',{lancip:0});L.garis(kur('110,64 180,140 206,210',0),12,'#4a2a3c');
 [[-60,80,60],[10,66,-40],[50,66,74],[120,70,-34],[150,112,116],[190,160,18],[206,206,78],[230,80,44],[290,96,-50],[330,110,64],[400,100,-22],[460,86,24],[100,64,104],[370,104,100]].forEach(([x,y,r],i)=>_daunD(L,x,y,r,1.15+.12*(i%3),c[i%2]))},sisi,1,z);
const bungaDepan=(sisi=1,{c=['#d9667a','#f7b8a0'],z=1}={})=>diSudut(L=>{[[30,-100],[80,-70],[140,-98],[190,-60],[240,-84],[290,-52],[-20,-80]].forEach(([x,r],i)=>_daunD(L,x,850,r,1.9,[['#5a5a70','#34304e'],['#6f7a72','#43465c']][i%2]));for(const[x,y,s]of[[60,640,1],[170,690,.85],[-10,700,.9]]){L.garis([[x,y],[x+6,860]],6,'#4a4a5c');for(let i=0;i<6;i++)L.isi(bulat(x+30*s*cosd(i*60),y+30*s*sind(i*60),25*s),c[0],c[1],[x-40,y-40,x+40,y+40],2);L.isi(bulat(x,y,17*s),'#f2b548','#c98a3a',[x-12,y-12,x+12,y+12],1.5)}},sisi,0,z);
// kusen jendela gelap di sekeliling layar (seolah melihat dari luar)
const kusenDepan=(c=['#4a2c46','#2f1d38'],z=1)=>[-1,1].map(s=>diSudut(L=>{L.isi(kotak(-200,-200,232,1200,1),c[0],c[1],[-90,0,40,0],3)},s,1,z,1));
// ---------- cahaya mengikuti emosi, dipasang mesin sendiri dari opsi 'cahaya' ----------
const _rad=(x,y,rx,ry,S,cara)=>{const i='ch'+(_kb++%99);return`<radialGradient id="${i}" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="1" gradientTransform="translate(${x} ${y}) scale(${PORT?rx*.62:rx} ${ry})">${S.map(([o,w,a])=>`<stop offset="${o}" stop-color="${w}" stop-opacity="${a.toFixed(3)}"/>`).join('')}</radialGradient><rect x="-960" y="-960" width="3840" height="3000" fill="url(#${i})" style="mix-blend-mode:${cara}"/>`};
const CAHAYA={
 // [di belakang tokoh, warna redup untuk benda depan, di atas semuanya]
 gelap:(x,y,k)=>['',null,_rad(x,y,1080,860,[[0,'#fff6ee',0],[.24,'#cdbcd8',.35*k],[.5,'#8a80bc',.85*k],[.8,'#5a5492',k],[1,'#3a366e',k]],'multiply')+_rad(x,y-140,430,430,[[0,'#ffd9a0',.55*k],[.6,'#ffc890',.22*k],[1,'#ffc890',0]],'soft-light')],
 temaram:(x,y,k)=>['',null,_rad(x,y,1150,780,[[0,'#ffffff',0],[.5,'#ffffff',0],[1,'#6a4668',.85*k]],'multiply')+_rad(x,y-120,620,420,[[0,'#ffd58a',.45*k],[1,'#ffd58a',0]],'soft-light')],
 hangat:(x,y,k)=>['',null,_rad(x,y,1250,860,[[0,'#ffffff',0],[.5,'#ffe2c0',.4*k],[1,'#e08a7c',.7*k]],'multiply')+_rad(x,y-130,1000,760,[[0,'#ffd070',.85*k],[.6,'#ffb060',.5*k],[1,'#ffb060',0]],'soft-light')],
};
