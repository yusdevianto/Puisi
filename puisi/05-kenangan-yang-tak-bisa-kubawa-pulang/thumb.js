// Judul: [teks, x, y, ukuran, warna]; garis navy tebal + bayangan supaya terbaca saat kecil
const ttl=(L,an='middle',rotA=-3,cx=0,cy=0)=>{const T=(l,e,dx=0,dy=0)=>`<text x="${l[1]+dx}" y="${l[2]+dy}" font-family="Lem" font-weight="700" font-size="${l[3]}" text-anchor="${an}" stroke-linejoin="round" ${e}>${l[0]}</text>`;
 return rot(L.map(l=>T(l,`fill="${N}" stroke="${N}" stroke-width="${l[3]*.27}"`,l[3]*.03,l[3]*.09)).join('')+L.map(l=>T(l,`fill="${N}" stroke="${N}" stroke-width="${l[3]*.25}"`)).join('')+L.map(l=>T(l,`fill="${l[4]}" stroke="${l[4]}" stroke-width="${l[3]*.025}"`)).join(''),rotA,cx,cy)};
const full=f=>rc(-400,-400,3000,3000,f);
const adegan=(n,q,D,fx,z,ty,f)=>{TT=D*q;DUR=D;PR=q;CM=[960,540,1];sd=5;return full(f)+g(S[n]({}),`translate(${540-fx*z} ${ty}) scale(${z})`)};
const TH={
utuh(){TT=1.2;DUR=5;PR=.6;let s=full(Y2)+sun(600,900,330)+g(cA(0,0,1.2,P3,Y4),'translate(1680 640)')+g(cA(0,0,1,P3,Y4),'translate(170 420)')+rc(-50,890,2100,300,P1)+rc(-50,882,2100,16,P4);
 s+=p('M250 860H890L1130 -60H20Z','#ffffff','opacity=".45"')+p('M370 860H770L900 -60H240Z','#ffffff','opacity=".45"')+koperB(570,1030,1.75,1).replace(/<path d="M-190 -112H190[^>]*>|<path d="M-130 -112H130[^>]*>/g,'');
 s+=foto(300,420,1.15,-13,duaMini())+foto(570,250,1.2,5,c(30,-50,36,Y1)+rc(-92,20,184,60,B2)+ol('M-60 10H40L24 40H-44Z',P1,5)+ol('M-10 0V-80L40 -6Z',Y4,5),'#ffffff',B5)+foto(800,470,1.05,13,rumahS(0,70,.36),'#ffffff',Y3);
 s+=fig({who:'s',x:1140,y:1040,z:1.28,pose:'knees',mood:'happy',A:[70,112],B:[60,104],nod:-6})+koper(1640,1040,1.0,{f:B3});
 s+=[[420,640],[700,640],[520,560],[140,250],[960,300],[640,700],[880,150]].map(([x,y],i)=>c(x,y,15,Y4,`stroke="${N}" stroke-width="5"`)).join('');
 return s+ttl([['Kenangan yang tak bisa',1375,178,70,Y4],['KUBAWA',1390,325,150,P2],['PULANG',1420,480,150,P2]],'middle',-3,1390,320)},
c1(){return adegan('balon',.32,4.8,965,1.38,555,B4)+ttl([['Tidak semua yang kita',540,255,72,Y4],['GENGGAM',540,405,150,Y1],['tetap di tangan kita',540,520,72,Y4]],'middle',-3,540,400)},
c2(){return adegan('ayunkosong',.4,4.7,960,1.5,400,B2)+ttl([['Kamu tidak lagi',540,305,102,Y4],['ADA DI SANA',540,475,126,P2]],'middle',-3,540,400)},
c3(){return adegan('hatibesar',.5,3.8,955,1.62,290,Y3)+ttl([['Mencintai tidak harus',540,305,72,Y4],['MEMILIKI',540,480,176,P2]],'middle',-3,540,400)},
c4(){return adegan('terarium',.5,3.5,960,1.42,470,P3)+ttl([['Tetap hidup di dalam',540,315,76,Y4],['KENANGAN',540,480,146,Y1]],'middle',-3,540,400)}
};
window.thumb=n=>{const P=n!='utuh';PORT=0;const s=TH[n](),w=P?1080:1920,h=P?1920:1080;document.body.innerHTML=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${s}</svg>`};
