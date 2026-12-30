// RIG SENJA: tokoh, latar, dan benda cat air yang bisa diatur, untuk puisi utuh.
// Satuan kanvas sama dengan kuas.js: 1344x756 (dikali KS = 1920x1080). Pusat x=672.
// Lapisan direkam dulu (Kv), lalu dilukis sekali dan disimpan; kunci simpanan = isi rekaman.
const T1='#43271f',T2='#6d423c',NV='#1d2036',KULIT='#fbd0a2';
const sind=a=>Math.sin(a*Math.PI/180),cosd=a=>Math.cos(a*Math.PI/180);
class Kv{
 constructor(ss=1.25){this.ss=ss;this.op=[];this.m=[1,0,0,1,0,0]}
 // gambar isi fn di (x,y), skala s, putar r derajat, balik kiri-kanan
 di(x,y,s,r,fl,fn){const o=this.m,c=cosd(r||0)*s,n=sind(r||0)*s,q=fl?-1:1,[a,b,C,d,e,f]=o,A=c*q,B=n*q,D=-n,E=c;this.m=[a*A+C*B,b*A+d*B,a*D+C*E,b*D+d*E,a*x+C*y+e,b*x+d*y+f];fn(this);this.m=o;return this}
 q(p){const[a,b,c,d,e,f]=this.m;return[+(a*p[0]+c*p[1]+e).toFixed(2),+(b*p[0]+d*p[1]+f).toFixed(2)]}
 get k(){const[a,b,c,d]=this.m;return Math.sqrt(Math.abs(a*d-b*c))}
 _o(o){const k=this.k,z={...o};for(const n of['arah','pudar'])if(z[n])z[n]=[...this.q(z[n]),...this.q(z[n].slice(2))];if(k!=1){for(const n of['buram','lebarTepi'])if(z[n])z[n]=+(z[n]*k).toFixed(2);if(z.skala)z.skala*=k;if(z.goyang)z.goyang=+(z.goyang*Math.min(1.6,k)).toFixed(2)}return z}
 cat(P,w,o={}){this.op.push(['cat',P.map(p=>this.q(p)),w,this._o(o)]);return this}
 garis(P,l,w,o={}){this.op.push(['garis',P.map(p=>this.q(p)),+(l*Math.pow(this.k,.8)).toFixed(2),w,this._o(o)]);return this}
 garisT(P,l,w,o){return this.garis([...P,P[0]],l,w,{lancip:0,...o})}
 titik(n,r,...a){this.op.push(['titik',n,r,a]);return this}
 // bentuk + garis tepi sekaligus
 isi(P,w,ke,arah,l=1.7,t=T1,o={}){this.cat(P,w,{ke,arah,goyang:.5,ragam:.35,...o});if(l)this.garisT(P,l,t,o.g);return this}
 kotakBatas(){let a=1e9,b=1e9,c=-1e9,d=-1e9;for(const o of this.op){if(o[0]=='titik'){const r=o[2];a=Math.min(a,r[0]);b=Math.min(b,r[1]);c=Math.max(c,r[2]);d=Math.max(d,r[3]);continue}const op=o.at(-1)||{};if(op.cara&&op.cara!='atas')continue;const pd=(op.buram||0)*2.6+4+(o[0]=='garis'?o[2]:0);for(const[x,y]of o[1]){a=Math.min(a,x-pd);b=Math.min(b,y-pd);c=Math.max(c,x+pd);d=Math.max(d,y+pd)}}return[Math.max(-90,Math.floor(a)),Math.max(-90,Math.floor(b)),Math.min(1434,Math.ceil(c)),Math.min(850,Math.ceil(d))]}
 lukis(){const b=this.kotakBatas(),L=new Lukis(...b,this.ss);for(const o of this.op){if(o[0]=='titik'){const f=TK[o[1]](...o[3]),[a,c,p,r]=o[2],D=L.d,k=L.k;for(let j=0,q=0;j<L.H;j++)for(let i=0;i<L.W;i++,q+=4){const x=i/k+L.x0,y=j/k+L.y0;if(x<a||x>p||y<c||y>r)continue;const v=f(x,y);D[q]=v[0];D[q+1]=v[1];D[q+2]=v[2];D[q+3]=v[3]}}else L[o[0]](...o.slice(1))}return L}
 kunci(){const s=this.ss+JSON.stringify(this.op)+this.op.filter(o=>o[0]=='titik').map(o=>'k2'+TK[o[1]]).join('');let a=0xdeadbeef,b=0x41c6ce57;for(let i=0;i<s.length;i++){const c=s.charCodeAt(i);a=Math.imul(a^c,2654435761);b=Math.imul(b^c,1597334677)}return(a>>>0).toString(36)+(b>>>0).toString(36)}
}
// tabung: garis tengah (titik kasar) + lebar di tiap titik -> bentuk halus
function jalur(P,n=10){const o=[],N=P.length;const g=i=>P[Math.max(0,Math.min(N-1,i))];for(let i=0;i<N-1;i++)for(let j=0;j<n;j++){const t=j/n,a=g(i-1),b=g(i),c=g(i+1),d=g(i+2),f=k=>.5*(2*b[k]+(c[k]-a[k])*t+(2*a[k]-5*b[k]+4*c[k]-d[k])*t*t+(3*b[k]-a[k]-3*c[k]+d[k])*t*t*t);o.push(P[0].length>2?[f(0),f(1),f(2)]:[f(0),f(1)])}o.push(P[N-1]);return o}
function tabung(P,{u0=1,u1=0}={}){const S=jalur(P,12),A=[],B=[];for(let i=0;i<S.length;i++){const a=S[Math.max(0,i-1)],b=S[Math.min(S.length-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,nx=-(b[1]-a[1])/l,ny=(b[0]-a[0])/l,w=S[i][2];A.push([S[i][0]+nx*w,S[i][1]+ny*w]);B.push([S[i][0]-nx*w,S[i][1]-ny*w])}
 const ujung=(p,q,s)=>{const cx=(p[0]+q[0])/2,cy=(p[1]+q[1])/2,r=Math.hypot(p[0]-q[0],p[1]-q[1])/2,a=Math.atan2(p[1]-cy,p[0]-cx);return[...Array(9)].map((_,i)=>[cx+r*Math.cos(a+s*(i+1)*Math.PI/10),cy+r*Math.sin(a+s*(i+1)*Math.PI/10)])};
 let o=[...A];if(u1)o=o.concat(ujung(A.at(-1),B.at(-1),-1));o=o.concat(B.slice().reverse());if(u0)o=o.concat(ujung(B[0],A[0],-1));return o}
const sisiT=(P,s,m=.72)=>{const S=jalur(P,12);return S.map((p,i)=>{const a=S[Math.max(0,i-1)],b=S[Math.min(S.length-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return[p[0]-(b[1]-a[1])/l*p[2]*m*s,p[1]+(b[0]-a[0])/l*p[2]*m*s]})};

// ================= WAJAH SAMPING (menghadap kanan; leher di 0,0) =================
// mata: buka|tutup|nangis|lebar ; alis: biasa|sedih|marah|naik ; mulut: datar|senyum|sedih|bicara|tawa
const RAUT={tenang:['buka','biasa','datar'],senyum:['buka','biasa','senyum'],bahagia:['tutup','naik','tawa'],sedih:['buka','sedih','sedih'],pejam:['tutup','sedih','datar'],nangis:['nangis','sedih','sedih'],bicara:['buka','biasa','bicara'],kaget:['lebar','naik','bicara'],marah:['buka','marah','sedih'],damai:['tutup','biasa','senyum'],isak:['nangis','sedih','bicara']};
function airS(L,P,w=2.6){L.garis(kur(P,0),w+1.4,'#6f9cc0',{op:.75,goyang:.3}).garis(kur(P,0),w,'#e6f4ff',{op:.95,goyang:.3})}
function mukaS(L,r){const[m,a,u]=RAUT[r]||RAUT.tenang;
 const AL={biasa:'25,-50.4 29,-54 34,-54.6',sedih:'23,-48 29,-53.6 35.4,-57.4',marah:'24,-56 30,-54 36,-50.6',naik:'24,-54 29.6,-58.4 35,-58.6'}[a];L.garis(kur(AL,0),1.5,T1);
 if(m=='buka'||m=='lebar'){const q=m=='lebar'?1.5:0;L.garis(kur(`23.6,${-40-q} 27,${-44.4-q} 33,${-47.6-q}`,0),1.6,T1);L.cat(kur(`28.8,${-44-q} 31.6,${-45.4-q} 32.4,-40 31.4,${-35.6+q} 29,${-37+q}`),T1,{goyang:0,tepi:0});L.cat(bulat(30.9,-42,.8,1.2),'#fff6e6',{goyang:0,tepi:0,cara:'dalam'})}
 else{L.garis(kur('23,-41 28,-37.6 33.6,-39.6',0),1.7,T1);L.garis([[25,-39.4],[23,-37]],1.1,T1);if(m=='nangis'){airS(L,'28.6,-36 27.6,-27 26,-17 24.6,-8');airS(L,'32,-37 32.6,-30',1.6)}}
 const MU={datar:'32,-18 35,-16.8 38,-18',senyum:'29.6,-20.4 33.4,-16.4 39.4,-18.8',sedih:'30.6,-15 34,-17.8 38.6,-17'}[u];if(MU)L.garis(kur(MU,0),1.6,T1);else{const P=u=='tawa'?kur('!29.6,-20.6 34,-19.4 !40,-19.8 37,-13.6 33,-13.4'):bulat(35.4,-17,3,2.8);L.cat(P,'#a3423f',{goyang:.1}).garisT(P,1.3,T1)}
 if(r=='sedih'||m=='nangis')L.cat(bulat(25,-30,9,5),'#e8795f',{cara:'dalam',op:.45,buram:2.4,tepi:0})}
function kulitS(L){L.cat(kur('2,-82 40,-76 39.4,-62 39,-50 38,-40 41,-35 45.4,-30.6 43,-25 41.6,-18 37,-11 33,-5.6 28,-3.6 17,-4.4 8,-11 0,-24'),KULIT,{ke:'#fcdcb0',arah:[10,-42,40,-12],goyang:.2,tepi:.1,ragam:.12});L.cat(kur('6,-32 12,-17 20,-8 30,-5 16,-2 4,-10'),'#e8a68a',{cara:'dalam',op:.6,buram:2.6,tepi:0});L.cat(bulat(24,-32,9,5.6),'#ee8f6e',{cara:'dalam',op:.7,buram:2.4,tepi:0});L.cat(kur('6,-62 40,-62 39,-53 25,-49 10,-40'),'#e3a183',{cara:'dalam',op:.6,buram:2,tepi:0});L.garis(kur('39.6,-58.6 39,-50 38.2,-41 41,-35 45.4,-30.6 43,-25 41.6,-18 37,-11 33,-5.6 28,-3.6 16,-4.4',0),1.7,T1)}
function telinga(L){const E=kur('-9,-36 -7,-41.6 -3,-43 1,-40.4 2.4,-35 1.6,-28 -.6,-24 -5,-26.4 -8,-31');L.cat(E,'#f0b094',{goyang:.2,tepi:.2});L.cat(kur('-5,-38 -1,-38 0,-31 -3,-31'),'#c67c6c',{cara:'dalam',op:.8,buram:1,tepi:0});L.garisT(E,1.5,T1)}
const ge=(s,x,y)=>s.replace(/(-?[\d.]+),(-?[\d.]+)/g,(_,a,b)=>`${(+a+x).toFixed(1)},${(+b+y).toFixed(1)}`);
function rambutG(L){const z=s=>kur(ge(s,-550,-362)),z0=s=>kur(ge(s,-550,-362),0);
 const R=z('502,318 505,304 511,287 519,273.5 530,265.4 545,261.4 557,262.6 !568,269 576,267.6 586,272 594,281 598.4,292 599.4,300 !597.6,305 594.6,300 !592,309 590,303 588,296 !586.4,305 583,297 580.4,289 578,299 574,308 !564,318 567.4,309 567,302 564,311 !559.6,319 558.6,330 556.6,342 557.4,350 !560.6,358 554,351.4 551.4,338 552,325 548,318.6 543,319.6 540.4,327 542,333 546,337.6 544.6,344 540,349.6 532,351 520,350 510,343.4 504,333');
 L.cat(R,'#4a2f33',{ke:'#8e5d46',arah:[-25,-47,30,-90],goyang:.4,ragam:.4,luber:.5});L.cat(z('505,330 512,310 540,318 542,345 520,348'),'#30202c',{cara:'dalam',op:.7,buram:6,tepi:0});L.cat(z('519,276 532,267 546,264 558,265 570,271 582,273 592,283 597,296 596,303 590,290 580,279 566,275 548,271 530,276'),'#dba878',{cara:'dalam',op:.95,buram:1.3,tepi:0});
 for(const[s,l,w,o]of[['528,283 548,277 562,279',1.6,'#b98468',.8],['530,292 547,287 560,287',1.8,'#b08066',.7],['531,300 548,297 560,294',1.6,'#94675a',.8],['540,284 549,282',2.4,'#e6bd98',.8],['572,277 583,285 591,297',1.7,'#d09a70',.7],['569,285 572,295 571,306',1.4,'#9a6850',.7],['511,325 522,338 540,342',1.3,'#6c4c54',.8]])L.garis(z0(s),l,w,{cara:'dalam',op:o,buram:.35});
 for(const s of['513,300 524,310 545,311 556,304','511,308 522,320 541,325','516,293 530,303 552,302','508,318 516,332 536,340','522,283 540,279 560,284 566,296','507,330 517,343 536,346','577,281 581,289','566,288 568,300 565,311','583,281 588,292 590,303','572,280 578,290 577,300','558,300 554,315 553,335 556,350'])L.garis(z0(s),1.35,'#1f1218',{op:.8,cara:'dalam'});L.garisT(R,1.9,T1);telinga(L)}
function kuncir(L){const z=s=>kur(ge(s,-505,-288)),z0=s=>kur(ge(s,-505,-288),0),P=z('505,286 497,281.4 486,282 476,289 470,300 467,312 466,325 468,340 472,352 473.6,362 472,372 466,380 !456.6,381.4 460,385.6 467,386.4 473,383 472.6,392 473.4,402 479,409 486,413 !494.6,413.6 488,408 486,400 488.6,393 !492,391.4 500,386 505,375 506,360 503,348 499,336 498,322 499,310 503,300 507,292');
 L.cat(P,'#7a5146',{ke:'#33212c',arah:[-37,42,-13,37],goyang:.4,ragam:.4,luber:.5});L.cat(z('472,300 480,290 495,285 482,296 475,315 474,335 469,330 469,312'),'#c4977a',{cara:'dalam',op:.85,buram:2,tepi:0});for(const[s,l,w,o]of[['480,300 476,320 479,345 483,365',1.8,'#a37766',.6],['502,350 503,365 500,380',2,'#a07a72',.7]])L.garis(z0(s),l,w,{cara:'dalam',op:o,buram:.5});
 for(const s of['498,286 485,292 479,308 478,330 483,350 484,370 479,395','500,290 488,302 484,325 490,348 491,372 484,398','503,294 494,310 493,330 499,350 500,372','489,285 477,296 472,315 473,335'])L.garis(z0(s),1.3,'#1f1218',{op:.75,cara:'dalam'});L.garisT(P,1.85,T1)}
function pita(L,w1='#ea9c86',w2='#d9667a'){const z=s=>kur(ge(s,-508,-288)),a=z('!506,286 500,281.4 493,280 489,276 492,272 496,270 499,266.4 502.4,265.6 506,270 507.4,278'),b=z('!509,287 511,275 514,269 518,268 523,272 527,279 528,283.4 524,287.4 516,289.6'),c=z('!508,291 500,290.6 494,292 490,297 494,302 498,306 501,310 504.4,309 507,303 509,296');for(const[P,w,k]of[[a,w1,'#e07f7a'],[b,w2,'#f0a49c'],[c,w2,'#ec98a0']]){L.cat(P,w,{ke:k,arah:[0,2,P[24][0],P[24][1]],goyang:.3});L.garisT(P,1.43,T1)}const d=bulat(.4,.8,4);L.cat(d,'#e88793',{goyang:.3}).garisT(d,1.34,T1)}
// rambut ikal laki-laki (dibalik dari contoh: aslinya menghadap kiri, leher 798,335)
function kepalaB(L,r){const z=s=>kur(ge(s,-798,-335)),z0=s=>kur(ge(s,-798,-335),0),[m,a,u]=RAUT[r]||RAUT.tenang;L.di(0,0,1,0,1,L=>{
 L.cat(z('757,262 758.6,277 759,286 757.6,293 751.4,300.4 754,308 757,316 761.6,325.6 766,329.6 775,330 !781,328.6 791,321 799,309 802,290 790,265'),KULIT,{ke:'#fbd6aa',arah:[-13,-45,-38,-10],goyang:.2,tepi:.1,ragam:.12});L.cat(z('800,303 794,318 782,328 777,330 786,322 791,310'),'#dc967f',{cara:'dalam',op:.6,buram:2,tepi:0});L.cat(bulat(-24,-36,8,5),'#ee8f6e',{cara:'dalam',op:.65,buram:2.4,tepi:0});L.cat(z('757,270 790,272 790,290 780,286 770,281 758,283'),'#e2a084',{cara:'dalam',op:.6,buram:2,tepi:0});
 L.garis(z0('758,275 759,285 757.6,292.6 751.4,300.4 754,308 757,316 761.6,325.6 766,329.6 775,330 781.6,328.8'),1.7,T1);
 if(m=='buka'||m=='lebar'){L.garis(z0('762.6,283.2 767.6,283.6 772.6,289'),1.85,T1);L.cat(z('764.4,286 766.6,285.6 767.8,291 767,294.6 765.2,293.6'),T1,{goyang:0,tepi:0})}else{L.garis(z0('762,289 767,292 773,288.6'),1.8,T1);if(m=='nangis')airS(L,'-31,-43 -30,-32 -28,-22')}
 L.garis(z0({biasa:'765,276 770,277.4 774,281',sedih:'762,275 768,278 774,284',marah:'763,281 768,279 775,278',naik:'764,273 769,273.4 774,277'}[a]),1.5,T1);
 if(u=='bicara'||u=='tawa'){const P=u=='tawa'?z('!758.4,313 764,315 !770,312.6 768,319 763,320'):bulat(-34.6,-19,2.8,2.8);L.cat(P,'#a3423f',{goyang:.1}).garisT(P,1.2,T1)}else L.garis(z0({datar:'760,316.4 765,316',senyum:'758.6,314.6 763,318 769,314.6',sedih:'760,318 764,315.6 769,317.6'}[u]),1.5,T1);
 const E=z('793,298 796,291 801,287 805.6,288.6 807.6,295 805.4,302 801,306.6 795,307.6'),R=z('!750,243 751,236 756,230 763,228 !769.6,229 765.4,222 766,217.6 !768.6,215 770.4,220 775,224 781.6,223.6 790,218 800,216 808,219 !813,223 820,224 826,228 !829.4,231 827,222 !821.4,217.2 829,219 835,226 837,232 !836,238 842,234.4 849,235.4 !853,239.6 846,239.4 !840,242 848,246 855,254 857,263 854.6,271 854,277 857,282 !863,283.6 858,287 !851.4,284 852,294 848,302 840,307 835.4,312 !835,319.4 831,315 827,316 822.4,320.6 !822,328.4 817,325 !812.4,322 810,327.4 806,321 !805,315 801,320 803,312 !800,306 805,303 807.4,296 805.6,288.6 801,287 797,289.6 !792,297 791,293 !789,298.4 789,288 787,282 782,283.4 776,278 773.6,268 !774,262 770,271 !766,277 766.6,269 765,275 !768.4,279.6 762,277.4 757,275 754,280 !749.4,282 751.6,276 750,271 !748.4,275.4 744,270 743,262 746,256 !750,253.6 743,254.6 !738,248.6 745,251 749,248');
 L.cat(R,'#6b4a42',{ke:'#343350',arah:[-43,-95,17,-60],goyang:.4,ragam:.42,luber:.6});L.cat(z('750,243 756,232 770,230 785,224 800,219 812,226 826,231 838,240 850,250 856,264 852,270 846,256 832,243 815,233 796,229 776,236 760,246 748,262 744,262'),'#cf9f78',{cara:'dalam',op:.82,buram:2,tepi:0});L.cat(z('800,290 820,270 845,280 845,300 820,320 806,315'),'#232546',{cara:'dalam',op:.7,buram:6,tepi:0});L.cat(z('806,250 830,246 840,262 826,276 808,268'),'#565a86',{cara:'dalam',op:.65,buram:5,tepi:0});
 for(const[s,l,w,o]of[['792,234 784,242 782,256',1.8,'#a58c92',.75],['799,238 793,248 797,259',1.8,'#a89098',.8],['806,238 801,247 804,256',1.6,'#a89098',.75],['770,236 762,246 758,258',1.6,'#b98a70',.6],['812,246 822,248 830,256',1.8,'#7478a4',.7]])L.garis(z0(s),l,w,{cara:'dalam',op:o,buram:.5});
 for(const s of['800,242 796,252 800,260 806,263','812,258 812,272 821,281','802,266 804,276 812,283','785,266 787,278 790,290','775,258 773,268 777,276','758,256 756,266 758,275','835,256 838,264 838,271','830,232 836,240 846,248','788,232 780,240 778,254','845,262 848,274 846,288','828,300 822,310 822,320','812,300 811,312 813,322'])L.garis(z0(s),1.45,'#14131f',{op:.8,cara:'dalam'});
 L.garisT(R,1.85,T1);L.cat(E,'#f6bd98',{goyang:.2,tepi:.2});L.cat(z('799,292 804,293 804,300 799,302'),'#cf8672',{cara:'dalam',op:.75,buram:1.2,tepi:0});L.garisT(E,1.5,T1)})}
// perempuan lain: rambut panjang bergelombang cokelat kemerahan, samping
function rambutD(L,belakang){const B=kur('-46,-60 -50,-40 -48,-20 -54,0 -50,20 -56,40 -50,58 !-40,66 -34,58 -24,66 -12,58 !-6,48 -10,34 -4,18 -8,0 -2,-20 6,-60 -20,-90');if(belakang){L.isi(B,'#b5663f','#7a3b34',[-40,-40,-20,60],1.8);for(const s of['-40,-40 -38,-10 -44,20 -40,54','-28,-40 -26,-5 -32,25 -26,58','-16,-30 -14,0 -20,28 -14,54'])L.garis(kur(s,0),1.4,'#5b2a28',{op:.7,cara:'dalam'});L.garis(kur('-44,-30 -43,0 -49,30',0),3,'#e6a06c',{op:.6,cara:'dalam',buram:1});return}
 const R=kur('-48,-44 -47,-64 -38,-84 -22,-97 -4,-102 14,-100 30,-93 42,-80 !47,-66 40,-70 34,-78 !30,-60 20,-54 !10,-46 8,-34 6,-20 10,-4 !4,6 -4,-6 -8,-20 -20,-8 -34,-6 -46,-20');L.isi(R,'#8e4738','#c97a4c',[-30,-30,30,-95],1.9);L.cat(kur('-34,-84 -14,-97 10,-97 34,-86 42,-74 30,-82 8,-90 -14,-88 -30,-76'),'#f0b987',{cara:'dalam',op:.9,buram:1.3,tepi:0});for(const s of['-40,-60 -20,-70 6,-68 22,-76','-42,-44 -22,-52 2,-50','-36,-28 -22,-36 0,-34','-30,-80 -8,-84 20,-88'])L.garis(kur(s,0),1.35,'#5b2a28',{op:.75,cara:'dalam'});
 // jepit bunga kecil
 for(let i=0;i<5;i++)L.isi(bulat(-14+7*cosd(i*72),-72+7*sind(i*72),4.6),'#fdeed2','#f3c49a',[-20,-80,-8,-64],1);L.isi(bulat(-14,-72,3),'#f2b548',null,null,1)}

// ================= WAJAH DEPAN (leher di 0,0; dagu di -6) =================
function mukaD(L,r,cowok){const[m,a,u]=RAUT[r]||RAUT.tenang,Y=-54;
 const F=kur('-41,-68 -41,-48 -37,-30 -24,-14 0,-6 24,-14 37,-30 41,-48 41,-68 30,-98 0,-106 -30,-98');for(const s of[-1,1]){const E=bulat(s*42,-50,6.5,10);L.isi(E,'#f3b896','#e79c80',[s*36,-50,s*48,-44],1.5)}L.isi(F,KULIT,'#fcdcb0',[-20,-80,20,-20],1.8,T1,{ragam:.12,tepi:.1});L.cat(kur('-40,-90 40,-90 40,-70 20,-64 -20,-64 -40,-70'),'#e3a183',{cara:'dalam',op:.55,buram:3,tepi:0});
 for(const s of[-1,1]){L.cat(bulat(s*25,-37,9,5.6),'#ee8f6e',{cara:'dalam',op:r=='sedih'||m=='nangis'?.85:.6,buram:2.4,tepi:0});const x=s*17;
  const al={biasa:[[-7,-1],[0,-3.4],[7,-1]],sedih:[[-7,-4.4],[0,-2.4],[8,2]],marah:[[-8,2.4],[0,-1],[7,-3]],naik:[[-7,-3],[0,-6],[7,-3]]}[a];L.garis(kur(al.map(q=>`${x+s*q[0]},${Y-14+q[1]}`).join(' '),0),cowok?2.1:1.6,T1);
  if(m=='buka'||m=='lebar'){const q=m=='lebar'?1.4:0;L.cat(bulat(x,Y+3,4.1,6.4+q),'#3a2220',{ke:'#6f4030',arah:[x,Y-2,x,Y+9],goyang:.1,tepi:0});L.cat(bulat(x-1.4,Y,1.5,2),'#fffaf0',{cara:'dalam',goyang:0,tepi:0});L.cat(bulat(x+1.4,Y+6,.9,1.1),'#fbe3cf',{cara:'dalam',goyang:0,tepi:0});L.garis(kur(`${x-6.4},${Y-1} ${x},${Y-5.4-q} ${x+6.4},${Y-1}`,0),1.9,T1);if(!cowok)L.garis([[x+s*6,Y-1.4],[x+s*9,Y-4]],1.2,T1)}
  else{const q=u=='tawa'||u=='senyum'?-1:1;L.garis(kur(`${x-6.6},${Y+2} ${x},${Y+2+4*q} ${x+6.6},${Y+2}`,0),1.9,T1);if(q>0&&!cowok)for(const e of[-4,0,4])L.garis([[x+e,Y+5.4],[x+e*1.4,Y+8]],.9,T1);if(m=='nangis'){airS(L,`${x-1},${Y+7} ${x+s*2},${Y+18} ${x+s*3},${Y+30} ${x+s*.5},${Y+41}`,3);}}}
 L.garis(kur('-1.6,-37 1.4,-35 3,-37.4',0),1.2,T1,{op:.8});const MU={datar:'-5,-24 0,-23 5,-24',senyum:'-7,-26 0,-21 7,-26',sedih:'-6,-21 0,-24.6 6,-21'}[u];if(MU)L.garis(kur(MU,0),1.7,T1);else{const P=u=='tawa'?kur('!-8,-27 0,-25.6 !8,-27 5,-18.6 0,-16.8 -5,-18.6'):bulat(0,-22,4,3.6);L.cat(P,'#a3423f',{goyang:.1}).garisT(P,1.4,T1)}}
function kepalaGD(L,r,o={}){ // perempuan, depan
 const B=kur('-49,-44 -53,-70 -46,-98 -26,-116 2,-121 28,-114 47,-96 53,-68 49,-42 40,-28 -40,-28');L.isi(B,'#3a2530','#5b3a38',[0,-30,0,-110],1.9);mukaD(L,r);
 const R=kur('!-44,-40 -52,-66 -46,-98 -26,-116 2,-121 28,-114 47,-96 52,-66 !44,-40 43,-58 38,-74 !33,-60 28,-76 !21,-64 11,-80 !2,-66 -7,-80 !-16,-64 -24,-78 !-32,-62 -37,-74 -42,-58');L.isi(R,'#4a2f33','#8e5d46',[-30,-60,20,-120],1.9);L.cat(kur('-42,-92 -24,-110 2,-116 28,-109 43,-92 28,-101 2,-107 -22,-101'),'#dba878',{cara:'dalam',op:.9,buram:1.6,tepi:0});for(const s of['0,-119 -4,-100 -7,-82','10,-118 12,-100 11,-82','-22,-112 -26,-96 -24,-80','28,-112 31,-94 28,-78','-38,-100 -42,-80 -40,-62','42,-98 44,-80 42,-62'])L.garis(kur(s,0),1.4,'#1f1218',{op:.75,cara:'dalam'})}
function kepalaBD(L,r){L.di(0,0,1,0,0,L=>{mukaD(L,r,1);const R=kur('!-42,-42 -51,-50 -53,-62 !-50,-68 -57,-76 -55,-90 !-49,-95 -50,-108 -36,-114 !-28,-113 -20,-125 -4,-126 !4,-121 16,-130 32,-122 !36,-113 48,-110 52,-94 !50,-87 58,-78 53,-64 !50,-60 51,-50 !42,-42 42,-58 37,-70 !27,-57 26,-68 20,-76 !8,-59 6,-72 0,-79 !-14,-60 -14,-70 -20,-77 !-33,-55 -34,-68 -39,-70');L.isi(R,'#5a4048','#343350',[-40,-110,30,-60],1.9);L.cat(kur('-44,-96 -26,-111 0,-119 26,-113 44,-98 26,-104 0,-109 -24,-102'),'#b98c74',{cara:'dalam',op:.8,buram:2,tepi:0});for(const s of['-4,-120 -12,-104 -8,-84','14,-120 18,-100 10,-84','-26,-110 -32,-94 -26,-80','32,-110 34,-94 27,-80','-44,-90 -40,-76 -43,-62','46,-88 42,-76 45,-62'])L.garis(kur(s,0),1.45,'#14131f',{op:.8,cara:'dalam'})})}
// kepala dari belakang
function kepalaGB(L){for(const s of[-1,1])L.isi(bulat(s*43,-48,6,9),'#f3b896','#e79c80',[s*36,-50,s*48,-44],1.5);const B=kur('-47,-50 -51,-72 -44,-98 -26,-115 0,-120 26,-115 44,-98 51,-72 47,-50 38,-26 20,-14 0,-10 -20,-14 -38,-26');L.isi(B,'#4a2f33','#7d5142',[0,-20,0,-120],1.9);L.cat(kur('-40,-94 -22,-109 0,-114 22,-109 40,-94 22,-100 0,-103 -22,-100'),'#dba878',{cara:'dalam',op:.9,buram:1.8,tepi:0});for(const s of['-40,-40 -30,-60 -8,-76','-30,-24 -20,-50 -4,-72','40,-40 30,-60 8,-76','30,-24 20,-50 4,-72','0,-14 0,-44 0,-70','-44,-80 -26,-86 -8,-82','44,-80 26,-86 8,-82','0,-116 0,-100 0,-88'])L.garis(kur(s,0),1.35,'#1f1218',{op:.75,cara:'dalam'})}
function kuncirB(L){const P=kur('-8,-4 -16,14 -18,40 -13,66 -16,86 !-8,104 -2,94 4,106 !12,92 16,72 18,42 14,14 8,-4');L.isi(P,'#5d3c3b','#33212c',[-14,20,14,60],1.85);L.cat(kur('-10,6 -13,30 -9,60 -6,30 -5,8'),'#c4977a',{cara:'dalam',op:.7,buram:1.6,tepi:0});for(const s of['-4,4 -8,34 -4,66 -8,92','4,4 6,36 4,68 6,96','10,8 13,40 10,74'])L.garis(kur(s,0),1.3,'#1f1218',{op:.75,cara:'dalam'})}
// rambut memutih (hari tua), dilapis di atas kepala belakang
const uban=(L,w,y=-72,h=56)=>L.cat(bulat(0,y,w+8,h),'#f1eaec',{ke:'#cfc6d4',arah:[0,y-h,0,y+h],cara:'dalam',op:.74,buram:1.5,tepi:0,ragam:.35});
function kepalaBB(L){for(const s of[-1,1])L.isi(bulat(s*42,-48,6.5,10),'#f3b896','#e79c80',[s*36,-50,s*48,-44],1.5);const R=kur('!-46,-38 -53,-50 -53,-62 !-50,-68 -57,-76 -55,-90 !-49,-95 -50,-108 -36,-114 !-28,-113 -20,-125 -4,-126 !4,-121 16,-130 32,-122 !36,-113 48,-110 52,-94 !50,-87 58,-78 54,-60 !50,-54 52,-42 42,-30 !36,-28 32,-17 20,-16 !13,-18 6,-8 -6,-10 !-12,-17 -20,-12 -32,-20 !-36,-29 -42,-30');L.isi(R,'#5a4048','#2f2f4c',[-30,-120,20,-40],1.9);L.cat(kur('-44,-96 -26,-111 0,-119 26,-113 44,-98 26,-104 0,-109 -24,-102'),'#b98c74',{cara:'dalam',op:.8,buram:2,tepi:0});for(const s of['-10,-96 -20,-80 -10,-66 -2,-74','14,-100 26,-86 20,-70','-34,-86 -40,-66 -30,-50','36,-80 42,-62 32,-48','0,-60 8,-44 2,-30','-20,-52 -14,-36 -22,-24','20,-50 24,-38 18,-26'])L.garis(kur(s,0),1.45,'#14131f',{op:.8,cara:'dalam'})}

// ================= RAMBUT PUISI 09 =================
// W.rb: panjang (lurus, bisa berbando) | bob | pendek (laki-laki). bl=1: bagian di belakang badan/kepala
function rambut9(L,W,kp,bl){const[c0,c1,c2]=W.wr,jj=W.rb=='panjang',G='#1f1218',ser=(A,l=1.3,o=.72)=>{for(const q of A)L.garis(kur(q,0),l,G,{op:o,cara:'dalam'})},kil=(q,b=1.5)=>L.cat(kur(q),c2,{cara:'dalam',op:.85,buram:b,tepi:0}),bando=(q,w=8.5)=>{if(!W.bando)return;const P=kur(q,0);L.garis(P,w+3.6,T1,{lancip:0});L.garis(P,w,W.bando,{lancip:0});L.garis(P.map(p=>[p[0]+1,p[1]-1.6]),2,'#fff3cc',{op:.7,cara:'dalam'})};
 if(W.rb=='pendek'){if(kp=='sisi'){const R=kur('!8,-40 !4,-58 10,-68 !15,-59 24,-68 !31,-60 38,-70 !47,-74 42,-92 26,-106 0,-109 -26,-102 -44,-84 -48,-60 -42,-38 -32,-20 !-18,-11 -13,-24 -11,-40 !-2,-45');L.isi(R,c0,c1,[-34,-30,20,-108],1.9);kil('-34,-86 -10,-100 14,-102 36,-90 40,-80 22,-92 -4,-94 -26,-84');ser(['-40,-70 -24,-84 0,-90 26,-86','-40,-50 -28,-66 -8,-76 10,-78','-32,-30 -26,-44 -14,-56','10,-104 24,-96 36,-82','-8,-107 6,-98 16,-86']);telinga(L)}
  else if(kp=='depan')L.isi(kur('!-41,-46 -51,-62 -50,-90 -38,-110 -14,-122 14,-124 36,-114 49,-94 51,-64 !42,-46 41,-64 36,-80 !24,-92 8,-84 -10,-76 !-30,-70 -38,-66'),c0,c1,[-30,-60,20,-120],1.9),kil('-40,-96 -20,-112 6,-116 30,-108 42,-94 24,-102 0,-106 -22,-100',2),ser(['24,-92 4,-104 -14,-106','14,-88 -8,-96 -28,-92','-4,-79 -22,-84 -38,-80','26,-94 38,-88 44,-72','16,-122 26,-108 26,-94']);
  else{for(const s of[-1,1])L.isi(bulat(s*43,-48,6.5,10),'#f3b896','#e79c80',[s*36,-50,s*48,-44],1.5);L.isi(kur('-47,-52 -52,-74 -45,-100 -26,-118 0,-123 26,-118 45,-100 52,-74 47,-52 38,-30 !26,-15 12,-19 0,-17 -12,-19 !-26,-15 -38,-30'),c0,c1,[0,-20,0,-120],1.9);kil('-40,-96 -22,-111 0,-116 22,-111 40,-96 22,-102 0,-105 -22,-102',2);ser(['0,-118 -12,-98 -16,-74','0,-118 14,-98 18,-74','-34,-92 -36,-66 -26,-42','34,-92 36,-66 26,-42','-10,-62 -8,-42 -12,-22','10,-62 8,-42 12,-22'])}return}
 if(bl){const B=kur(kp=='sisi'?jj?'-42,-76 -53,-46 -53,-6 -57,36 !-54,82 -44,74 -34,84 -22,74 !-8,80 -6,40 -8,4 4,-26 4,-80 -20,-96':'-42,-76 -54,-50 -55,-24 !-46,-2 -30,2 -14,0 !0,-6 2,-30 0,-80 -20,-94':jj?'-49,-70 -55,-34 -57,10 -56,50 !-52,72 -38,64 -20,70 0,64 20,70 38,64 !52,72 56,50 57,10 55,-34 49,-70 28,-98 -28,-98':'-50,-70 -58,-44 -57,-20 !-46,-2 -24,-6 0,-4 24,-6 !46,-2 57,-20 58,-44 50,-70 28,-98 -28,-98');L.isi(B,c0,c1,kp=='sisi'?[-30,-40,-50,80]:[0,-60,0,90],1.9);
  if(kp=='sisi')ser(jj?['-44,-50 -44,0 -48,70','-34,-40 -34,10 -36,72','-22,-30 -23,20 -24,68','-12,-20 -14,24 -14,70']:['-46,-50 -46,-24 -38,-4','-30,-40 -30,-18 -24,-2']);else ser(jj?['-48,-20 -50,20 -46,60','48,-20 50,20 46,60','-38,0 -40,30 -36,60','38,0 40,30 36,60']:['-50,-40 -50,-20 -42,-8','50,-40 50,-20 42,-8']);if(jj)kil(kp=='sisi'?'-50,-20 -47,-20 -49,20 -51,50 -54,40 -53,10':'-54,-10 -50,-10 -51,30 -53,44 -56,30',1.2);return}
 if(kp=='sisi'){const R=kur(jj?'-49,-40 -50,-64 -42,-86 -24,-100 -2,-105 20,-101 37,-88 !46,-66 39,-68 32,-78 !27,-60 17,-66 !11,-52 8,-34 7,-14 5,8 !1,26 -6,6 -9,-16 -22,-12 -38,-14':'-50,-40 -51,-64 -42,-86 -24,-100 -2,-105 20,-101 37,-88 !46,-64 38,-68 !30,-56 24,-64 !14,-52 11,-34 13,-18 !8,-4 -4,-2 -14,-8 -30,-6 -44,-16');L.isi(R,c0,c1,[-30,-30,24,-104],1.9);kil('-36,-84 -16,-97 8,-98 30,-87 38,-76 24,-84 4,-90 -16,-88');ser(['-42,-60 -24,-76 2,-80 22,-78','-42,-40 -26,-56 -4,-62','-34,-22 -22,-38 -4,-44','2,-60 -1,-34 0,-6','8,-100 24,-90 34,-78']);bando('-3,-105 -12,-86 -15,-62 -13,-40')}
 else if(kp=='depan'){const R=kur(jj?'!-45,8 -53,-26 -54,-64 -45,-98 -25,-117 0,-122 25,-117 45,-98 54,-64 53,-26 !45,8 41,-24 41,-52 34,-74 !15,-93 4,-76 -14,-66 !-34,-62 -40,-44 -41,-20':'!-42,-14 -56,-30 -55,-66 -45,-98 -25,-117 0,-122 25,-117 45,-98 55,-66 56,-30 !42,-14 42,-40 40,-60 !30,-66 16,-62 !4,-70 -8,-62 !-22,-68 -32,-60 !-40,-60 -42,-40');L.isi(R,c0,c1,[-30,-50,20,-122],1.9);kil('-41,-92 -23,-109 2,-114 27,-108 42,-92 26,-100 0,-104 -22,-100',1.8);ser(jj?['15,-94 0,-104 -20,-104','8,-84 -12,-88 -34,-80','18,-94 34,-90 44,-68','-47,-60 -47,-30 -46,-4','47,-60 47,-30 46,-4']:['0,-120 -4,-98 -6,-76','-20,-114 -26,-94 -24,-76','20,-114 26,-94 24,-76','-46,-70 -50,-46 -46,-26','46,-70 50,-46 46,-26']);bando('-45,-90 -28,-106 0,-112 28,-106 45,-90',9)}
 else{const R=kur(jj?'-49,-54 -53,-76 -45,-100 -26,-117 0,-122 26,-117 45,-100 53,-76 50,-54 54,-20 57,24 !54,74 38,64 20,72 0,64 -20,72 -38,64 !-54,74 -57,24 -54,-20':'-50,-54 -53,-76 -45,-100 -26,-117 0,-122 26,-117 45,-100 53,-76 56,-44 !48,-6 24,-10 0,-6 -24,-10 !-48,-6 -56,-44');L.isi(R,c0,c1,[0,80,0,-122],1.9);kil('-40,-92 -22,-107 0,-112 22,-107 40,-92 22,-98 0,-101 -22,-98',1.8);ser(jj?['0,-118 -2,-60 0,56','-12,-116 -24,-60 -22,60','12,-116 24,-60 22,60','-26,-108 -42,-50 -42,58','26,-108 42,-50 42,58']:['0,-118 -2,-60 0,-10','-14,-114 -28,-60 -26,-14','14,-114 28,-60 26,-14']);bando('-49,-80 -30,-93 0,-98 30,-93 49,-80',9)}}

// ================= TUBUH =================
// Tubuh menghadap kanan, tanah di y=0. Sudut derajat: 0 = lurus ke bawah, positif = ke depan (kanan).
const TOKOH={
 dia:{lk:[92,96],hip:-198,bh:110,la:[58,52],lw:[13.5,12.5,10.5],baju:['#dc983a','#f2b548','#b06a2a'],garis:T1,kk:'#e2a287',sz:.9},              // perempuan (tokoh utama)
 ia:{lk:[96,100],hip:-206,bh:116,la:[62,56],lw:[14.5,14,11.5],baju:['#6d8fae','#8fabc8','#46648f'],garis:NV,kk:'#35426b',sz:.92,cw:1},             // laki-laki
 lain:{lk:[92,96],hip:-198,bh:108,la:[58,52],lw:[12.5,11.5,9.5],baju:['#c9a3c4','#e8c6d2','#94709c'],garis:T1,kk:'#e2a287',sz:.9},         // perempuan lain
 // puisi 09: na = perempuan rambut panjang lurus berbando kuning, nb = ia yang memudar (tanpa bando), nl = dirinya yang dahulu, ra = laki-laki sweter marun, si = perempuan lain, te = sahabat
 na:{lk:[92,96],hip:-198,bh:110,la:[58,52],lw:[13.5,12.5,10.5],baju:['#5f8fb0','#93b8cc','#3f668c'],garis:NV,kk:'#e2a287',sz:.9,rb:'panjang',wr:['#33222c','#7a4c3e','#cf9b74'],bando:'#f2b548',rok:['#e9b765','#fbe0a6','#96602f'],kardigan:1},
 nb:{lk:[92,96],hip:-198,bh:110,la:[58,52],lw:[13.5,12.5,10.5],baju:['#8f87a6','#b7aec2','#615b80'],garis:NV,kk:'#e2a287',sz:.9,rb:'panjang',wr:['#33222c','#6a4a48','#a98a84'],rok:['#6d678c','#9c93b0','#38335a'],kardigan:1},
 nl:{lk:[92,96],hip:-198,bh:110,la:[58,52],lw:[13.5,12.5,10.5],baju:['#e08f86','#f6bfa4','#a85a62'],garis:T1,kk:'#e2a287',sz:.9,rb:'panjang',wr:['#4a2f33','#8e5d46','#dba878'],bando:'#fdf0dc',rok:['#f0dcc0','#fdf3e0','#a07a6a'],kardigan:1},
 ra:{lk:[96,100],hip:-206,bh:116,la:[62,56],lw:[14.5,14,11.5],baju:['#9c4450','#c9706a','#6a2a40'],garis:T1,kk:'#4d4458',sz:.92,cw:1,rb:'pendek',wr:['#2f2630','#6b4a3c','#b98c6c'],celana:['#5d5468','#3d3650','#2a2438'],kerah:1},
 si:{lk:[92,96],hip:-198,bh:108,la:[58,52],lw:[12.5,11.5,9.5],baju:['#d9a03c','#f6cd74','#a06a28'],garis:T1,kk:'#e2a287',sz:.9,rb:'bob',wr:['#8e4030','#cf7d4a','#f0b987'],rok:['#7f9a94','#b5c8b4','#48645f']},
 te:{lk:[92,96],hip:-198,bh:108,la:[58,52],lw:[12.5,11.5,9.5],baju:['#8fa884','#bccda0','#5d7860'],garis:T1,kk:'#e2a287',sz:.9,rb:'bob',wr:['#3a2a30','#7a5040','#c99c78'],rok:['#b5698a','#e0a0a8','#6f3558']}};
const ku=(x,y,a,l)=>[x+l*sind(a),y+l*cosd(a)];
function tangan(L,x,y,a,j='lepas',o={}){L.di(x,y,o.s||1,-a,0,L=>{const H={lepas:'-6,-4 -7,6 -8,12 -5,20 0,23 5,20 !8,14 11,6 !10,2 7,2 6,-4',genggam:'-7,-4 -9,6 -8,15 0,18 8,15 10,7 7,-4',buka:'-6,-4 -8,8 !-9,18 -5,14 !-4,24 -1,16 !2,25 4,16 !8,22 8,12 !14,10 12,5 8,3 6,-4',tunjuk:'-6,-4 -8,8 -6,15 0,17 !3,30 6,29 !7,16 11,8 7,2 6,-4'}[j],P=kur(H);L.cat(P,KULIT,{ke:'#eeb48e',arah:[-4,0,2,24],goyang:.3,tepi:.2,ragam:.15});L.garisT(P,1.45,T1);if(j=='lepas'){L.garis([[-2,14],[-1,20]],1,T1);L.garis([[2,14],[2.6,19]],1,T1)}if(j=='genggam')for(const i of[-4,0,4])L.garis([[i,9],[i+.6,15]],1,T1)})}
function lengan(L,W,x,y,A,tj,o={}){const[a1,a2]=A,[k,g,s]=W.baju,e=ku(x,y,a1,W.la[0]),w=ku(...e,a2,W.la[1]),[w0,w1,w2]=W.lw;
 const C=[[x,y,w0],[(x*.45+e[0]*.55),(y*.45+e[1]*.55),w0*.98],[e[0],e[1],w1+1],[(e[0]+w[0])/2,(e[1]+w[1])/2,w1*1.04],[w[0],w[1],w2]];const h=ku(...w,a2,4);tangan(L,...h,a2,tj,o);
 const P=tabung(C,{u0:1,u1:1});L.garisT(P,3.7,W.garis);L.cat(P,k,{ke:g,arah:[x-10,y,w[0]+8,w[1]],goyang:.5,ragam:.35});L.cat(tabung(C.map((q,i)=>[...sisiT(C,1,.55)[Math.min(i*12,48)],q[2]*.42])),s,{cara:'dalam',op:.6,buram:2.2,tepi:.1});L.garis(sisiT(C,-1,.62),3.4,'#ffeaa8',{cara:'dalam',op:o.redup?.15:.55,buram:1.2});
 const m=ku(...e,a2,W.la[1]-5),n=[cosd(a2),-sind(a2)];L.garis([[m[0]-n[0]*w2,m[1]-n[1]*w2],[m[0]+n[0]*w2,m[1]+n[1]*w2]],1.3,W.garis,{op:.8});L.garis(kur(`${e[0]-6},${e[1]-6} ${e[0]},${e[1]-1} ${e[0]+6},${e[1]-5}`,0),1.2,W.garis,{op:.6});return w}
function sepatu(L,x,y,a,cw){L.di(x,y,1,-(a||0),0,L=>{const P=kur('!-9,-12 0,-9 9,-10 !14,-13 20,-7 28,-4 33,1 !33,6 22,8.6 6,9.4 -8,9 !-12,5 -11.4,-4'),k=cw?['#8b7468','#6f6270']:['#c95a4c','#ee8f74'];L.isi(P,k[0],k[1],[-8,0,30,-2],1.7,cw?NV:T1);L.cat(kur('-12,4.6 10,5.6 33,3 33,8 2,10 -12,9'),'#fbe3cf',{cara:'dalam',tepi:.1});L.garis(kur('-11.6,4.4 10,5.4 33,2.6',0),1.2,cw?NV:T1)})}
function kaki(L,W,x,y,A,cw){const[a1,a2]=A,kn=ku(x,y,a1,W.lk[0]),an=ku(...kn,a2,W.lk[1]-10),as=A[2]??0;
 if(cw){sepatu(L,an[0],an[1]+1,as,1);const C=[[x,y,23],[(x+kn[0])/2,(y+kn[1])/2,21],[kn[0],kn[1],18.5],[(an[0]+kn[0])/2,(an[1]+kn[1])/2,17.5],[an[0],an[1]-3,17]],P=tabung(C,{u0:1});L.garisT(P,3.8,NV);const cl=W.celana||['#35426b','#252d52','#161a38'];L.cat(P,cl[0],{ke:cl[1],arah:[x-15,y,kn[0]+15,an[1]],goyang:.5,ragam:.45,skala:22,luber:.8});L.garis(sisiT(C,-1,.7),3,'#a59388',{cara:'dalam',op:.6,buram:1});L.garis(sisiT(C,1,.6),7,cl[2],{cara:'dalam',op:.45,buram:3});L.garis(kur(`${kn[0]-8},${kn[1]-3} ${kn[0]},${kn[1]+2} ${kn[0]+9},${kn[1]-2}`,0),1.2,'#0e1126',{op:.7})}
 else{const C=[[x,y,13],[(x+kn[0])/2,(y+kn[1])/2,12.5],[kn[0],kn[1],10.5],[(an[0]*.4+kn[0]*.6),(an[1]*.4+kn[1]*.6),10.5],[an[0],an[1],7.5]],P=tabung(C);L.garisT(P,3.3,T1);L.cat(P,W.kk,{goyang:.4});const s=.74,m=[kn[0]+(an[0]-kn[0])*s,kn[1]+(an[1]-kn[1])*s],S=tabung([[...m,9.4],[(m[0]+an[0])/2,(m[1]+an[1])/2,8.6],[an[0],an[1]+2,8.4]],{u0:0});if(W!=TOKOH.lain)L.isi(S,'#fbf1e4','#c4c8e0',[m[0]+6,m[1],m[0]-8,an[1]],1.4,T1,{ragam:.1});sepatu(L,an[0],an[1]+1,as,0)}return kn}
function rok(L,hx,hy,K,W,w=['#ac3f3f','#f08862','#5b1f22'],o={}){ // K: dua arah kaki; rok mengikuti rata-ratanya
 const[a,b]=K,r=(a[0]+b[0])/2,r2=(a[1]+b[1])/2,sp=Math.min(17,Math.abs(a[0]-b[0])*.36+Math.abs(a[1]-b[1])*.1),kn=ku(hx,hy,r,W.lk[0]),pj=o.pj??.42,he=ku(...kn,r2,W.lk[1]*pj),dd=Math.abs(r)>45;
 const C=[[hx-2,hy-16,29],[hx+(dd?4:0),hy+(dd?2:6),dd?34:36],[(hx+kn[0])/2,(hy+kn[1])/2+(dd?2:0),(dd?34:42)+sp*.5],[kn[0]+(dd?-2:0),kn[1]+(dd?6:0),(dd?33:48)+sp],[he[0],he[1],(dd?38:56)+sp]],P=tabung(C,{u0:0});
 // tepi bawah bergelombang
 const S=jalur(C,12),n=S.length-1,Q=P.slice(0,n+1),B=P.slice(n+1),e0=Q.at(-1),e1=B[0],hm=[];for(let i=1;i<14;i++){const t=i/14,dx=he[0]-kn[0],dy=he[1]-kn[1],l=Math.hypot(dx,dy)||1,q=(4+3*Math.sin(t*22))*Math.sin(t*Math.PI)+2;hm.push([e0[0]+(e1[0]-e0[0])*t+dx/l*q,e0[1]+(e1[1]-e0[1])*t+dy/l*q])}
 const F=[...Q,...hm,...B];L.garisT(F,3.9,T1);L.cat(F,w[0],{ke:w[1],arah:[hx-30,hy,he[0]+50,he[1]],goyang:.6,ragam:.35,luber:.45});
 for(let i=1;i<7;i++){const m=(dd||Math.abs(r-r2)>40?.05:1)-i*(dd||Math.abs(r-r2)>40?.14:.29),G=S.map((p,j)=>{const a=S[Math.max(0,j-1)],b=S[Math.min(n,j+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return[p[0]-(b[1]-a[1])/l*p[2]*m,p[1]+(b[0]-a[0])/l*p[2]*m]}).slice(4);L.garis(G,5,'#a65a66',{cara:'kali',op:.5,buram:1.4});L.garis(G.map(q=>[q[0]+4,q[1]]),3.4,'#f5a07c',{cara:'dalam',op:.32,buram:1.2});L.garis(G,1.6,w[2],{op:.8,cara:'dalam'})}return kn}
function badan(L,W,hx,hy,lean,siapa,v){const cw=W.cw,[k,g,s]=W.baju,G=W.garis;L.di(hx,hy,1,lean,0,L=>{const h=-W.bh;
 L.di(0,0,1,0,0,L=>{const lh=kur(`!-13,${h+8} -10,${h-6} -9,${h-18} 12,${h-18} 11,${h-6} !15,${h+8}`);L.isi(lh,'#e0a08c','#fbcfa4',[-10,h-10,10,h],1.6,T1,{tepi:.15});});
 const P=v=='sisi'?kur(cw?`-10,${h-1} 14,${h} 27,${h+10} 34,${h+30} 36,${h+60} 35,-26 !38,2 30,10 6,14 -20,12 !-36,6 -34,-20 -36,-50 -36,${h+34} -28,${h+8}`:`-10,${h-1} 10,${h} 23,${h+9} 31,${h+26} 31,${h+52} 31,-26 !36,0 26,8 4,12 -18,9 !-34,3 -31,-22 -33,-50 -33,${h+30} -25,${h+8}`):kur(cw?`-12,${h} 12,${h} 34,${h+8} 43,${h+22} 41,${h+60} 40,-20 !41,4 20,13 0,14 -20,13 !-41,4 -40,-20 -41,${h+60} -43,${h+22} -34,${h+8}`:`-12,${h} 12,${h} 30,${h+8} 38,${h+22} 35,${h+56} 36,-20 !37,2 18,10 0,11 -18,10 !-37,2 -36,-20 -35,${h+56} -38,${h+22} -30,${h+8}`);
 L.cat(P,k,{ke:g,arah:[-20,h+20,26,-20],goyang:.5,ragam:.38,skala:26});L.cat(kur(`-34,${h+20} -20,${h+16} -14,-50 -20,0 -36,4`),s,{cara:'dalam',op:.5,buram:5,tepi:0});L.cat(kur(`20,${h+14} 30,${h+30} 32,-40 30,0 24,-30 22,${h+50}`),'#ffe7ae',{cara:'dalam',op:cw?.35:.55,buram:3,tepi:0});L.cat(kur('-30,-20 0,-30 30,-18 34,4 0,12 -32,6'),s,{cara:'dalam',op:.35,buram:5,tepi:0});L.garisT(P,1.85,G);
 L.garis(kur(`-33,-6 -14,-1 8,1 34,-5`,0),1.4,G,{op:.8});for(let i=-7;i<8;i++)L.garis([[i*4.4,-2+Math.abs(i)*-.5],[i*4.4+.4,8-Math.abs(i)*.6]],.9,G,{op:.55,cara:'dalam'});L.garis(kur(`-18,-34 -6,-26 10,-28 20,-36`,0),1.1,G,{op:.5});L.garis(kur(`-24,-60 -20,-44`,0),1.1,G,{op:.45});
 if(W.kerah){for(const q of v=='sisi'?[1]:[-1,1])L.isi(v=='sisi'?kur(`!-20,${h+2} -12,${h-8} 8,${h-8} !18,${h-4} !26,${h+12} !10,${h+8} !-6,${h+16}`):kur(`!${q*18},${h+1} !${q*12},${h-9} !0,${h+6} !${q*8},${h+22} !${q*26},${h+8}`),'#fbf1e4','#d9c8cc',[-20,h-6,16,h+16],1.6,G);if(v=='belakang')L.isi(kur(`!-22,${h+4} -14,${h-9} 14,${h-9} !22,${h+4} 0,${h+9}`),'#fbf1e4','#d9c8cc',[0,h-8,0,h+8],1.6,G);L.garis(kur(`-34,-14 -12,-9 12,-9 34,-14`,0),1.2,G,{op:.6})}
 else if(W.kardigan){if(v=='depan'){L.isi(kur(`!-15,${h-6} 0,${h+2} !15,${h-6} 14,${h+30} 10,-40 !11,10 0,11 !-11,10 -10,-40 -14,${h+30}`),'#fdf3e2','#ecd3c4',[-10,h,10,0],1.4,G);for(const y of[h+44,h+64,h+84])L.isi(bulat(18,y,2.6),'#fbe3b4',null,null,.9);for(const q of[-1,1])L.garis(kur(`${q*13},${h+2} ${q*16},${h+30} ${q*12},-40 ${q*13},8`,0),2.6,s,{op:.7})}
  else if(v=='sisi'){L.isi(kur(`!8,${h-7} !18,${h-4} 27,${h+14} 32,${h+30} !35,-4 30,2 26,${h+46} 18,${h+18}`),'#fdf3e2','#ecd3c4',[10,h,34,0],1.3,G);L.isi(kur(`!-18,${h+4} -14,${h-7} 0,${h-8} !14,${h-6} 12,${h+4} 0,${h+7}`),k,g,[-16,h,16,h],1.5,G)}
  else L.isi(kur(`!-20,${h+4} -12,${h-6} 12,${h-6} !20,${h+4} 0,${h+9}`),s,g,[-16,h,16,h],1.5,G)}
 else if(cw){const T=v=='depan'?kur(`-30,${h+8} -20,${h-6} 0,${h-2} 20,${h-6} 30,${h+8} 16,${h+22} 0,${h+30} -16,${h+22}`):kur(`-32,${h+16} -34,${h+2} -22,${h-9} 0,${h-8} 14,${h-9} 25,${h-2} 28,${h+10} 14,${h+15} -2,${h+30} -18,${h+32}`);L.isi(T,'#8aa5c4','#50709b',[-20,h-6,10,h+26],1.9,G);L.garis(kur(`-18,${h+6} -4,${h+12} 12,${h+4}`,0),1.6,G,{op:.7});if(v=='depan')for(const s of[-1,1])L.garis(kur(`${s*6},${h+26} ${s*8},${h+44} ${s*7},${h+58}`,0),2,'#e9e2d4')}
 else{const C=kur(`!-19,${h+4} -16,${h-6} -6,${h-9} 6,${h-9} !17,${h-6} 20,${h+4} 8,${h+9} -8,${h+9}`);L.isi(C,s,g,[-16,h,16,h],1.7,G);for(let i=-3;i<4;i++)L.garis([[i*4.6,h-6],[i*5,h+6]],1,G,{op:.6})}})}
// kembalikan elemen-elemen lapisan untuk satu tokoh
// o: {siapa,x,y,s,hadap:1|-1, v:'sisi'|'depan'|'belakang', kepala:'sisi'|..., raut, lean, nod, K:[[a,b],[a,b]], A:[a1,a2] lengan dekat, B lengan jauh, T,U jenis tangan, hipY, duduk, d (kedalaman), tanpa}
const POSE={
 berdiri:{K:[[3,-1],[-4,-3]]},jalan:{K:[[26,8],[-22,-40,-28]]},lari:{K:[[52,-10],[-30,-80,-60]],lean:12},
 duduk:{K:[[88,4],[80,-4]],hip:-122},lantai:{K:[[92,86,-80],[84,80,-80]],hip:-26},peluklutut:{K:[[142,8],[136,2]],hip:-34,lean:12},berlutut:{K:[[6,-86,-80],[-2,-88,-80]],hip:-104},bersila:{K:[[84,-60,-60],[70,-50,-60]],hip:-30}};
function orang(o){const W=TOKOH[o.siapa||'dia'],P=POSE[o.pose||'berdiri'],K=o.K||P.K,hip=o.hip??P.hip??W.hip,lean=o.lean??P.lean??0,v=o.v||'sisi',kp=o.kepala||v,cw=W.cw,S=o.s||1,fl=(o.hadap||1)<0,hx=0,dd=v!='sisi'&&o.pose!='jalan';
 const bh=W.bh,sh=ku(hx,hip,180-lean,bh-16),lh=ku(hx,hip,180-lean,bh+10),sit=/duduk|lantai|bersila/.test(o.pose||''),A=o.A||(sit?[28,72]:[4,14]),B=o.B||(sit?[36,80]:[-8,4]),r=o.raut||'tenang',ss=o.ss||Math.min(2.2,1.45*Math.max(1,S*.9)),E=[];
 const G=(L,f)=>L.di(o.x,o.y,S,o.putar||0,fl,f),pt=(x,y)=>{const L=new Kv();let q;L.di(o.x,o.y,S,o.putar||0,fl,L=>{q=L.q([x,y])});return q},f=o.f??o.x*.01,zn=fl?-1:1;
 const lek=(n,fn,gr)=>E.push({n,d:o.d??.8,ss,lukis:L=>G(L,fn),gerak:gr});
 const nf=t=>.55*S*Math.sin(t*2.1+f),bd=[...pt(hx,hip)],kpP=pt(...lh);
 const naf=t=>`translate(0 ${X_(nf(t))})`,xL=dd?-(cw?36:31):-2,xR=dd?(cw?36:31):4,yS=sh[1];
 const kepG=t=>`translate(0 ${X_(nf(t)*1.15)}) ${put_((o.angguk?o.angguk(t):1.3*Math.sin(t*1.25+f))*zn,...kpP)}`;
 const kep=(fn)=>L=>L.di(lh[0],lh[1]+(kp=='depan'?7:0),W.sz*(o.kz||1),(o.nod||0),0,fn);
 // Dukungan gestur & ekspresi baru (opsional, 100% aman untuk puisi lama)
 const _gs=o.gestur&&typeof GESTUR!='undefined'?GESTUR[o.gestur]:null;
 const _A=o.A||(_gs&&_gs.A)||A,_B=o.B||(_gs&&_gs.B)||B,_T=o.T||(_gs&&_gs.T)||'lepas',_U=o.U||(_gs&&_gs.U)||'lepas';
 const _r=_gs&&!o.raut?_gs.raut:r,_gA=o.gA||(_gs&&_gs.gA),_gB=o.gB||(_gs&&_gs.gB),_ang=o.angguk||(_gs&&_gs.angguk);
 const _nf=o.napas?o.napas:1,_nfF=t=>nf(t)*_nf;
 const _naf=t=>`translate(0 ${X_(_nfF(t))})`;
 const _kepG=t=>`translate(0 ${X_(_nfF(t)*1.15)}) ${put_((_ang?_ang(t):1.3*Math.sin(t*1.25+f))*zn,...kpP)}`;
 if(!dd)lek('jauh',L=>lengan(L,W,sh[0]+8,yS,_B,_U,{redup:1}),t=>_naf(t)+(_gB?' '+put_(_gB(t)*zn,...pt(sh[0]+8,yS)):''));
 if(!o.tanpaKaki)lek('kaki',L=>{const kx=dd?15:4,b=dd?(-kx):-6;kaki(L,W,hx+b,hip,K[1],cw);kaki(L,W,hx+(dd?kx:4),hip,K[0],cw);if(!cw)rok(L,hx,hip,K,W,o.siapa=='lain'?['#9a6b9f','#d9a7bd','#5a3560']:W.rok,{pj:o.pj})},o.gK||(o.ayun?t=>put_(o.ayun*Math.sin(t*1.6+f)*zn,...pt(hx,hip)):undefined));
 if(W.rb){if(W.rb!='pendek'&&kp!='belakang')lek('rb',kep(L=>rambut9(L,W,kp,1)),_kepG)}
 if(o.siapa=='lain'&&kp=='depan')lek('rb',kep(L=>{const B=kur('-50,-60 -56,-30 -60,0 -54,30 !-46,48 -30,38 !-14,46 0,36 !16,46 30,38 !48,48 54,30 60,0 56,-30 50,-60 30,-90 -30,-90');L.isi(B,'#b5663f','#7a3b34',[0,-60,0,40],1.8);for(const q of['-44,-20 -48,8 -42,36','44,-20 48,8 42,36','-34,-10 -34,16 -26,34','34,-10 34,16 26,34'])L.garis(kur(q,0),1.4,'#5b2a28',{op:.7,cara:'dalam'})}),_kepG);
 if(o.siapa=='lain'&&kp=='sisi')lek('rb',kep(L=>rambutD(L,1)),t=>_kepG(t));
 lek('badan',L=>badan(L,W,hx,hip,lean,o.siapa,v),_naf);
 if(dd)for(const[i,x,q]of[[0,xL,_B],[1,xR,_A]])lek('l'+i,L=>i?lengan(L,W,x,yS+4,q,_T):L.di(x,yS+4,1,0,1,L=>lengan(L,W,0,0,q,_U)),t=>_naf(t)+(i&&_gA?' '+put_(_gA(t)*zn,...pt(x,yS+4)):(!i&&_gB?' '+put_(_gB(t)*zn,...pt(x,yS+4)):'')));
 // kepala
 if(W.rb)lek('kep',kep(L=>{if(kp=='sisi'){kulitS(L);if(RAUT_BARU[_r])mukaSBaru(L,_r);else mukaS(L,_r);if(cw)L.garis(kur('24,-51 29,-55 34.6,-55',0),1.6,T1)}else if(kp=='depan'){if(RAUT_BARU[_r])mukaDBaru(L,_r,cw);else mukaD(L,_r,cw)}rambut9(L,W,kp,0);o.tua&&kp=='belakang'&&uban(L,cw?41:46)}),_kepG);
 else if(kp=='sisi'){if(cw)lek('kep',kep(L=>kepalaB(L,_r)),_kepG);else if(o.siapa=='lain')lek('kep',kep(L=>{kulitS(L);if(RAUT_BARU[_r])mukaSBaru(L,_r);else mukaS(L,_r);rambutD(L)}),_kepG);
  else{const kq=[];kep(L=>{kq.push(L.m)});const p0=(()=>{const L=new Kv();let q;G(L,L=>kep(L=>{q=L.q([-46,-74])})(L));return q})();lek('kun',kep(L=>L.di(-46,-74,1,o.kun||0,0,kuncir)),t=>_kepG(t)+' '+put_(((o.ayun?o.ayun*1.4:2.6)*Math.sin(t*2.2-.5+f)+(o.angin||0))*zn,...p0));lek('kep',kep(L=>{kulitS(L);if(RAUT_BARU[_r])mukaSBaru(L,_r);else mukaS(L,_r);rambutG(L);if(!o.tanpaPita)L.di(-42,-74,1,0,0,L=>pita(L))}),_kepG)}}
 else if(kp=='depan')lek('kep',kep(L=>{if(cw)kepalaBD(L,_r);else if(o.siapa=='lain'){if(RAUT_BARU[_r])mukaDBaru(L,_r);else mukaD(L,_r);const R=kur('!-46,-20 -54,-66 -44,-100 -20,-118 4,-121 30,-114 48,-94 54,-64 !46,-20 42,-56 28,-82 !4,-100 -10,-82 -34,-70 -42,-50');L.isi(R,'#8e4738','#c97a4c',[-30,-40,20,-120],1.9)}else{L.di(40,-88,.95,-18,1,kuncir);kepalaGD(L,_r);L.di(44,-92,1.05,0,1,L=>pita(L))}}),_kepG);
 else{lek('kep',kep(L=>{cw?kepalaBB(L):kepalaGB(L);o.tua&&uban(L,cw?41:46)}),_kepG);if(!cw){const p0=(()=>{const L=new Kv();let q;G(L,L=>kep(L=>{q=L.q([0,-78])})(L));return q})();lek('kun',kep(L=>L.di(0,-78,1,0,0,L=>{kuncirB(L);o.tua&&uban(L,20,45,70);L.di(0,-2,1.15,0,0,L=>pita(L))})),t=>_kepG(t)+' '+put_(2.2*Math.sin(t*2-.5+f)+(o.angin||0),...p0))}}
 if(!dd&&!o.tanpaA)lek('dekat',L=>lengan(L,W,sh[0]-3,yS+2,_A,_T),t=>_naf(t)+(_gA?' '+put_(_gA(t)*zn,...pt(sh[0]-3,yS+2)):''));
 // Kedip mata alami otomatis (hanya aktif jika o.kedip diset, tidak mengubah puisi lama)
 if(o.kedip&&kp!='belakang'){const _mp=pt(lh[0]+(kp=='depan'?0:28*W.sz),lh[1]+(kp=='depan'?-46*W.sz:-41*W.sz));E.push(kedipOverlay(_mp[0],_mp[1],S*W.sz,kp=='depan',o.d??.8,f))}
 E.tg=(()=>{const x=dd?xR:sh[0]-3,y=yS+(dd?4:2),e=ku(x,y,_A[0],W.la[0]),w=ku(...e,_A[1],W.la[1]+14);return pt(...w)})();E.tj=(()=>{const x=dd?xL:sh[0]+8,y=yS+(dd?4:0),e=ku(0,0,_B[0],W.la[0]),w=ku(...e,_B[1],W.la[1]+14);return pt(x+(dd?-w[0]:w[0]),y+w[1])})();E.lh=kpP;return E}
const X_=v=>(v*KS).toFixed(2),put_=(a,x,y)=>`rotate(${a.toFixed(3)} ${X_(x)} ${X_(y)})`,ges_=(x,y)=>`translate(${X_(x)} ${X_(y)})`,skl_=(s,x,y,sy=s)=>`translate(${X_(x)} ${X_(y)}) scale(${s.toFixed(4)} ${sy.toFixed(4)}) translate(${X_(-x)} ${X_(-y)})`;

// ================= UPGRADE SKILL: 12 EKPRESI BARU + GESTUR + JALAN HIDUP + KEDIP =================
// 100% additive: tidak mengubah 11 ekspresi lama maupun puisi 08-11.
const RAUT_BARU={
 lega:    ['tutup',       'lega',    'lembut', 0.65, 'napas'],
 rindu:   ['lirik_kanan', 'sedih',   'lembut', 0.70, ''],
 cemas:   ['lebar',       'cemas',   'getir',  0.45, 'keringat'],
 lelah:   ['lelah',       'sedih',   'datar',  0.35, 'kantung'],
 takjub:  ['binar',       'naik',    'o',      0.75, 'kilau'],
 malu:    ['lirik_kiri',  'biasa',   'senyum', 1.00, 'garispipi'],
 kecewa:  ['setengah',    'sedih',   'sedih',  0.30, ''],
 terharu: ['berkaca',     'sedih',   'senyum', 0.90, ''],
 bingung: ['buka',        'bingung', 'miring', 0.50, 'tanya'],
 tekad:   ['buka',        'tekad',   'lembut', 0.55, ''],
 pasrah:  ['setengah',    'lega',    'datar',  0.30, ''],
 harap:   ['binar',       'naik',    'senyum', 0.80, 'kilau'],
};
function mukaDBaru(L,r,cowok){
 const[m,a,u,pipi,fx]=RAUT_BARU[r],Y=-54;
 const F=kur('-41,-68 -41,-48 -37,-30 -24,-14 0,-6 24,-14 37,-30 41,-48 41,-68 30,-98 0,-106 -30,-98');
 for(const s of[-1,1])L.isi(bulat(s*42,-50,6.5,10),'#f3b896','#e79c80',[s*36,-50,s*48,-44],1.5);
 L.isi(F,KULIT,'#fcdcb0',[-20,-80,20,-20],1.8,T1,{ragam:.12,tepi:.1});
 L.cat(kur('-40,-90 40,-90 40,-70 20,-64 -20,-64 -40,-70'),'#e3a183',{cara:'dalam',op:.55,buram:3,tepi:0});
 for(const s of[-1,1]){
  L.cat(bulat(s*25,-36,9.5+(pipi>.85?2.5:0),5.8),'#ee8366',{cara:'dalam',op:pipi*.85,buram:2.4,tepi:0});
  if(fx=='garispipi')for(const d of[-4,0,4])L.garis([[s*(24+d),-33],[s*(22+d),-39]],1,'#d9586a',{op:.75,cara:'dalam'});
  const x=s*17,AL={biasa:[[-7,-1],[0,-3.4],[7,-1]],sedih:[[-7,-4.6],[0,-2.4],[8,2.2]],naik:[[-7,-3.5],[0,-7],[7,-3.5]],cemas:[[-8,-2],[0,-5],[8,2.6]],lega:[[-7,-1.5],[0,-4],[7,-2.2]],tekad:[[-8,1.8],[0,-2.4],[7,-3.6]],bingung:s<0?[[-7,-1],[0,-1.5],[7,-1]]:[[-7,-3],[0,-7],[7,-2]]}[a];
  L.garis(kur(AL.map(q=>`${x+s*q[0]},${Y-14+q[1]}`).join(' '),0),cowok?2.1:1.65,T1);
  if(fx=='kantung')L.garis(kur(`${x-5},${Y+13} ${x},${Y+14.5} ${x+5},${Y+13}`,0),1,'#9c6864',{op:.65,cara:'dalam'});
  if(m=='buka'||m=='lebar'||m=='binar'||m=='berkaca'||m=='lirik_kiri'||m=='lirik_kanan'){
   const q=m=='lebar'?1.5:m=='binar'?1.1:0,dx=m=='lirik_kiri'?-2.2:m=='lirik_kanan'?2.2:0,dy=m=='berkaca'?.5:0;
   L.cat(bulat(x+dx,Y+3+dy,m=='lebar'?3.8:4.2,6.4+q),'#3a2220',{ke:'#6f4030',arah:[x+dx,Y-2,x+dx,Y+9],goyang:.1,tepi:0});
   if(m=='binar'){L.cat(bulat(x+dx-1.5,Y-.2,2,2.4),'#fffdf2',{cara:'dalam',goyang:0,tepi:0});L.cat(bulat(x+dx+1.6,Y+5.5,1.2,1.4),'#ffe9b0',{cara:'dalam',goyang:0,tepi:0});L.cat(bulat(x+dx-.6,Y+6.8,.8,.9),'#fffdf2',{cara:'dalam',goyang:0,tepi:0})}
   else if(m=='berkaca'){L.cat(bulat(x+dx-1.4,Y+.2,1.8,2.1),'#fffaf0',{cara:'dalam',goyang:0,tepi:0});L.garis(kur(`${x-6.2},${Y+8.6} ${x},${Y+10.5} ${x+6.2},${Y+8.6}`,0),2.5,'#e8f4ff',{op:.9,cara:'dalam'});L.garis(kur(`${x-5.8},${Y+9.6} ${x},${Y+11.1} ${x+5.8},${Y+9.6}`,0),.9,'#8aaec8',{op:.6,cara:'dalam'});if(s==1)airS(L,`${x+1.5},${Y+10} ${x+2},${Y+17} ${x+1.2},${Y+22}`,1.6)}
   else{L.cat(bulat(x+dx-1.3,Y,1.5,2),'#fffaf0',{cara:'dalam',goyang:0,tepi:0});L.cat(bulat(x+dx+1.3,Y+6,.9,1.1),'#fbe3cf',{cara:'dalam',goyang:0,tepi:0})}
   L.garis(kur(`${x-6.6},${Y-1} ${x},${Y-5.6-q} ${x+6.6},${Y-1}`,0),2,T1);if(!cowok)L.garis([[x+s*6.2,Y-1.4],[x+s*9.4,Y-4.2]],1.25,T1);
  }else if(m=='setengah'||m=='lelah'){
   L.cat(bulat(x,Y+5.5,4,3.8),'#3a2220',{ke:'#6f4030',arah:[x,Y+2,x,Y+9],goyang:.1,tepi:0});L.cat(bulat(x-1.2,Y+5,1.1,1.3),'#fffaf0',{cara:'dalam',goyang:0,tepi:0});
   L.cat(kur(`${x-7},${Y-2} ${x+7},${Y-2} ${x+7},${Y+4.2} ${x},${Y+4.8} ${x-7},${Y+4.2}`),KULIT,{cara:'dalam',tepi:0,goyang:0});L.garis(kur(`${x-6.8},${Y+3.8} ${x},${Y+4.8} ${x+6.8},${Y+3.8}`,0),2,T1);
   if(m=='lelah')L.garis(kur(`${x-6},${Y+1.4} ${x+6},${Y+1.4}`,0),.9,'#9c6c60',{op:.55});
  }else{const q=(r=='lega'||r=='harap')?-1.4:1;L.garis(kur(`${x-6.8},${Y+2.5} ${x},${Y+2.5+3.8*q} ${x+6.8},${Y+2.5}`,0),1.95,T1);L.garis([[x+s*6,Y+2],[x+s*8.6,Y+2+2.4*q]],1.1,T1)}
 }
 L.garis(kur('-1.6,-37 1.4,-35 3,-37.4',0),1.2,T1,{op:.8});
 const MU={datar:'-5.2,-23.5 0,-23 5.2,-23.5',senyum:'-7.5,-26 0,-20.2 7.5,-26',lembut:'-6.2,-24.6 0,-21.4 6.2,-24.6',sedih:'-6.4,-20.2 0,-24.8 6.4,-20.2',getir:'-6.8,-21.2 -3,-23.2 0,-21.4 3,-23.2 6.8,-21.2',miring:'-5,-22 1,-23 6.2,-25.2'}[u];
 if(MU)L.garis(kur(MU,0),1.75,T1);else{const P=u=='o'?bulat(0,-21.8,3.6,4.6):bulat(0,-22,4,3.6);L.cat(P,'#a3423f',{goyang:.1}).garisT(P,1.45,T1)}
 if(fx=='keringat')L.isi(kur('!33,-76 37,-64 33,-59 29,-64'),'#d8ecff','#7fa8d4',[31,-72,36,-60],1.2,'#3a5388');
 else if(fx=='napas'){L.garis(kur('14,-21 22,-18 28,-14',0),1.6,'#fffdf5',{op:.85});L.garis(kur('16,-16 24,-12',0),1.2,'#fffdf5',{op:.65})}
 else if(fx=='kilau')for(const[bx,by,rr]of[[-58,-90,6],[60,-84,5]]){L.garis([[bx-rr,by],[bx+rr,by]],2.1,'#f2a936');L.garis([[bx,by-rr],[bx,by+rr]],2.1,'#f2a936')}
 else if(fx=='tanya'){L.garis(kur('58,-96 61,-103 68,-101 67,-94 63,-90 63,-85',0),2.8,'#6d423c');L.cat(bulat(63,-80,2),'#6d423c',{tepi:0})}
}
function mukaSBaru(L,r){
 const[m,a,u,pipi,fx]=RAUT_BARU[r];
 const AL={biasa:'25,-50.4 29,-54 34,-54.6',sedih:'23,-48 29,-53.6 35.4,-57.4',cemas:'23,-49 29,-54 35.8,-56.6',naik:'24,-54 29.6,-58.4 35,-58.6',lega:'24,-51 29.4,-54.8 34.8,-54',tekad:'24,-53 29.4,-54.8 36,-52.6',bingung:'24,-55 29.6,-58.4 35,-56'}[a]||'25,-50.4 29,-54 34,-54.6';
 L.garis(kur(AL,0),1.55,T1);
 if(fx=='kantung')L.garis(kur('25,-34.5 29.5,-33 33.5,-34.5',0),1,'#9c6864',{op:.65,cara:'dalam'});
 if(m=='buka'||m=='lebar'||m=='binar'||m=='berkaca'||m=='lirik_kiri'||m=='lirik_kanan'){
  const q=m=='lebar'?1.5:m=='binar'?1:0,dx=m=='lirik_kiri'?-1.2:m=='lirik_kanan'?1.2:0;
  L.garis(kur(`23.6,${-40-q} 27,${-44.4-q} 33,${-47.6-q}`,0),1.65,T1);
  L.cat(kur(`${28.8+dx},${-44-q} ${31.6+dx},${-45.4-q} ${32.4+dx},-40 ${31.4+dx},${-35.6+q} ${29+dx},${-37+q}`),T1,{goyang:0,tepi:0});
  L.cat(bulat(30.9+dx,-42,m=='binar'?1.2:.8,m=='binar'?1.6:1.2),'#fffaf0',{goyang:0,tepi:0,cara:'dalam'});
  if(m=='berkaca'){L.garis(kur('25,-35.6 30,-34.4 34,-35.6',0),2.2,'#e8f4ff',{op:.9,cara:'dalam'});airS(L,'29.2,-34.6 28.4,-26 27,-19',1.6)}
 }else if(m=='setengah'||m=='lelah'){
  L.cat(bulat(30.6,-39.5,2.4,2.8),T1,{goyang:0,tepi:0});L.garis(kur('23.6,-40.6 28.6,-39.8 34,-41',0),1.8,T1);
 }else{
  const q=(r=='lega'||r=='harap')?-1.2:1;L.garis(kur(`23,${-40-q} 28,${-39+1.6*q} 33.6,${-40-q}`,0),1.75,T1);
 }
 const MU={datar:'32,-18 35,-17 38,-18',senyum:'29.6,-20.4 33.4,-16 39.4,-18.6',lembut:'30.4,-19.4 34,-17.2 38.6,-19',sedih:'30.6,-14.8 34,-18 38.6,-17',getir:'30.2,-17.6 33,-16 36,-17.8 38.8,-16.4',miring:'31,-17 35,-17.6 38.6,-19.6'}[u];
 if(MU)L.garis(kur(MU,0),1.65,T1);else{const P=bulat(35.4,-17,3.1,3.3);L.cat(P,'#a3423f',{goyang:.1}).garisT(P,1.25,T1)}
 L.cat(bulat(25,-30,9.5,5.6),'#ee8366',{cara:'dalam',op:pipi*.85,buram:2.4,tepi:0});
 if(fx=='keringat')L.isi(kur('!18,-56 21,-47 18,-43 15,-47'),'#d8ecff','#7fa8d4',[16,-54,20,-44],1.1,'#3a5388');
 else if(fx=='napas')L.garis(kur('42,-16 49,-13 54,-9',0),1.5,'#fffdf5',{op:.8});
}
// Overlay kedip mata otomatis (ringan, tanpa melukis ulang cat air!)
const kedipOverlay=(x,y,s,depan,d=.8,f=0)=>hidup(d,t=>{const p=(t+f*.7)%3.4;if(p>3.22&&p<3.38){const w=10*s*KS,h=7*s*KS;return depan?`<g stroke="${T1}" stroke-width="${(2.6*s).toFixed(1)}" fill="none" stroke-linecap="round"><path d="M${XX(x-17*s)-w} ${XX(y)}Q${XX(x-17*s)} ${XX(y+h)} ${XX(x-17*s)+w} ${XX(y)}"/><path d="M${XX(x+17*s)-w} ${XX(y)}Q${XX(x+17*s)} ${XX(y+h)} ${XX(x+17*s)+w} ${XX(y)}"/></g>`:`<path d="M${XX(x-w*.7)} ${XX(y)}Q${XX(x)} ${XX(y+h)} ${XX(x+w*.7)} ${XX(y)}" stroke="${T1}" stroke-width="${(2.5*s).toFixed(1)}" fill="none" stroke-linecap="round"/>`}return''});
// Preset gestur cerita (pakai: O({siapa:'dv',x:672,gestur:'usapAirMata',kedip:1}))
const GESTUR={
 usapAirMata:{raut:'nangis',nod:12,lean:6,A:[82,162],B:[12,24],T:'buka',gA:t=>4*Sn(t*3.2)},
 pelukDada:  {raut:'rindu',nod:10,lean:8,A:[52,138],B:[44,126],T:'buka',gA:t=>1.6*Sn(t*1.8)},
 lambai:     {raut:'senyum',nod:-4,lean:-2,A:[126,164],B:[-10,4],T:'buka',gA:t=>14*Sn(t*4.2)},
 tengadah:   {raut:'harap',nod:-12,lean:-4,A:[72,134],B:[66,126],T:'buka',U:'buka',gA:t=>2*Sn(t*1.5),gB:t=>-2*Sn(t*1.5)},
 tunjukJauh: {raut:'tekad',nod:-3,lean:4,A:[84,96],B:[-8,6],T:'tunjuk',gA:t=>1.5*Sn(t*2)},
 napasPanjang:{raut:'lega',nod:-6,lean:-3,A:[16,28],B:[-10,6],angguk:t=>2.8*Sn(t*1.2)},
};
// Siklus jalan hidup (2 fase kaki bergantian + ayunan lengan berlawanan + bob kepala + kedip)
function jalanHidup(o={}){
 const f=o.f??(o.x||672)*.01,spd=o.kecepatan||2.6,s=o.s||1.1,d=o.d??.72;
 const a=orang({...o,pose:'jalan',K:[[28,8],[-24,-38]],A:[-20,-4],B:[24,42],lean:4,nod:-2,gA:t=>22*Sn(t*spd+f),gB:t=>-22*Sn(t*spd+f),kedip:o.kedip??1,d});
 const b=orang({...o,pose:'jalan',K:[[-24,-36],[28,10]],A:[24,44],B:[-20,-4],lean:4,nod:1,gA:t=>-22*Sn(t*spd+f),gB:t=>22*Sn(t*spd+f),d});
 const bob=t=>ges_(0,-Math.abs(3.8*Sn(t*spd+f)));
 const fa=t=>Sn(t*spd+f)>=0?1:0,fb=t=>Sn(t*spd+f)<0?1:0;
 return[...a.map(z=>({...z,op:fa,gerak:t=>bob(t)+' '+(z.gerak?z.gerak(t):'')})),...b.filter(z=>z.n=='kaki').map(z=>({...z,op:fb,gerak:t=>bob(t)+' '+(z.gerak?z.gerak(t):'')}))];
}
