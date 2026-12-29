// Thumbnail gaya Senja: adegan video dipakai lagi, judul huruf sambung krem dan emas. Satu per video.
// Judul: [teks, x, y, ukuran, warna]
const EM='#ffd676',KP='#fff4de';
const ttl=(L,a=-3,cx=540,cy=300)=>{const T=(l,e,dy=0)=>`<text x="${l[1]}" y="${l[2]+dy}" font-family="Tulis" font-size="${l[3]}" text-anchor="middle" stroke-linejoin="round" ${e}>${l[0]}</text>`,z=(m,o,dy)=>L.map(l=>T(l,`fill="#3a1826" stroke="#3a1826" stroke-width="${(l[3]*m).toFixed(1)}" opacity="${o}"`,dy)).join('');
 return`<g transform="rotate(${a} ${cx} ${cy})">${z(.5,.22,10)}${z(.36,.4,8)}${z(.24,1,5)}${L.map(l=>T(l,`fill="${l[4]}" stroke="${l[4]}" stroke-width="${(l[3]*.075).toFixed(1)}"`)).join('')}</g>`};
const adegan=async(n,t,fx,z,ty)=>{await Promise.all(perlu(n).map(muat));TT=t;DUR=5;PR=.5;CM=[960,540,1.03];return g(adeganS(n),`translate(${540-fx*z} ${ty}) scale(${z})`)};
const TH={
async utuh(){await Promise.all(perlu('tutuh').map(muat));TT=1.4;PR=.5;CM=[960,540,1.03];return adeganS('tutuh')+ttl([['Ternyata Aku',590,235,120,KP],['Salah',590,440,215,EM],['Memercayaimu',590,610,118,KP]],-4,590,400)},
async c1(){return await adegan('perempuanlain',1.5,968,1.9,-20)+ttl([['Ternyata ada',540,1490,108,KP],['perempuan lain',540,1650,112,EM]],-3,540,1560)},
async c2(){return await adegan('pergi',1.6,1045,1.9,40)+ttl([['Hari ini, aku ingin',540,300,92,KP],['berhenti',540,500,205,EM]],-3,540,380)},
async c3(){return await adegan('kauhancurkan',1.5,960,1.8,30)+ttl([['Perasaanku',540,1515,118,KP],['kamu hancurkan',540,1665,106,EM]],-3,540,1590)}
};
window.thumb=async n=>{const P=n!='utuh';PORT=0;const s=await TH[n](),w=P?1080:1920,h=P?1920:1080;await Promise.all(perlu('_kertas').map(muat));document.body.innerHTML=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${s}${kertasL(w,h)}</svg>`};
