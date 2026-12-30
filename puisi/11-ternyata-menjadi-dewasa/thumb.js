// Thumbnail gaya Senja untuk puisi 11: satu untuk video utuh dan satu per cuplikan.
window.TAMBAHAN=['thutuh'];
const EM='#ffd676',KP='#fff4de';
const ttl=(L,a=-3,cx=540,cy=300)=>{const T=(l,e,dy=0)=>`<text x="${l[1]}" y="${l[2]+dy}" font-family="Tulis" font-size="${l[3]}" text-anchor="middle" stroke-linejoin="round" ${e}>${l[0]}</text>`,z=(m,o,dy)=>L.map(l=>T(l,`fill="#3a1826" stroke="#3a1826" stroke-width="${(l[3]*m).toFixed(1)}" opacity="${o}"`,dy)).join('');
 return`<g transform="rotate(${a} ${cx} ${cy})">${z(.5,.22,10)}${z(.36,.4,8)}${z(.24,1,5)}${L.map(l=>T(l,`fill="${l[4]}" stroke="${l[4]}" stroke-width="${(l[3]*.075).toFixed(1)}"`)).join('')}</g>`};
const adegan=async(n,t,fx,z,ty)=>{await Promise.all(perlu(n).map(muat));TT=t;DUR=5;PR=.5;CM=[960,540,1.03];return g(adeganS(n),`translate(${540-fx*z} ${ty}) scale(${z})`)};
const TH={
async utuh(){await Promise.all(perlu('thutuh').map(muat));TT=1.4;PR=.5;CM=[960,540,1.03];return adeganS('thutuh')+ttl([['Menjadi',590,310,126,KP],['Dewasa',590,480,162,EM],['Tak Seindah Itu',590,645,104,KP]],-4,590,470)},
async c1(){return await adegan('ortuhujan',1.5,960,1.88,-20)+ttl([['Orang Tua',540,225,118,KP],['Juga Manusia',540,390,126,EM]],-3,540,310)},
async c2(){return await adegan('sepedasore',1.5,960,1.85,-20)+ttl([['Persahabatan',540,285,108,KP],['Sederhana',540,455,134,EM]],-3,540,370)},
async c3(){return await adegan('temuidirikecil',1.5,960,1.9,-20)+ttl([['Betapa Ironis',540,285,112,KP],['Menjadi Dewasa',540,455,116,EM]],-3,540,370)}
};
window.thumb=async n=>{const P=n!='utuh';PORT=0;const s=await TH[n](),w=P?1080:1920,h=P?1920:1080;await Promise.all(perlu('_kertas').map(muat));document.body.innerHTML=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${s}${kertasL(w,h)}</svg>`};
