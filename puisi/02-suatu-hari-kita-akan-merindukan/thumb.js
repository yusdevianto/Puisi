// Thumbnail landscape puisi 2: foto pelukan keluarga + judul
const ttl=(L,an='middle',rotA=-3,cx=0,cy=0)=>{const T=(l,e,dx=0,dy=0)=>`<text x="${l[1]+dx}" y="${l[2]+dy}" font-family="Lem" font-weight="700" font-size="${l[3]}" text-anchor="${an}" stroke-linejoin="round" ${e}>${l[0]}</text>`;
 return rot(L.map(l=>T(l,`fill="${N}" stroke="${N}" stroke-width="${l[3]*.27}"`,l[3]*.03,l[3]*.09)).join('')+L.map(l=>T(l,`fill="${N}" stroke="${N}" stroke-width="${l[3]*.25}"`)).join('')+L.map(l=>T(l,`fill="${l[4]}" stroke="${l[4]}" stroke-width="${l[3]*.025}"`)).join(''),rotA,cx,cy)};
window.thumb=()=>{TT=1.6;DUR=4;PR=.5;CM=[960,540,1];sd=5;PORT=0;
 const inn=S.duo({a:'g',b:'m',c:'f',bg:'senja',peluk:1});
 let s=rc(-100,-100,2200,1300,B3)+[...Array(20)].map((_,i)=>p(`M480 540L${480+2600*cos(i*.314)} ${540+2600*sin(i*.314)}L${480+2600*cos(i*.314+.157)} ${540+2600*sin(i*.314+.157)}Z`,B2)).join('');
 s+=g(rc(-402,-492,820,1010,N,26)+rc(-420,-510,820,1010,Y4,22,`stroke="${N}" stroke-width="12"`)
  +`<clipPath id="ft"><rect x="-372" y="-462" width="724" height="800" rx="10"/></clipPath><g clip-path="url(#ft)"><g transform="translate(-10 -62) scale(1.47) translate(-1035 -510)">${inn}</g></g>`
  +rc(-372,-462,724,800,'none',10,`stroke="${N}" stroke-width="9"`)
  +heart(-10,420,1.0,P1,`stroke="${N}" stroke-width="8"`)+rot(rc(-120,-548,220,74,Y1,4,`stroke="${N}" stroke-width="7"`),-4,0,-510),'translate(490 545) rotate(-5)');
 s+=[[1000,95,.8,P2],[1800,75,.75,Y1],[1800,985,.9,P2],[1060,990,.7,Y1]].map(([x,y,z,f])=>heart(x,y,z,f,`stroke="${N}" stroke-width="8"`)).join('');
 s+=ttl([['SUATU HARI',1410,290,130,Y4],['kita akan',1410,440,92,'#ffffff'],['MERINDUKAN',1410,605,116,P2],['HARI INI',1410,820,184,Y1]],'middle',-3,1420,540);
 document.body.innerHTML=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" width="1920" height="1080">${s}</svg>`};
