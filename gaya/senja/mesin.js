// MESIN SENJA: kamera, transisi, caption, dan pemuat lukisan. Dipakai bersama urut.js dan lines.js tiap puisi.
// Lukisan dibuat oleh alat/lukis.js lalu dipasang lewat pasang(); SP[adegan] = daftar gambar per lapisan.
let CM=[960,540,1],KM={rot:0,orb:0,dl:0,f:null,bu:0},PORT=0,SP={},LIM=1e9,C0=-9;const END=SHOTS.at(-1)[0],TRD={c:0,x:.55,y:.7,g:.7,p:.9,h:.75,o:.7,w:.45,z:.55,n:.9,s:.5,t:.9};
const rc=(x,y,w,h,f,r=0,e='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${e}/>`,op=(s,o)=>o>=.999?s:o<=.001?'':`<g opacity="${o.toFixed(3)}">${s}</g>`;
// kedalaman bidang: f = yang tajam (0 latar d<.45, 1 tokoh, 2 depan d>=.9), bu = kuat buramnya. Hanya untuk kode kamera berfokus.
let _kb=0;const buramD=d=>{const f=KM.f,b=KM.bu;return f==null?0:b*(d>=.9?Math.min(1,2-f):d>=.45?Math.max(f-1,(1-f)*.7,0):.35*Math.min(1,f)+.65*Math.max(0,f-1))};
const kabur=(s,b,by=b)=>{if(b<.4&&by<.4)return s;const i='kb'+(_kb++%99);return`<filter id="${i}" x="-960" y="-1080" width="3840" height="3240" filterUnits="userSpaceOnUse"><feGaussianBlur stdDeviation="${b.toFixed(2)} ${by.toFixed(2)}"/></filter><g filter="url(#${i})">${s}</g>`};
const pl=(s,d)=>kabur(plT(s,d),buramD(d));
const plT=(s,d)=>{const k=.4+.75*d,dk=KM.dl?KM.dl*(.72-d)*1.35:0,ox=KM.orb?(0.72-d)*KM.orb*140:0,oy=KM.orb?Math.abs(KM.orb)*(0.72-d)*16:0,z=Math.max(1.001,1+(CM[2]-1)*k+dk),x=960+(CM[0]-960)*k+ox,y=540+(CM[1]-540)*k+oy,rt=KM.rot?` rotate(${(KM.rot*(.55+.45*Math.min(1,d))).toFixed(3)})`:'';return`<g transform="translate(960 540)${rt} scale(${z.toFixed(5)}) translate(${(-x).toFixed(3)} ${(-y).toFixed(3)})">${s}</g>`};
const LAPIS={};
const lapisan=n=>LAPIS[n]||(benih=7,LAPIS[n]=S[n]().flat(9).filter(Boolean));
// untuk alat/lukis.js: rekam satu adegan -> [kunci|null], lalu lukis yang belum ada
const REK={};
window.rekam=n=>{const A=lapisan(n);REK[n]=[];let h=0;for(const c of n)h=(h*31+c.charCodeAt(0))%99991;return A.map((e,i)=>{if(!e.lukis)return null;const L=new Kv(e.ss);benih=1+h*7+i*131;e.lukis(L);const q=L.op.length?L.kotakBatas():[0,0,0,0];if(q[2]<=q[0]||q[3]<=q[1])return null;REK[n][i]=L;return L.kunci()})};
window.lukis=async(n,i)=>{const L=REK[n][i].lukis(),c=new OffscreenCanvas(L.W,L.H),x=c.getContext('2d'),I=x.createImageData(L.W,L.H),d=I.data,D=L.d;for(let i=0;i<D.length;i+=4){d[i]=D[i];d[i+1]=D[i+1];d[i+2]=D[i+2];d[i+3]=D[i+3]*255}x.putImageData(I,0,0);const besar=L.W*L.H>1.2e6,b=new Uint8Array(await(await c.convertToBlob(besar?{type:'image/webp',quality:.96}:{type:'image/png'})).arrayBuffer());let t='';for(let i=0;i<b.length;i+=32768)t+=String.fromCharCode.apply(null,b.subarray(i,i+32768));return{b:btoa(t),e:besar?'webp':'png',x:L.x0*KS,y:L.y0*KS,w:L.W/L.k*KS,h:L.H/L.k*KS}};
window.pasang=M=>{SP=M};
const IM=new Map();
const muat=async u=>{let im=IM.get(u);if(im){IM.delete(u);IM.set(u,im);return im.siap}im=new Image();im.src=u;im.siap=im.decode();IM.set(u,im);if(IM.size>70)IM.delete(IM.keys().next().value);return im.siap};
// t (opsional): hanya gambar yang tampil di sekitar detik itu (lapisan ber-ada, dari hidup.js)
const perlu=(n,t)=>[...(SP[n]||[]).filter((s,i)=>{if(!s)return false;const e=t==null?null:lapisan(n)[i];return!e||!e.ada||e.ada(t)||e.ada(t+.12)}).map(s=>s.u),...(SP._kertas?[SP._kertas[0].u]:[])];
function adeganS(n){const A=lapisan(n),G=SP[n]||[];let o='',b='',d=null;const tutup=()=>{if(b)o+=pl(b,d);b=''};A.forEach((e,i)=>{if(e.ada&&!e.ada(TT))return;let s='';if(e.f)s=e.f(TT);else if(G[i])s=tempel(G[i],e.gerak?e.gerak(TT):'',e.op?`opacity="${cl(e.op(TT)).toFixed(3)}"`:'');if(!s)return;if(e.klip)s=`<clipPath id="kl${i}"><path d="${e.klip}"/></clipPath><g clip-path="url(#kl${i})">${s}</g>`;if(e.d!==d){tutup();d=e.d}b+=s});tutup();return o}
// potong: [[bagian waktu, x, y, zoom], ...] = beberapa jarak dalam satu gambar, tanpa ganti adegan
const potongan=(o,cm)=>{if(!o||!o.potong)return cm;let q=o.potong[0];for(const p of o.potong)if(PR>=p[0])q=p;const[,x,y,z]=q;return[x,y,z,x,y,z*1.05]};
function shot(i,t){const[a,n,o,cm,tr,px]=SHOTS[i],b=SHOTS[i+1][0],d0=TRD[tr]/2;TT=t-a+d0;DUR=b-a+d0+TRD[SHOTS[i+1][4]||'c']/2;PR=cl(TT/DUR);const e=o&&o.ease=='linear'?PR:o&&o.ease=='masuk'?PR*PR:o&&o.ease=='keluar'?1-(1-PR)*(1-PR):.45*PR+.55*ss(0,1,PR);
 let[x0,y0,z0,x1,y1,z1]=potongan(o,cm);const dr=o&&o.drift||0;let x=x0+(x1-x0)*e+(3+dr*9)*sin(TT*.9),y=y0+(y1-y0)*e+(2.5+dr*7)*sin(TT*1.1+1),z=z0*Math.pow(z1/z0,e);
 const rot=o&&(o.rot0||o.rot1)?(o.rot0||0)+((o.rot1??(o.rot0||0))-(o.rot0||0))*e:0;
 const orb=o&&o.orb?(o.orb[0]+(o.orb[1]-o.orb[0])*e):0;
 const dl=o&&o.dolly?(o.dolly[0]+(o.dolly[1]-o.dolly[0])*e):0;
 const ext=rot||orb||dl?Math.abs(rot)*.022+Math.abs(orb)*.06+Math.abs(dl)*.14:0;
 if(PORT){const ox=(px||960)+(x1-x0)*.16*(e-.5);x=ox;z=1+(z-1)*(o&&o.pot||.38);y=540+(y-540)*(o&&o.pot||.3)}z=Math.max(z+ext,1.02);CM=[x,y,z];KM={rot:PORT?rot*.6:rot,orb:PORT?orb*.65:orb,dl,f:o&&o.fokus?o.fokus[0]+(o.fokus[1]-o.fokus[0])*ss(.3,.62,PR):null,bu:o&&o.buram||13};let s=adeganS(n);if(PORT)s=g(s,`translate(${(960-(px||960)).toFixed(1)} 0)`);
 if(s.includes('clipPath'))s=s.replace(/id="([\w]+)"/g,`id="$1_${i}"`).replace(/url\(#(\w+)\)/g,`url(#$1_${i})`);return s}
const KR='#fff3d6',GL='#3a2340';
// s = sapuan cepat (kamera menyapu ke adegan berikutnya), t = menembus jendela (pakai setelah kamera TEMBUS)
const sapuT=(A,B,q,w,h)=>{const u=q<.5?4*q*q*q:1-4*Math.pow(1-q,3),K=(s,i)=>`<clipPath id="sT${i}"><rect x="-2" y="0" width="${w+4}" height="${h}"/></clipPath><g clip-path="url(#sT${i})">${s}</g>`;return kabur((u<1?g(K(A,0),`translate(${(-u*w).toFixed(1)} 0)`):'')+(u>0?g(K(B,1),`translate(${((1-u)*w).toFixed(1)} 0)`):''),w*.065*Math.pow(sin(Math.PI*q),2),0)};
const tembusT=(A,B,q,w,h)=>{const e=q*q,X=w/2,Y=PORT?h*.422:h/2,m=(s,z)=>`<g transform="translate(${X} ${Y}) scale(${z.toFixed(4)}) translate(${-X} ${-Y})">${s}</g>`;return m(A,1+e*2.4)+op(m(B,1.0+.12*(1-ss(0,1,q))),ss(.4,.85,q))};
function mixT(A,B,k,q,w,h){const e=ss(0,1,q),cx=w/2,cy=h*.46;
 if(k=='s')return sapuT(A,B,q,w,h);if(k=='t')return tembusT(A,B,q,w,h);
 if(k=='x')return A+op(`<g>${B}</g>`,e);
 if(k=='y'||k=='g')return(q<.5?A:B)+rc(-50,-50,w+100,h+100,k=='y'?KR:GL,0,`opacity="${(1-Math.abs(q-.5)*2).toFixed(3)}"`);
 if(k=='w'){const u=q<.5?2*q*q:1-2*(1-q)*(1-q);return g(A,`translate(${-u*w} 0)`)+`<g transform="translate(${(1-u)*w} 0)"><clipPath id="wT"><rect x="0" y="0" width="${w}" height="${h}"/></clipPath><g clip-path="url(#wT)">${B}</g></g>`}
 if(k=='z')return`<g transform="translate(${cx} ${cy}) scale(${1+e*1.1}) translate(${-cx} ${-cy})">${A}</g>`+op(`<g transform="translate(${cx} ${cy}) scale(${.72+.28*e}) translate(${-cx} ${-cy})">${B}</g>`,ss(.35,.8,q));
 if(k=='o'||k=='h'){const R1=Math.hypot(w,h)*.62*Math.pow(e,1.5),sh=k=='o'?`<circle cx="${cx}" cy="${cy}" r="${R1}"/>`:`<path d="M0 60C-90 0 -84 -66 -42 -66C-16 -66 -4 -46 0 -34C4 -46 16 -66 42 -66C84 -66 90 0 0 60Z" transform="translate(${cx} ${cy}) scale(${R1/26})"/>`;return A+`<clipPath id="oT">${sh}</clipPath>`+sh.replace('/>',` fill="${KR}" stroke="${KR}" stroke-width="${k=='o'?24:24/Math.max(.05,R1/26)}"/>`)+`<g clip-path="url(#oT)">${B}</g>`}
 if(k=='n'){const r=r7(29);let P='',Q='';for(let i=0;i<13;i++){const x=(i%5+.5)/5*w+r(w*.1,-w*.1),y=((i/5|0)+.5)/3*h+r(h*.12,-h*.12),u=cl((q-r(.32))/.66),R=Math.pow(u,1.3)*Math.max(w,h)*.36;if(R<1)continue;const S=m=>{let d='';for(let j=0;j<28;j++){const a=j*Math.PI/14,z=R*m*(1+.09*Math.sin(a*3+i)+.05*Math.sin(a*7+i*2)+.03*Math.sin(a*13+i));d+=`${j?'L':'M'}${(x+z*Math.cos(a)).toFixed(1)} ${(y+z*Math.sin(a)).toFixed(1)}`}return d+'Z'};P+=S(1);Q+=S(1.05)}return A+`<path d="${Q}" fill="#e8b7a8" opacity=".55"/><clipPath id="nT"><path d="${P}"/></clipPath><g clip-path="url(#nT)">${B}</g>`}
 if(k=='p'){let o=q<.5?A:B;const r=r7(77);for(let i=0;i<90;i++){const x0=r(1.25,-.25),y0=r(1.1,-.1),z=r(7,3.4)*Math.max(w,h)/1920,u=q*2.1-1.05,s=z*Math.max(0,1.25-Math.abs(u)*.75);o+=`<path d="M-16 0Q-6 -13 14 -5Q18 0 14 6Q-4 11 -16 0Z" fill="${['#ee9a92','#f9c4ae','#d9667a','#fbd9a8','#c3a0c0'][i%5]}" stroke="#7c3a45" stroke-width=".9" transform="translate(${((x0+u*1.35)*w).toFixed(1)} ${((y0+u*.35)*h).toFixed(1)}) rotate(${(i*41+q*240).toFixed(0)}) scale(${s.toFixed(2)})"/>`}return o}
 return q<.5?A:B}
const idx=t=>{let i=SHOTS.length-2;while(i>0&&SHOTS[i][0]>t)i--;return i};
const PO=q=>g(q,`translate(${540-960*1.7778} -150) scale(1.7778)`);
function aktif(t){const i0=idx(C0+.5),i1=idx(LIM-.3);let i=cl(idx(t),i0,i1);const din=TRD[SHOTS[i][4]],nx=SHOTS[i+1],dn=TRD[nx[4]||'c'];if(i>i0&&din&&t<SHOTS[i][0]+din/2)return[i-1,i,SHOTS[i][4],(t-SHOTS[i][0])/din+.5];if(i<i1&&dn&&t>nx[0]-dn/2)return[i,i+1,nx[4],(t-nx[0])/dn+.5];return[i,-1]}
function gambar(t){const w=PORT?1080:1920,h=PORT?1920:1080,[a,b,k,q]=aktif(t),D=j=>{const s=shot(j,t);return PORT?PO(s):s};if(b<0)return D(a);const A=D(a);return mixT(A,D(b),k,q,w,h)}
// ---------- caption: huruf sambung krem, bayangan cokelat ----------
const _c=document.createElement('canvas').getContext('2d'),mW={};
const W=(w,s)=>{if(!(w in mW)){_c.font='100px Tulis';mW[w]=_c.measureText(w).width/100}return mW[w]*s};
const capof=(l,port)=>{const i=SCENEOF(l.a+.12),S0=SHOTS[i],j=LINES.filter(q=>q.a<l.a&&SCENEOF(q.a+.12)==i).length;if(!port){const C=S0[6];return C[Math.min(j,C.length-1)]}const s=S0[7],k=s[Math.min(j,s.length-1)],a=[-2.4,2,-1.4,2.4][(i+j)%4];return[540,(k=='T'?330+(i%2)*30:k=='M'?1000:1560-(i%3)*30)+(s.length>1&&s[0]==s[1]&&j?230:0),930,a]};
function layout(l,port){if(l['L'+port])return l['L'+port];const cp=capof(l,port),mx=cp[2],nw=mx<700&&!port,z=port?70:nw?56:62,kz=port?102:nw?82:92;const ws=l.w.map(k=>({t:k[0],s:k[1],k:k[2],z:k[2]?kz:z}));const sp=.34,wd=a=>a.reduce((x,w)=>x+W(w.t,w.z)+w.z*sp,0);
 const nr=Math.max(1,Math.ceil(wd(ws)/mx)),tot=wd(ws);let best=null;const rec=(i,rows)=>{if(rows.length>nr+1)return;if(i==ws.length){let c0=rows.length*mx*.16;for(const r of rows){const w=wd(r);if(w>mx)c0+=1e6+(w-mx)*100;c0+=Math.pow(w-tot/rows.length,2)/mx*.6}if(!best||c0<best[0])best=[c0,rows.map(r=>r.slice())];return}for(let j=i+1;j<=ws.length;j++)rec(j,[...rows,ws.slice(i,j)])};rec(0,[]);
 const rows=best[1].map(r=>{let w=wd(r),f=Math.min(1,mx/w);r.forEach(q=>q.z*=f);return{r,w:wd(r)-r[r.length-1].z*sp,h:Math.max(...r.map(q=>q.z))}});return l['L'+port]={cp,rows,H:rows.reduce((a,r)=>a+r.h*1.32,0)}}
function subs(t,port){let o='';for(let li=0;li<LINES.length;li++){const l=LINES[li];if(t<l.a-.1||t>l.b+.3||l.a>=LIM||l.b<C0)continue;const out=1-ss(l.b,l.b+.22,t),{rows,H,cp}=layout(l,port),[cx0,cy0,mx,ang]=cp,lt=t-l.a,rw=Math.max(...rows.map(r=>r.w))/2+30,VW=port?1080:1920,VH=port?1920:1080,cx=cl(cx0,rw+(port?26:36),VW-rw-(port?26:36)),cy=cl(cy0,H/2+(port?215:40),VH-H/2-(port?210:44));let y=cy-H/2;const o3=['','','',''];
 rows.forEach((r,ri)=>{y+=r.h*1.32;let x=cx-r.w/2;for(const q of r.r){const w=W(q.t,q.z),X=x+w/2;x+=w+q.z*.34;const k=cl((t-q.s+.1)/.5);if(k<=0)continue;const e=1-Math.pow(1-k,3),yy=y-r.h*.34+16*(1-e)+2.4*sin(t*1.5+X*.006),z=.94+.06*e+(q.k?.04*sin(Math.PI*k)+.012*sin(t*2.6+li):0),O=e*out;
  const T=(at,m=1,dy=0)=>`<text transform="translate(${X.toFixed(1)} ${(yy+dy).toFixed(1)}) scale(${z.toFixed(4)})" text-anchor="middle" font-family="Tulis" font-size="${q.z.toFixed(1)}" stroke-linejoin="round" opacity="${(O*m).toFixed(3)}" ${at}>${q.t}</text>`,s=q.z/70;
  o3[0]+=T(`fill="#3a1826" stroke="#3a1826" stroke-width="${(30*s).toFixed(1)}"`,.16,5)+T(`fill="#3a1826" stroke="#3a1826" stroke-width="${(21*s).toFixed(1)}"`,.26,4);o3[1]+=T(`fill="#4a2028" stroke="#4a2028" stroke-width="${(12.5*s).toFixed(1)}"`,.92,2);o3[2]+=T(`fill="${q.k?'#ffdf8c':'#fdf3e0'}" stroke="${q.k?'#ffdf8c':'#fdf3e0'}" stroke-width="${(q.k?4.6*s:3.6*s).toFixed(1)}"`)}});
  o+=`<g transform="translate(0 ${(-3*lt).toFixed(1)}) rotate(${(ang+.35*sin(lt*1.1)).toFixed(2)} ${cx} ${cy})">${o3.join('')}</g>`}return o}
const kertasL=(w,h)=>SP._kertas?`<g style="mix-blend-mode:multiply"><image href="${SP._kertas[0].u}" width="${Math.max(w,h)}" height="${Math.min(w,h)}" preserveAspectRatio="none" ${h>w?`transform="translate(${w} 0) rotate(90)"`:''}/></g>`:'';
window.frame=async(t,port,c0,c1,lim)=>{PORT=port;LIM=lim||1e9;C0=c0;const[a,b]=aktif(t),w=port?1080:1920,h=port?1920:1080;await Promise.all([a,b].filter(i=>i>=0).flatMap(i=>perlu(SHOTS[i][1],t-SHOTS[i][0]+TRD[SHOTS[i][4]]/2)).map(muat));const nx=SHOTS[a+1];if(nx&&nx[0]-t<1.5&&nx[1])perlu(nx[1],0).forEach(muat);
 let s=gambar(t);TT=t;s+=kertasL(w,h)+subs(t,port);const f=1-Math.min(ss(c0,c0+.4,t+.12),1-ss(c1-(lim?.9:1.8),c1-.05,t));if(f>0)s+=rc(-50,-50,w+100,h+100,GL,0,`opacity="${f.toFixed(3)}"`);document.body.innerHTML=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${s}</svg>`};
S._kertas=()=>[lap(0,L=>L.titik('kertas',[0,0,1344,756]),null,1)];TK.kertas=()=>(x,y)=>{const v=.978+.034*(butir(x*1.7,y*1.7)-.5)*2+.04*(fbm(x/3,y/3)-.5),n=(fbm(x/120,y/120)-.5)*.03,p=255*jepit(v+n);return[p,p*.995,p*.982,1]};
window.DAFTAR=()=>[...new Set(['_kertas',...SHOTS.slice(0,-1).map(s=>s[1]),...(window.TAMBAHAN||[])])];
