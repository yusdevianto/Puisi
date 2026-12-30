// Thumbnail gaya Senja: adegan video dipakai lagi, judul huruf sambung krem dan emas. Satu per video.
// Judul: [teks, x, y, ukuran, warna]
const EM='#ffd676',KP='#fff4de';
const ttl=(L,a=-3,cx=540,cy=300)=>{const T=(l,e,dy=0)=>`<text x="${l[1]}" y="${l[2]+dy}" font-family="Tulis" font-size="${l[3]}" text-anchor="middle" stroke-linejoin="round" ${e}>${l[0]}</text>`,z=(m,o,dy)=>L.map(l=>T(l,`fill="#3a1826" stroke="#3a1826" stroke-width="${(l[3]*m).toFixed(1)}" opacity="${o}"`,dy)).join('');
 return`<g transform="rotate(${a} ${cx} ${cy})">${z(.5,.22,10)}${z(.36,.4,8)}${z(.24,1,5)}${L.map(l=>T(l,`fill="${l[4]}" stroke="${l[4]}" stroke-width="${(l[3]*.075).toFixed(1)}"`)).join('')}</g>`};
const adegan=async(n,t,fx,z,ty)=>{await Promise.all(perlu(n).map(muat));TT=t;DUR=5;PR=.5;CM=[960,540,1.03];return g(adeganS(n),`translate(${540-fx*z} ${ty}) scale(${z})`)};
const TH={
async utuh(){await Promise.all(perlu('thutuh').map(muat));TT=1.4;PR=.5;CM=[960,540,1.03];return adeganS('thutuh')+ttl([['Bodohnya Aku',590,290,128,EM],['yang Terlalu',590,455,108,KP],['Mencintaimu',590,625,136,KP]],-4,590,460)},
async c1(){return await adegan('siramibatu',1.5,980,1.85,-60)+ttl([['Betapa',540,300,120,KP],['bodohnya aku',540,475,132,EM]],-3,540,380)},
async c2(){return await adegan('peluk',1.5,960,2,-60)+ttl([['Memeluk diriku',540,300,108,KP],['yang dahulu',540,470,140,EM]],-3,540,380)},
async c3(){return await adegan('dirikusendiri',1.5,960,1.8,10)+ttl([['Kehilangan',540,1530,118,KP],['diri sendiri',540,1700,145,EM]],-3,540,1610)}
};
window.thumb=async n=>{const P=n!='utuh';PORT=0;const s=await TH[n](),w=P?1080:1920,h=P?1920:1080;await Promise.all(perlu('_kertas').map(muat));document.body.innerHTML=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${s}${kertasL(w,h)}</svg>`};
