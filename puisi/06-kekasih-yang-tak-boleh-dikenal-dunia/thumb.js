// Judul: [teks, x, y, ukuran, warna]; garis navy tebal + bayangan supaya terbaca saat kecil
const ttl=(L,an='middle',rotA=-3,cx=0,cy=0)=>{const T=(l,e,dx=0,dy=0)=>`<text x="${l[1]+dx}" y="${l[2]+dy}" font-family="Lem" font-weight="700" font-size="${l[3]}" text-anchor="${an}" stroke-linejoin="round" ${e}>${l[0]}</text>`;
 return rot(L.map(l=>T(l,`fill="${N}" stroke="${N}" stroke-width="${l[3]*.27}"`,l[3]*.03,l[3]*.09)).join('')+L.map(l=>T(l,`fill="${N}" stroke="${N}" stroke-width="${l[3]*.25}"`)).join('')+L.map(l=>T(l,`fill="${l[4]}" stroke="${l[4]}" stroke-width="${l[3]*.025}"`)).join(''),rotA,cx,cy)};
const full=f=>rc(-400,-400,3000,3000,f);
const adegan=(n,q,D,fx,z,ty,f)=>{TT=D*q;DUR=D;PR=q;CM=[960,540,1];sd=5;return full(f)+g(S[n]({}),`translate(${540-fx*z} ${ty}) scale(${z})`)};
const TH={
utuh(){TT=1.2;DUR=5;PR=.6;let s=full(B2)+[...Array(20)].map((_,i)=>p(`M560 560L${560+2600*cos(i*.314)} ${560+2600*sin(i*.314)}L${560+2600*cos(i*.314+.157)} ${560+2600*sin(i*.314+.157)}Z`,B3)).join('')+c(520,560,430,P2)+c(520,560,330,P3);
 s+=rc(-50,960,2100,300,B1)+rc(-50,952,2100,14,B4)+orc(440,40,180,1000,P1,10,13)+rc(462,62,136,900,'#d93f7a',6);
 s+=fig({who:'j',x:250,y:1230,z:1.55,f:1,mood:'sad',A:[80,96],nod:8})+fig({who:'h',x:800,y:1230,z:1.55,mood:'cry',A:[80,96],nod:8})+gembok(530,560,1.7);
 return s+ttl([['KEKASIH',1440,300,165,Y1],['yang tak boleh',1430,455,92,Y4],['DIKENAL',1440,630,165,P2],['DUNIA',1440,810,165,P2]],'middle',-3,1440,540)},
c1(){return adegan('dindingtelinga',.55,4.3,975,1.62,430,P1)+ttl([['Namamu harus',540,250,92,Y4],['KUBISIKKAN',540,400,132,Y1]],'middle',-3,540,330)},
c2(){return adegan('topeng',.5,3.2,930,1.6,360,P2)+ttl([['Aku harus belajar',540,270,86,Y4],['TERSENYUM',540,430,142,Y1]],'middle',-3,540,360)},
c3(){return adegan('tiraicahaya',.9,5.5,960,1.62,250,B2)+ttl([['Aku ingin dicintai',540,290,86,Y4],['TANPA',540,440,140,P2],['SEMBUNYI',540,600,150,P2]],'middle',-3,540,440)},
c4(){return adegan('duapintu',.5,5.6,960,1.5,430,P1)+ttl([['Harus kamu cintai',540,250,86,Y4],['TANPA DIAKUI',540,400,122,Y1]],'middle',-3,540,330)}
};
window.thumb=n=>{const P=n!='utuh';PORT=0;const s=TH[n](),w=P?1080:1920,h=P?1920:1080;document.body.innerHTML=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${s}</svg>`};
