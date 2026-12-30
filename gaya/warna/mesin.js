// MESIN WARNA: kamera dan transisi, dipakai bersama puisi Warna 12 ke atas (puisi 01-07 memakai mesin.js masing-masing).
// Kamera sama dengan gaya/senja/mesin.js; bila mengubah kamera, ubah keduanya. Panduan: panduan/kamera.md
const END=SHOTS.at(-1)[0],TRD={c:0,b:.9,x:.5,y:.6,g:.6,p:.8,h:.7,o:.6,w:.4,a:.8,k:.55,z:.5,s:.5,t:.9};
let PORT=0,KM={rot:0,orb:0,dl:0,f:null,bu:0};
// kedalaman bidang: f = yang tajam (0 latar d<.45, 1 tokoh, 2 depan d>=.9), bu = kuat buramnya. Hanya untuk kode kamera berfokus.
let _kb=0;const buramD=d=>{const f=KM.f,b=KM.bu;return f==null?0:b*(d>=.9?Math.min(1,2-f):d>=.45?Math.max(f-1,(1-f)*.7,0):.35*Math.min(1,f)+.65*Math.max(0,f-1))};
const kabur=(s,b,by=b)=>{if(b<.4&&by<.4)return s;const i='kb'+(_kb++%99);return`<filter id="${i}" x="-960" y="-1080" width="3840" height="3240" filterUnits="userSpaceOnUse"><feGaussianBlur stdDeviation="${b.toFixed(2)} ${by.toFixed(2)}"/></filter><g filter="url(#${i})">${s}</g>`};
// cahaya mengikuti emosi (opsi 'cahaya' di SHOTS, alat di kedalaman.js): latar digelapkan atau diterangi sebelum lapisan tokoh pertama. Tanpa opsi itu tidak ada yang berubah.
let CHY=null,PXP=960;
const pl=(s,d)=>{let a='';if(CHY){if(!CHY.b&&d>=.45){CHY.b=1;if(CHY.isi[0])a=plT(CHY.isi[0],.72)}if(d>=.9&&CHY.isi[1])s=jauhkan(s,CHY.isi[1][1],CHY.isi[1][0])}return a+kabur(plT(s,d),d===1.21?(PORT?6:9):buramD(d))};
// letak benda depan (d 1.21): di potret dipindah ke tepi yang terlihat dan diperkecil; tinggi = tirai atau kusen, tetap setinggi layar
const sudutLayar=(sisi,atas,z=1,tinggi=0)=>{const ay=1.6*sin(TT*.8+sisi),ex=sisi<0?0:1920,ey=atas?0:1080;if(!PORT)return`translate(${(ex+sisi*-ay*3).toFixed(1)} ${ey}) scale(${z}) rotate(${(ay*.35).toFixed(3)}) translate(${-ex} ${-ey})`;const k=1.3075,q=1+(CM[2]-1)*k,x=960+(PXP-960)*k,X=((sisi<0?660:1260)-1920+PXP)/q+x,Y=((atas?84:1164)-540)/q+540+(CM[1]-540)*k;return`translate(${X.toFixed(1)} ${Y.toFixed(1)}) scale(${(z*(tinggi?.28:.5)).toFixed(3)} ${(z*(tinggi?1.05:.5)).toFixed(3)}) rotate(${(ay*.35).toFixed(3)}) translate(${-ex} ${-ey})`};
const plT=(s,d)=>{const k=.4+.75*d,dk=KM.dl?KM.dl*(.72-d)*1.35:0,ox=KM.orb?(0.72-d)*KM.orb*140:0,oy=KM.orb?Math.abs(KM.orb)*(0.72-d)*16:0,z=Math.max(1.001,1+(CM[2]-1)*k+dk),x=960+(CM[0]-960)*k+ox,y=540+(CM[1]-540)*k+oy,rt=KM.rot?` rotate(${(KM.rot*(.55+.45*Math.min(1,d))).toFixed(3)})`:'';return`<g transform="translate(960 540)${rt} scale(${z.toFixed(5)}) translate(${(-x).toFixed(3)} ${(-y).toFixed(3)})">${s}</g>`};
// potong: [[bagian waktu, x, y, zoom], ...] = beberapa jarak dalam satu gambar, tanpa ganti adegan
const potongan=(o,cm)=>{if(!o||!o.potong)return cm;let q=o.potong[0];for(const p of o.potong)if(PR>=p[0])q=p;const[,x,y,z]=q;return[x,y,z,x,y,z*1.05]};
function shot(i,t){const[a,n,o,cm,tr,px]=SHOTS[i],b=SHOTS[i+1][0],d0=TRD[tr]/2;TT=t-a+d0;DUR=b-a+d0+TRD[SHOTS[i+1][4]||'c']/2;PR=cl(TT/DUR);const e=o&&o.ease=='linear'?PR:o&&o.ease=='masuk'?PR*PR:o&&o.ease=='keluar'?1-(1-PR)*(1-PR):.45*PR+.55*ss(0,1,PR);
 let[x0,y0,z0,x1,y1,z1]=potongan(o,cm);const dr=o&&o.drift||0;let x=x0+(x1-x0)*e+(3+dr*9)*sin(TT*.9),y=y0+(y1-y0)*e+(2.5+dr*7)*sin(TT*1.1+1),z=z0*Math.pow(z1/z0,e);
 const rot=o&&(o.rot0||o.rot1)?(o.rot0||0)+((o.rot1??(o.rot0||0))-(o.rot0||0))*e:0;
 const orb=o&&o.orb?(o.orb[0]+(o.orb[1]-o.orb[0])*e):0;
 const dl=o&&o.dolly?(o.dolly[0]+(o.dolly[1]-o.dolly[0])*e):0;
 const ext=rot||orb||dl?Math.abs(rot)*.022+Math.abs(orb)*.06+Math.abs(dl)*.14:0;
 if(PORT){const ox=(px||960)+(x1-x0)*.16*(e-.5);x=ox;z=1+(z-1)*(o&&o.pot||.38);y=540+(y-540)*(o&&o.pot||.3)}z=Math.max(z+ext,1.02);CM=[x,y,z];sd=7+i;CX=1;KM={rot:PORT?rot*.6:rot,orb:PORT?orb*.65:orb,dl,f:o&&o.fokus?o.fokus[0]+(o.fokus[1]-o.fokus[0])*ss(.3,.62,PR):null,bu:o&&o.buram||13};PXP=px||960;const ch=o&&o.cahaya;CHY=ch?{b:0,isi:CAHAYA[ch[0]](ch[1],ch[2],ch[3])}:null;let s=S[n](o||{});if(CHY){const h=CHY;CHY=null;if(!h.b&&h.isi[0])s+=plT(h.isi[0],.72);s+=plT(h.isi[2],.72)}if(PORT)s=g(s,`translate(${(960-(px||960)).toFixed(1)} 0)`);
 if(s.includes('clipPath'))s=s.replace(/id="([\w]+)"/g,`id="$1_${i}"`).replace(/url\(#(\w+)\)/g,`url(#$1_${i})`);return s}
const cloudEdge=(w,h,q)=>{let y=h*1.15-q*h*1.35,d=`M-50 ${h+80}V${y}`;const n=9,st=(w+100)/n;for(let i=0;i<n;i++)d+=`A${st*.56} ${st*.56} 0 0 1 ${-50+(i+1)*st} ${y+(i%2?0:18)}`;return d+`V${h+80}Z`};
// s = sapuan cepat (kamera menyapu ke adegan berikutnya), t = menembus jendela (pakai setelah kamera TEMBUS)
const sapuT=(A,B,q,w,h)=>{const u=q<.5?4*q*q*q:1-4*Math.pow(1-q,3),K=(s,i)=>`<clipPath id="sT${i}"><rect x="-2" y="0" width="${w+4}" height="${h}"/></clipPath><g clip-path="url(#sT${i})">${s}</g>`;return kabur((u<1?g(K(A,0),`translate(${(-u*w).toFixed(1)} 0)`):'')+(u>0?g(K(B,1),`translate(${((1-u)*w).toFixed(1)} 0)`):''),w*.065*Math.pow(sin(Math.PI*q),2),0)};
const tembusT=(A,B,q,w,h)=>{const e=q*q,X=w/2,Y=PORT?h*.422:h/2,m=(s,z)=>`<g transform="translate(${X} ${Y}) scale(${z.toFixed(4)}) translate(${-X} ${-Y})">${s}</g>`;return m(A,1+e*2.4)+op(m(B,1.0+.12*(1-ss(0,1,q))),ss(.4,.85,q))};
function mixT(A,B,k,q,w,h){const e=ss(0,1,q),cx=w/2,cy=h*.46;
 if(k=='s')return sapuT(A,B,q,w,h);if(k=='t')return tembusT(A,B,q,w,h);
 if(k=='x')return A+op(`<g>${B}</g>`,e);
 if(k=='y'||k=='g'){const f=k=='y'?Y4:N;return(q<.5?A:B)+rc(-50,-50,w+100,h+100,f,0,`opacity="${(1-Math.abs(q-.5)*2).toFixed(3)}"`)}
 if(k=='w'){const u=q<.5?2*q*q:1-2*(1-q)*(1-q);return g(A,`translate(${-u*w} 0)`)+`<g transform="translate(${(1-u)*w} 0)"><clipPath id="wT"><rect x="0" y="0" width="${w}" height="${h}"/></clipPath><g clip-path="url(#wT)">${B}</g></g>`}
 if(k=='k'){const u=e;return B+`<g transform="translate(${-u*w*1.12} ${-u*h*.06}) rotate(${-9*u} 0 ${h})"><clipPath id="kT"><rect x="0" y="0" width="${w}" height="${h}"/></clipPath>${rc(0,0,w+26,h,N,0,`opacity="${u>0?.4:0}"`)}<g clip-path="url(#kT)">${A}</g></g>`}
 if(k=='z'){const u=e;return`<g transform="translate(${cx} ${cy}) scale(${1+u*1.1}) translate(${-cx} ${-cy})">${A}</g>`+op(`<g transform="translate(${cx} ${cy}) scale(${.72+.28*u}) translate(${-cx} ${-cy})">${B}</g>`,ss(.45,.8,q))}
 if(k=='o'||k=='h'){const R1=Math.hypot(w,h)*.62*Math.pow(e,1.5);const sh=k=='o'?`<circle cx="${cx}" cy="${cy}" r="${R1}"/>`:`<path d="M0 60C-90 0 -84 -66 -42 -66C-16 -66 -4 -46 0 -34C4 -46 16 -66 42 -66C84 -66 90 0 0 60Z" transform="translate(${cx} ${cy}) scale(${R1/26})"/>`;return A+`<clipPath id="oT">${sh}</clipPath>`+sh.replace('/>',` fill="${k=='o'?Y1:P1}" stroke="${k=='o'?Y1:P1}" stroke-width="${k=='o'?26:26/Math.max(.05,R1/26)}"/>`)+`<g clip-path="url(#oT)">${B}</g>`}
 if(k=='a'){const d=cloudEdge(w,h,e);return A+`<clipPath id="aT"><path d="${d}"/></clipPath>`+p(d,P2,'transform="translate(0 -46)"')+p(d,Y4,'transform="translate(0 -20)"')+`<g clip-path="url(#aT)">${B}</g>`}
 if(k=='b'){const u=-.15+q*1.3,X=(1-u)*w;return A+`<clipPath id="bT"><path d="M${X} -20Q${X+90} ${h*.25} ${X} ${h*.5}T${X} ${h+20}H${w+300}V-20Z"/></clipPath>`+[P1,Y1,Y4].map((f,i)=>`<path d="M${X-20-i*0} -20Q${X+70} ${h*.25} ${X-20} ${h*.5}T${X-20} ${h+20}" fill="none" stroke="${f}" stroke-width="${150-i*50}"/>`).join('')+`<g clip-path="url(#bT)">${B}</g>`+brd(X+30,h*.52+40*sin(q*7),h/190,{fl:1,gl:0})}
 if(k=='p'){let o=op(`<g>${q<.5?A:B}</g>`,1);sd=77;for(let i=0;i<90;i++){const x0=R(1.25,-.25),y0=R(1.1,-.1),z=R(7,3.4)*Math.max(w,h)/1920,u=q*2.1-1.05;o+=petal((x0+u*1.35)*w,(y0+u*.35)*h,i*41+q*240,z*Math.max(0,1.25-Math.abs(u)*.75),[P1,P2,P3,Y2,P4][i%5])}return o}
 return q<.5?A:B}
const idx=t=>{let i=SHOTS.length-2;while(i>0&&SHOTS[i][0]>t)i--;return i};
let LIM=1e9,C0=-9;
const PO=q=>g(q,`translate(${540-960*1.7778} -150) scale(1.7778)`);
function gambar(t){const w=PORT?1080:1920,h=PORT?1920:1080,i0=idx(C0+.5),i1=idx(LIM-.3);let i=cl(idx(t),i0,i1);const D=j=>{const s=shot(j,t);return PORT?PO(s):s};
 let a=i,b=-1,k,q;const din=TRD[SHOTS[i][4]],nx=SHOTS[i+1],dn=TRD[nx[4]||'c'];
 if(i>i0&&din&&t<SHOTS[i][0]+din/2){a=i-1;b=i;k=SHOTS[i][4];q=(t-SHOTS[i][0])/din+.5}else if(i<i1&&dn&&t>nx[0]-dn/2){b=i+1;k=nx[4];q=(t-nx[0])/dn+.5}
 if(b<0)return D(a);const A=D(a),B=D(b);return mixT(A,B,k,q,w,h)}
