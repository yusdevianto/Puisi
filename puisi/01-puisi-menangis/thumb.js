// Judul: [teks, x, y, ukuran, warna]; garis navy tebal + bayangan supaya terbaca saat kecil
const ttl=(L,an='middle',rotA=-3,cx=0,cy=0)=>{const T=(l,e,dx=0,dy=0)=>`<text x="${l[1]+dx}" y="${l[2]+dy}" font-family="Lem" font-weight="700" font-size="${l[3]}" text-anchor="${an}" stroke-linejoin="round" ${e}>${l[0]}</text>`;
 return rot(L.map(l=>T(l,`fill="${N}" stroke="${N}" stroke-width="${l[3]*.27}"`,l[3]*.03,l[3]*.09)).join('')+L.map(l=>T(l,`fill="${N}" stroke="${N}" stroke-width="${l[3]*.25}"`)).join('')+L.map(l=>T(l,`fill="${l[4]}" stroke="${l[4]}" stroke-width="${l[3]*.025}"`)).join(''),rotA,cx,cy)};
const _hr=headR;headR=o=>{const h=_hr(o);return o.nape?rot(ol('M0 -530L42 -504Q34 -470 38 -436L-6 -440Z',P4,5),o.nod||0,0,-460)+h:h};
const full=(f)=>rc(-400,-400,3000,3000,f);
const TH={
utuh(){TT=.95;let s=full(Y2)+sun(1010,560,190)+g(cA(0,0,1.5,P2,Y4),'translate(1640 690)')+g(cA(0,0,1.25,P3,Y4),'translate(700 520)')+streak(1180,90,520,30,P2)+streak(640,150,330,22,P3);
 s+=hills(700,B4,2,110)+hills(760,B3,4,60)+town(770,B1,Y2,6,900,2070)+g(ground(800,B2,B4),'translate(0 -10)')+tree(1800,830,.62)+tufts(850,12,B1);
 s+=fig({who:'b',x:0,y:0,z:.5,pose:'walk',mood:'sad',nod:-6,f:1,nape:1}).replace('translate(0 0)','translate(1400 836)');
 // kusen jendela
 s+=rc(-50,-50,2100,84,B1)+rc(-50,34,2100,14,N)+rc(-50,-50,130,1000,B1)+rc(80,-50,14,900,N);
 s+=ol('M-60 850H2000V918H-60Z',B4,8)+rc(-60,886,2100,32,B3)+rc(-60,922,2100,300,B1)+rc(-60,922,2100,18,N);
 s+=g(sadFig(),'translate(-370 -128) scale(1.12)');
 s+=petal(1030,700,20,1.9,P1)+petal(1180,860,-14,2,P2)+petal(1620,560,40,1.7,P1);
 return s+ttl([['Maaf, aku',1235,235,140,Y4],['TERLAMBAT',1235,425,172,P2]],'middle',-3,1235,330)},
c1(){TT=2.65;sd=4;let s=full(B1);for(let i=0;i<8;i++)s+=rc(-60+i*170,0,6,1560,N,0,'opacity=".45"');
 s+=c(560,1240,470,B2)+c(560,1240,350,B3,'opacity=".55"');
 s+=rc(-50,1640,1200,400,B2)+rc(-50,1636,1200,14,B4)+el(560,1700,470,50,B3);
 s+=g(fig({who:'g',x:0,y:0,pose:'knees',mood:'cry',z:1,A:[62,118],nod:-10,hideB:1,front:g(orc(-30,-50,60,100,Y3,10,6),'translate(-180 -378) rotate(14)')}),'translate(600 1712) scale(2.05)');
 s+=heart(170,1010,.7,P1)+heart(930,1040,.95,P2)+heart(90,1290,.5,P2)+heart(985,1290,.5,P1);
 s+=g(p('M190 600L250 790L390 600Z',Y2,`stroke="${N}" stroke-width="16" stroke-linejoin="round"`)+orc(70,250,940,425,Y2,70,16)+p('M197 600L252 770L379 600Z',Y2),'rotate(-2 540 450)');
 return s+rot(tx('Aku juga bisa',540,385,98,N,'middle','stroke="#152063" stroke-width="3"'),-2,540,450)+ttl([['LELAH',540,585,200,P1]],'middle',-2,540,450).replace(/fill="#f2588f" stroke="#f2588f"/,`fill="${P2}" stroke="${P2}"`)},
c2(){TT=.6;let s=full(Y2)+sun(540,1130,430)+g(cA(0,0,1.1,P3,Y4),'translate(120 900)')+g(cA(0,0,1.1,P3,Y4),'translate(1010 1000)');
 s+=g(hills(740,B4,2,90),'translate(-300 660)')+g(ground(820,B2,B4),'translate(-300 760)');
 let f='';for(let r=0;r<2;r++)for(let i=0;i<8;i++)f+=rot(ol(`M0 0C-86 -60 -80 -200 0 -${230-r*50}C80 -200 86 -60 0 0Z`,r?P3:P2,5),i*45+r*22,0,0);
 s+=g(f+c(0,0,80,Y1),'translate(540 1100) scale(1.95)');
 s+=g(fig({who:'b',x:0,y:0,z:1,mood:'happy',A:[34,142],B:[-8,6],nod:4,nape:1,back:g(flower0(0,0,1.15,P1,95),'translate(-128 -455)')}),'translate(560 2010) scale(1.95)');
 s+=[60,200,340,760,900,1030].map((x,i)=>flower(x,1640+i%2*70,1.9,i%2?P2:P3,200)).join('');
 s+=petal(120,1180,20,2.6,P1)+petal(950,860,-30,2.4,P1)+petal(930,1420,50,2.3,P2);
 return s+ttl([['Kamu pantas',540,410,118,Y4],['DICINTAI',540,605,176,P2]],'middle',-3,540,480)},
c3(){TT=.4;let s=full(B1)+g(stars(110,1500),'scale(.6 1)');s+=c(540,1160,560,B2)+c(540,1160,500,B3,'opacity=".6"');
 let k=c(0,0,430,N)+c(0,0,410,Y1)+c(0,0,356,P3,`stroke="${N}" stroke-width="10"`);
 // kenangan di dalam jam
 k+=`<clipPath id="jk"><circle r="350"/></clipPath><g clip-path="url(#jk)">`+rc(-400,-400,800,800,P3)+c(0,-20,215,Y3)+c(0,-20,165,Y4)+g(hills(700,B4,2,80)+ground(800,B2,B4),'translate(-960 -640)')+fig({who:'b',x:-98,y:215,mood:'happy',B:[-52,-62],A:[6,14],z:.8})+fig({who:'g',x:120,y:215,mood:'happy',A:[52,62],z:.8})+'</g>';
 for(let i=0;i<12;i++)k+=rot(rc(-9,-338,18,i%3?34:62,i%3?P1:N,8),i*30,0,0);
 s+=g(k,'translate(540 1130)');
 s+=rc(-50,1640,1200,400,B2)+el(540,1745,400,44,B1)+rc(-50,1636,1200,14,B3);
 s+=backS({who:'g',x:540,y:1700,z:1.5,nod:5})+orc(250,1700,580,44,B4,14,9)+rc(300,1744,26,70,N)+rc(754,1744,26,70,N);
 s+=petal(120,1500,20,2.4,P2)+petal(960,1540,-30,2.4,P1)+petal(100,900,60,2,P1)+petal(1000,800,10,2,P2);
 return s+ttl([['Seandainya waktu',540,365,86,Y4],['KEMBALI',540,560,186,Y1]],'middle',-3,540,450)}};
window.thumb=n=>{const P=n!='utuh',w=P?1080:1920,h=P?1920:1080;PR=.4;DUR=8;document.body.innerHTML=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${TH[n]()}</svg>`};
