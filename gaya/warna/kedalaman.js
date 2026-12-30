// KEDALAMAN & CAHAYA gaya WARNA, dipakai puisi 12 ke atas. Dimuat setelah kamera.js. Panduan: panduan/kedalaman.md
// Semua cahaya dan gelap bertingkat datar (tanpa gradasi) dan tetap kuning, biru, pink.
const DEPAN=1.21;   // kedalaman benda yang lewat dekat kamera; mesin memburamkannya
const saring=(isi,s)=>{const i='sr'+(_kb++%99);return`<filter id="${i}" x="-960" y="-1080" width="3840" height="3240" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">${isi}</filter><g filter="url(#${i})">${s}</g>`};
// makin jauh makin pudar: jauhkan(svg, 0 sampai 1, warna langitnya)
const jauhkan=(s,o=.6,w=P4)=>saring(`<feFlood flood-color="${w}" flood-opacity="${o}"/><feComposite in2="SourceAlpha" operator="in" result="f"/><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="f"/></feMerge>`,s);
// pita kabut datar di kaki bangunan atau bukit
const kabut=(y,w=Y4,o=.75)=>[[-300,0,1000,60],[820,-34,1300,54],[330,46,820,46]].map(([x,b,l,t],i)=>rc((x+(i%2?-9:9)*TT).toFixed(1),y+b,l,t,w,t/2,`opacity="${o}"`)).join('');
// langit hangat untuk lega dan harap (ganti bg + sun)
const langitHangat=(x=1330,y=180,r=130)=>bg(Y2)+sun(x,y,r,Y3,Y4)+c(x,y,r*3.3,Y4,'opacity=".45"')+c(x,y,r*2.2,Y4,'opacity=".7"')+c(x,y,r*1.15,'#ffffff');
// benda depan ditempel di sudut layar: sisi -1 kiri, 1 kanan; atas 1 atau 0. Di potret ikut bergeser ke tepi yang terlihat
const diSudut=(s,sisi,atas,z=1,tinggi=0)=>pl(g(s,sudutLayar(sisi,atas,z,tinggi)),DEPAN);
const _daun=(x,y,r,z,f)=>g(p('M0 0Q34 -46 104 -34Q150 -22 176 4Q120 44 66 36Q22 30 0 0Z',f)+ln('M10 0Q80 -8 150 2',f==N?B1:N,5),`translate(${x} ${y}) rotate(${(r+2.5*sin(TT*1.3+x*.01)).toFixed(2)}) scale(${z})`);
const _cermin=(s,sisi,k)=>sisi==k?s:g(s,'translate(1920 0) scale(-1 1)');
// dahan berdaun dari sudut atas
const rantingDepan=(sisi=-1,{bunga=P1,z=1,a=N,b=B1}={})=>diSudut(_cermin(ln('M-260 150Q120 60 420 130Q560 160 690 96',N,30)+ln('M150 92Q260 200 300 300',N,18)
 +[[-120,120,60,1.5,a],[0,96,-40,1.5,b],[70,90,70,1.6,b],[190,90,-30,1.4,a],[200,150,120,1.3,a],[270,220,20,1.35,b],[300,290,75,1.4,a],[330,120,40,1.5,a],[420,130,-46,1.3,b],[470,140,62,1.3,b],[590,140,-24,1.2,a],[670,100,22,1.25,a]].map(q=>_daun(...q)).join('')
 +(bunga?[[110,140],[380,110],[560,150],[250,250]].map(([x,y])=>bungaA(x,y,1.5,bunga)).join(''):''),sisi,-1),sisi,1,z);
// bunga dan daun dari sudut bawah
const bungaDepan=(sisi=1,{warna=[P1,Y1,P1],z=1}={})=>diSudut(_cermin([[1500,1190,-118],[1560,1180,-88],[1620,1200,-60],[1690,1170,-104],[1760,1190,-76],[1830,1160,-112],[1900,1190,-84],[1960,1160,-60],[2020,1170,-100]].map(([x,y,r],i)=>_daun(x,y,r,1.75,i%2?B1:N)).join('')
 +[[1600,1000],[1770,940],[1930,960]].map(([x,y],i)=>ln(`M${x} ${y}V1250`,N,13)+bungaA(x,y,2.5,warna[i%warna.length])).join(''),sisi,1),sisi,0,z);
// tirai di tepi layar, seperti mengintip ke dalam
const tiraiDepan=(sisi=-1,{f=B1,f2=N,z=1}={})=>diSudut(_cermin(p('M-300 -200H470Q440 200 300 470Q210 640 130 700Q190 900 230 1400H-300Z',f)+[[120,60,90],[230,120,130],[350,190,170]].map(([x,y,q])=>ln(`M${x} -200Q${x} 300 ${q} 690`,f2,12)).join('')+p('M-300 640Q0 760 150 690L140 740Q0 810 -300 700Z',Y1),sisi,-1),sisi,1,z,1);
// pagar di bawah layar; sisi 0 = sepanjang layar
const pagarDepan=(sisi=0,{f=B1,z=1}={})=>{const s=[...Array(sisi?6:17)].map((_,i)=>ol(`M${-120+i*130} 1400V960L${-75+i*130} 905L${-30+i*130} 960V1400Z`,f,7)).join('')+orc(-300,1010,sisi?1020:2700,34,f,6,7);return sisi?diSudut(_cermin(s,sisi,-1),sisi,0,z):pl(s,DEPAN)};
// ---------- cahaya mengikuti emosi, dipasang mesin sendiri dari opsi 'cahaya' ----------
const _cincin=(x,y,rx,ry,w,O,lb=.36)=>O.map((o,i)=>{const k=1+i*lb,a=rx*k*(PORT?.62:1),b=ry*k;return`<path fill-rule="evenodd" fill="${w}" opacity="${o.toFixed(3)}" d="M-900 -900H2820V1980H-900ZM${x-a} ${y}a${a} ${b} 0 1 0 ${2*a} 0a${a} ${b} 0 1 0 ${-2*a} 0Z"/>`}).join('');
const CAHAYA={
 // [di belakang tokoh, warna redup untuk benda depan, di atas semuanya]
 gelap:(x,y,k)=>[_cincin(x,y,430,480,N,[.32*k,.36*k,.42*k]),[N,.38*k],_cincin(x,y,620,640,N,[.16*k,.2*k])],
 temaram:(x,y,k)=>[_cincin(x,y,620,560,N,[.2*k,.24*k]),[N,.2*k],_cincin(x,y,800,700,N,[.14*k])],
 hangat:(x,y,k)=>[[560,400,260].map(r=>c(x,y,r+7*sin(TT*1.4),Y4,`opacity="${(.2*k).toFixed(3)}"`)).join(''),null,[-34,8,40].map(a=>{const q=b=>`${(x+2200*sin(b*Math.PI/180)).toFixed(0)} ${(y-300+2200*cos(b*Math.PI/180)).toFixed(0)}`;return p(`M${x} ${y-900}L${q(a-6)}L${q(a+7)}Z`,Y4,`opacity="${(.1*k).toFixed(3)}"`)}).join('')],
};
