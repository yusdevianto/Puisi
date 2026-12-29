// Judul: [teks, x, y, ukuran, warna]; garis navy tebal + bayangan supaya terbaca saat kecil
const ttl=(L,an='middle',rotA=-3,cx=0,cy=0)=>{const T=(l,e,dx=0,dy=0)=>`<text x="${l[1]+dx}" y="${l[2]+dy}" font-family="Lem" font-weight="700" font-size="${l[3]}" text-anchor="${an}" stroke-linejoin="round" ${e}>${l[0]}</text>`;
 return rot(L.map(l=>T(l,`fill="${N}" stroke="${N}" stroke-width="${l[3]*.27}"`,l[3]*.03,l[3]*.09)).join('')+L.map(l=>T(l,`fill="${N}" stroke="${N}" stroke-width="${l[3]*.25}"`)).join('')+L.map(l=>T(l,`fill="${l[4]}" stroke="${l[4]}" stroke-width="${l[3]*.025}"`)).join(''),rotA,cx,cy)};
const full=f=>rc(-400,-400,3000,3000,f);
const adegan=(n,q,D,fx,z,ty,f)=>{TT=D*q;DUR=D;PR=q;CM=[960,540,1];sd=5;return full(f)+g(S[n]({}),`translate(${540-fx*z} ${ty}) scale(${z})`)};
const TH={
utuh(){TT=1.2;DUR=5;PR=.6;let s=full(P2)+[...Array(20)].map((_,i)=>p(`M560 560L${560+2600*cos(i*.314)} ${560+2600*sin(i*.314)}L${560+2600*cos(i*.314+.157)} ${560+2600*sin(i*.314+.157)}Z`,P3)).join('')+c(540,520,440,Y2)+c(540,520,330,Y4)+rc(-50,960,2100,300,B2)+rc(-50,952,2100,14,B4);
 s+=rumahS(540,975,2.35,'#ffffff',P1)+kel(540,1075,.95)+kucing(900,1060,1.0);
 return s+ttl([['RUMAH',1440,300,185,Y1],['yang sering kita',1440,455,88,Y4],['LUPA',1440,630,185,'#ffffff'],['SYUKURI',1440,815,165,Y1]],'middle',-3,1440,540)},
c1(){return adegan('sikatgigi',.4,4.3,960,1.7,300,P2)+ttl([['Kita sering lupa',540,1420,94,Y4],['BERARTINYA DIA',540,1570,102,Y1]],'middle',-3,540,1500)},
c2(){return adegan('jadidiri',.3,4.3,960,1.62,300,B3)+ttl([['Rumah bukan sekadar',540,250,72,Y4],['BANGUNAN',540,400,150,Y1]],'middle',-3,540,330)},
c3(){return adegan('pelukan',.5,3.5,970,1.6,330,Y2)+ttl([['Peluk mereka',540,250,120,Y4],['SELAGI ADA',540,410,144,P2]],'middle',-3,540,330)},
c4(){return adegan('doadulu',.9,3.5,965,1.62,470,N)+ttl([['Hidup yang dulu',540,240,100,Y4],['KITA DOAKAN',540,390,130,Y1]],'middle',-3,540,320)}
};
window.thumb=n=>{const P=n!='utuh';PORT=0;const s=TH[n](),w=P?1080:1920,h=P?1920:1080;document.body.innerHTML=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${s}</svg>`};
