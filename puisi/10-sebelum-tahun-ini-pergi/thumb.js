// Thumbnail gaya Senja untuk puisi 10: satu untuk video utuh dan satu per cuplikan.
window.TAMBAHAN=['thutuh'];
const EM='#ffd676',KP='#fff4de';
const ttl=(L,a=-3,cx=540,cy=300)=>{const T=(l,e,dy=0)=>`<text x="${l[1]}" y="${l[2]+dy}" font-family="Tulis" font-size="${l[3]}" text-anchor="middle" stroke-linejoin="round" ${e}>${l[0]}</text>`,z=(m,o,dy)=>L.map(l=>T(l,`fill="#3a1826" stroke="#3a1826" stroke-width="${(l[3]*m).toFixed(1)}" opacity="${o}"`,dy)).join('');
 return`<g transform="rotate(${a} ${cx} ${cy})">${z(.5,.22,10)}${z(.36,.4,8)}${z(.24,1,5)}${L.map(l=>T(l,`fill="${l[4]}" stroke="${l[4]}" stroke-width="${(l[3]*.075).toFixed(1)}"`)).join('')}</g>`};
const adegan=async(n,t,fx,z,ty)=>{await Promise.all(perlu(n).map(muat));TT=t;DUR=5;PR=.5;CM=[960,540,1.03];return g(adeganS(n),`translate(${540-fx*z} ${ty}) scale(${z})`)};
const TH={
async utuh(){await Promise.all(perlu('thutuh').map(muat));TT=1.4;PR=.5;CM=[960,540,1.03];return adeganS('thutuh')+ttl([['Sebelum',590,320,126,KP],['Tahun Ini',590,485,154,EM],['Pergi',590,655,148,KP]],-4,590,480)},
async c1(){return await adegan('doaortu',1.6,960,1.88,-20)+ttl([['Mereka yang',540,295,112,KP],['Tetap Tinggal',540,460,126,EM]],-3,540,375)},
async c2(){return await adegan('pelukhangat',1.5,960,1.92,-20)+ttl([['Masih Bisa',540,225,118,KP],['Kita Peluk',540,385,140,EM]],-3,540,305)},
async c3(){return await adegan('selamatdatang',1.6,960,1.85,-20)+ttl([['Selamat Datang',540,290,106,KP],['Tahun Baru',540,460,144,EM]],-3,540,375)}
};
window.thumb=async n=>{const P=n!='utuh';PORT=0;const s=await TH[n](),w=P?1080:1920,h=P?1920:1080;await Promise.all(perlu('_kertas').map(muat));document.body.innerHTML=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${s}${kertasL(w,h)}</svg>`};
