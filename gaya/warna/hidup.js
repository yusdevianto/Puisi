// EKSPRESI & GERAK gaya WARNA, dipakai puisi baru (12 ke atas). Dimuat setelah alat.js; puisi 01-07 tidak memuatnya.
// Wajah berupa angka, jadi satu ekspresi bisa berubah mulus ke ekspresi lain. Panduan: panduan/ekspresi-gerak.md
// bu=mata terbuka, lid=kelopak turun, tt=lengkung mata tertutup(+ gembira), px/py=arah pandang, ai/ao=alis dalam/luar, mw/mc/mo=mulut lebar/lengkung/terbuka, pp=pipi, am=air mata, bk=berkaca, kr=keringat, kl=kilau
const W0={bu:1,lid:0,tt:-1,px:0,py:0,ai:0,ao:0,mw:8,mc:.35,mo:0,gigi:0,pp:.7,am:0,bk:0,kr:0,kl:0,br:0,gg:0};
const MOOD={
 tenang:{},
 senyum:{mc:1.1,mw:10,pp:1,ao:1,bu:.92},
 tertawa:{bu:0,tt:1,mc:1,mw:13,mo:1,gigi:1,pp:1.3,ai:-5,ao:-3},
 bahagia:{bu:1.12,kl:1,mc:1,mw:11,mo:.6,gigi:1,pp:1.2,ai:-6,ao:-5},
 rindu:{bu:.85,lid:.28,px:-2.5,py:-3,ai:-5,ao:3,mc:.5,mw:7,pp:.9},
 haru:{bu:1.1,bk:1,ai:-7,ao:3,mc:.9,mw:9,pp:1.2,am:.35},
 sedih:{bu:.85,lid:.3,py:3,ai:-7,ao:5,mc:-1,mw:8,pp:.8},
 tersedu:{bu:0,tt:-1,ai:-9,ao:5,mc:-1,mw:11,mo:.85,pp:1.3,am:1},
 kecewa:{bu:.7,lid:.48,px:3,py:3,ai:-3,ao:4,mc:-.8,mw:8,pp:.35,br:0},
 cemas:{bu:1.12,ai:-9,ao:3,mc:-.4,mw:9,gg:1,pp:.4,kr:1},
 kaget:{bu:1.35,ai:-10,ao:-9,mc:0,mw:6,mo:1.1,pp:.5},
 marah:{bu:.9,lid:.25,ai:8,ao:-5,mc:-1,mw:9,pp:1.1},
 tekad:{bu:1,lid:.12,ai:5,ao:-4,mc:.3,mw:9,pp:.8,kl:.6},
 lelah:{bu:.55,lid:.6,py:2,ai:-2,ao:4,mc:-.25,mw:7,pp:.3,kt:1},
 malu:{bu:.8,px:3.5,py:3,ai:-5,ao:1,mc:.9,mw:6,pp:1.9,gp:1},
 lega:{bu:0,tt:-1,ai:-3,ao:2,mc:1,mw:9,pp:1,nf:1},
 damai:{bu:0,tt:1,ai:-2,ao:1,mc:.9,mw:8,pp:.9},
 pejam:{bu:0,tt:-1,ai:-3,ao:2,mc:.1,mw:7},
 nangis:{bu:0,tt:-1,ai:-8,ao:5,mc:-1,mw:8,pp:1.1,am:.5},
 bicara:{mc:.5,mw:8,ngomong:1},
};
// nama lama di puisi 01-07 tetap bisa dipakai
Object.assign(MOOD,{calm:MOOD.tenang,happy:MOOD.tertawa,sad:MOOD.sedih,cry:MOOD.nangis,talk:MOOD.bicara,open:MOOD.kaget,angry:MOOD.marah});
const MD=(a,b,k=0)=>{const A={...W0,...MOOD[a]},B={...W0,...MOOD[b||a]},o={};for(const n of new Set([...Object.keys(A),...Object.keys(B)]))o[n]=(A[n]||0)+((B[n]||0)-(A[n]||0))*k;if(o.ngomong)o.mo=.12+.6*o.ngomong*Math.abs(sin(TT*6.3));return o};
const X0=-54,Y0=-523;
face=function(o){const m=o.w||MD(o.mood in MOOD?o.mood:'tenang');let s=limb('M-6 -470L-4 -444',P4,38,5)+ol('M-46 -574Q-66 -556 -68 -536Q-80 -522 -82 -514Q-78 -508 -72 -508Q-76 -498 -70 -492Q-70 -474 -48 -468Q-20 -464 2 -482L10 -560Z',P4,5);
 // pipi
 const q=m.pp;s+=`<ellipse cx="-40" cy="-505" rx="${8+3.5*q}" ry="${5+1.8*q}" fill="${P2}" opacity="${cl(.35+q*.5)}"/>`;if(m.gp)s+=op([0,1,2].map(i=>ln(`M${-46+i*6} -501l3 -7`,P1,2.4)).join(''),m.gp);
 // mata
 const bk=(o.kedip!==0&&(TT+(o.ph||0))%3.3<.13),b=bk?0:m.bu;
 if(b<.12)s+=ln(m.tt>0&&!bk?`M${X0-9} ${Y0+3}Q${X0} ${Y0-11} ${X0+10} ${Y0+3}`:`M${X0-9} ${Y0-1}Q${X0} ${Y0+8} ${X0+10} ${Y0-2}`,N,4.6)+'';
 else{const h=11.5*Math.min(1.22,b),x=X0+m.px,y=Y0+m.py*.5,wd=7+.6*(b>1.2);
  if(b>1.25)s+=el(X0+.5,Y0,11.5,14.5,'#ffffff',`stroke="${N}" stroke-width="3"`)+el(x-.5,y,5,6.8,N)+c(x-2.4,y-2.6,2,'#fff');
  else{s+=el(x,y,wd,h,N)+el(x,y+h*.42,wd*.62,h*.4,B2)+c(x-2.4,y-h*.36,2.9+m.kl*1,'#fff')+c(x+2.4,y+h*.4,1.5+m.kl*.9,'#fff');
   if(m.bk)s+=op(p(`M${x-wd} ${y+h*.35}Q${x} ${y+h*1.45} ${x+wd} ${y+h*.35}Q${x} ${y+h*.75} ${x-wd} ${y+h*.35}Z`,B5,`stroke="${B4}" stroke-width="1.5"`),m.bk);
   if(m.lid>.02){const yl=y-h-3+m.lid*(2*h+2);s+=p(`M${X0-13} ${y-h-5}H${X0+13}V${yl}Q${X0} ${yl-2} ${X0-10} ${yl+1}Z`,P4)}
   const yl=m.lid>.02?y-h-3+m.lid*(2*h+2):y-h+.5;s+=ln(`M${X0-9} ${yl+3}Q${X0} ${yl-3.5} ${X0+9} ${yl+3}`,N,3.8)}
  if(m.kt)s+=op(ln(`M${X0-6} ${Y0+16}Q${X0} ${Y0+19} ${X0+7} ${Y0+15}`,P2,3),m.kt)}
 // mulut (x -62..-50)
 const mx=-59,my=-491,w=m.mw;
 if(m.mo>.08){const H=14*m.mo;const d=m.mc>.2?`M${mx-w*.72} ${my-5}Q${mx} ${my-2} ${mx+w*.95} ${my-6}Q${mx+w*.75} ${my+H*.95} ${mx} ${my+H*.8}Q${mx-w*.7} ${my+H*.5} ${mx-w*.72} ${my-5}Z`:m.mc<-.2?`M${mx-w*.62} ${my+H*.42}Q${mx-2} ${my-H*.75} ${mx+w*.85} ${my+H*.36}Q${mx+2} ${my+H*.62} ${mx-w*.62} ${my+H*.42}Z`:`M${mx} ${my-H*.6}a${w*.72} ${H*.62} 0 1 0 .1 0Z`;s+=ol(d,P1,3.2)+(m.gigi&&m.mc>.2?p(`M${mx-w*.6} ${my-4.2}Q${mx} ${my-1.6} ${mx+w*.8} ${my-4.8}L${mx+w*.66} ${my-1.2}Q${mx} ${my+1.8} ${mx-w*.56} ${my-.8}Z`,'#fff'):'')}
 else if(m.gg>.5)s+=ln(`M${mx-7} ${my+1}l4 -4l4 4l4 -4l4 3`,N,3.6);
 else s+=ln(`M${mx-w*.7} ${my-3*m.mc}Q${mx} ${my+6*m.mc} ${mx+w*.8} ${my-4*m.mc}`,N,3.9)+(m.mc>.8?ln(`M${mx+w*.8-1} ${my-4*m.mc-3}l3 4`,N,3):'');
 // air mata mengalir di pipi
 if(m.am>.02){for(const f of[0,.34,.67]){const k=((TT/1.7)+f+(o.ph||0))%1;s+=op(p('M0 -9Q8.5 5 0 11Q-8.5 5 0 -9Z',B4,`stroke="${N}" stroke-width="2.4" transform="translate(${-49-5*k} ${-512+46*k}) scale(${.55+.5*m.am})"`),(m.am>.6||f==0?1:0)*(1-ss(.8,1,k)))}if(m.am>.6)s+=ln('M-52 -512Q-50 -494 -56 -474',B5,5)}
 return s};
// alis & hiasan digambar di atas rambut supaya selalu terbaca
const muka2=o=>{const m=o.w||MD(o.mood in MOOD?o.mood:'tenang'),y=Y0-23-(m.bu>1.2?4:0),D=`M${X0-11} ${y+m.ai}Q${X0-1} ${y-4+(m.ai+m.ao)*.35} ${X0+13} ${y+m.ao}`;let s=ln(D,P4,9.5)+ln(D,N,5);
 if(m.kr)s+=op(p('M0 -13Q11 6 0 13Q-11 6 0 -13Z',B5,`stroke="${N}" stroke-width="3" transform="translate(-22 -548)"`),m.kr);
 if(m.kl>.8)s+=[[-104,-566,12],[-96,-596,7]].map(([x,y,r])=>p(`M${x} ${y-r}Q${x} ${y} ${x+r} ${y}Q${x} ${y} ${x} ${y+r}Q${x} ${y} ${x-r} ${y}Q${x} ${y} ${x} ${y-r}Z`,Y1,`stroke="${N}" stroke-width="2.5" stroke-linejoin="round"`)).join('');
 if(m.nf)s+=op(ln('M-84 -488q-10 4 -18 0M-84 -479q-8 6 -14 5',B4,4),m.nf);return s};
const headR0=headR;const kepH=o=>{if(o.depan)return kepD(o);const kc='kcl'.includes(o.who),r=(o.nod||0)+1.4*sin(TT*(kc?1.5:1.3)+(kc?0:(o.ph||0)));let q=muka2(o);if(kc)q=g(q,'translate(0 -450) scale(1.34) translate(0 460)');const h=headR0({...o,nod:o.nod||0})+rot(q,r,0,-460);return o.toleh!=null?g(h,`scale(${o.toleh} 1)`):h};
const CH=w=>({e:EE,p:PP,c:CC,l:LL,h:HH,j:JJ,v:VV,s:SH,a:AA,w:OL,b:BO,o:O2,m:MO,f:FA,r:RI,d:DI,t:TE,u:UL,n:NA,k:KA}[w]||G);
// tokoh dengan kaki bebas: K=[[paha,betis,telapak],[...]], naik=tinggi lompatan, gep=gepeng/regang
function figH(o){const C=CH(o.who),girl=!LK[o.who],K=o.K||[[5,3,0],[-5,-5,0]],A=o.A||[4,14],B=o.B||[-6,4];
 const sh=(x,y,a=0)=>g(ol('M22 -26Q0 -18 -18 -26Q-44 -18 -46 -2L-44 5Q-10 10 24 5Z',Y4,5)+ln('M-42 -1L20 0',P1,4),`translate(${x} ${y}) rotate(${a})`);
 const lg=K.map((k,i)=>{const H=[i?16:-16,-275],[E,F]=hnd(H,k[0],k[1],[132,128]);return{H,E,F,a:k[2]||0,k}});
 const low=o.low??Math.max(...lg.map(l=>Math.max(l.F[1],l.E[1]+14))),dy=-low-(o.naik||0)-2;
 let leg='';for(const i of[1,0]){const{H,E,F,a}=lg[i];const e=dir(lg[i].k[1]),Q=girl?F:[F[0]-e[0]*22,F[1]-e[1]*22];leg+=limb(`M${H}L${E}L${Q}`.replace(/,/g,' '),girl?P4:(i?C.pn2||B1:C.pn||B2),girl?24:44,5)+sh(F[0]+2,F[1],a)}
 if(girl){const pt=lg.map(l=>{const d=l.k[1]-l.k[0],t=o.rk??.42;return[l.E[0]+(l.F[0]-l.E[0])*t,l.E[1]+(l.F[1]-l.E[1])*t]}),L=pt[0][0]<pt[1][0]?pt[0]:pt[1],Rr=pt[0][0]<pt[1][0]?pt[1]:pt[0],Lk=lg[pt.indexOf(L)].E,Rk=lg[pt.indexOf(Rr)].E,w=o.wind||3;
  const l=[Math.min(L[0],Lk[0])-46,L[1]],r=[Math.max(Rr[0],Rk[0])+46,Rr[1]],mx=(l[0]+r[0])/2,my=Math.max(l[1],r[1])+16;
  leg+=warp(ol(`M-56 -292Q${(l[0]-64)/2-10} ${(l[1]-292)/2} ${l[0]} ${l[1]}Q${mx-20} ${my} ${mx} ${my-8}Q${mx+24} ${my+6} ${r[0]} ${r[1]}Q${(r[0]+66)/2+8} ${(r[1]-292)/2} 62 -292Z`,C.sk||B2,6)+p(`M30 -288Q${(r[0]+40)/2} ${(r[1]-280)/2} ${r[0]-50} ${r[1]+8}Q${r[0]-20} ${r[1]+6} ${r[0]-4} ${r[1]-2}Q${(r[0]+62)/2+6} ${(r[1]-290)/2} 60 -290Z`,C.sk2||B1)+ln(`M-24 -262Q${(l[0]-10)/2} ${(l[1]-262)/2} ${l[0]+52} ${l[1]+0}M14 -258Q${mx*.6+8} ${(my-262)/2} ${mx+8} ${my-22}`,N,4),(x,y)=>{const a=cl((y+290)/200);return[x+a*(w*1.4*sin(TT*3-y*.01)+(w>8?w*1.6:0)),y]})}
 const br=1+.005*sin(TT*2+(o.ph||0)),v=o.guncang?2.2*sin(TT*22):0;
 const nk=girl?ol('M-44 -452Q0 -436 44 -456L46 -430Q0 -412 -46 -430Z',C.col,5):ol('M-46 -456Q0 -436 46 -458Q56 -436 40 -420Q0 -404 -44 -420Q-56 -440 -46 -456Z',C.top,5)+ln('M-20 -418v34M2 -416v30',Y4,4);
 const bd=(girl?'':ol('M8 -458Q70 -470 82 -432Q84 -400 40 -398L0 -420Z',C.sh,5))+ol('M-58 -440Q-10 -462 52 -444Q74 -430 70 -380Q66 -320 74 -268Q8 -246 -66 -270Q-60 -330 -70 -384Q-76 -424 -58 -440Z',C.top,6)+p('M50 -440Q70 -430 67 -380Q63 -320 70 -271Q42 -262 14 -261Q48 -330 36 -442Z',C.sh)+ln('M-62 -288Q6 -264 71 -286',N,4);
 const inner=(o.Bdepan?'':arm(SB,B[0],B[1],C))+bd+kepH({...o,nod:(o.depan?1:-1)*(o.nod||0)})+nk+(o.Bdepan?arm([20,-410],B[0],B[1],C):'')+(o.tengah||'')+arm(SF,A[0],A[1],C)+(o.front||'');
 const s=`<g transform="translate(${v} ${dy})">${leg}<g transform="rotate(${-(o.lean||0)} 0 -275) translate(0 ${-270*(1-br)}) scale(1 ${br})">${inner}</g></g>`,z=(o.z||.75)*(girl?1:1.07),q=o.gep||1,j=1-cl((o.naik||0)/300,0,.6);
 return`<g transform="translate(${o.x} ${o.y}) scale(${(o.f?-z:z)/Math.sqrt(q)} ${z*q})">${o.ns?'':el(o.bx||0,4,(o.bw||110)*j,12*j,N,'opacity=".28"')}${s}</g>`}

// ===== KEPALA DEPAN (baru): dua mata & dua alis, jauh lebih ekspresif untuk close-up =====
const RD={ // rambut depan: [belakang, depan]
 r:['#2b3c9c',()=>warp(ol('M40 -596Q112 -622 126 -548Q136 -470 112 -392Q102 -372 90 -392Q88 -460 78 -510Z','#2b3c9c',5)+ln('M88 -572Q112 -510 104 -424',B3,6),(x,y)=>[x+cl((y+570)/160,0,1.3)*7*sin(TT*2.4-y*.01),y])+ol('M-76 -520Q-88 -630 0 -632Q88 -630 76 -520Q70 -480 60 -484H-60Q-70 -480 -76 -520Z','#2b3c9c',5),
  ()=>ol('M-74 -512Q-88 -628 0 -632Q88 -628 74 -512Q64 -528 62 -556Q46 -562 34 -584Q24 -560 4 -556Q8 -566 6 -576Q-14 -554 -44 -552Q-60 -548 -62 -536Q-66 -520 -74 -512Z','#2b3c9c',5)+ln('M-46 -602Q-10 -622 34 -612',B3,8)+g(ol('M0 0Q-26 -26 -34 -8Q-36 12 -22 18Q-8 14 0 0Z',P2,4)+ol('M0 0Q26 -28 34 -10Q38 10 26 18Q10 16 0 0Z',P2,4)+c(0,0,8,P1,`stroke="${N}" stroke-width="4"`),'translate(56 -610) rotate(28)')],
 bob:['#2b3c9c',()=>ol('M-78 -520Q-92 -632 0 -634Q92 -632 78 -520Q90 -470 74 -448Q40 -440 0 -446Q-40 -440 -74 -448Q-90 -470 -78 -520Z','#2b3c9c',5),()=>ol('M-76 -500Q-92 -630 0 -634Q92 -630 76 -500Q66 -510 63 -552Q40 -546 26 -562Q12 -546 -4 -552Q-20 -546 -30 -560Q-46 -546 -63 -550Q-66 -510 -76 -500Z','#2b3c9c',5)+ln('M-46 -604Q-8 -624 40 -606',B3,8)],
 panjang:[B1,()=>ol('M-78 -520Q-92 -632 0 -634Q92 -632 78 -520Q100 -430 88 -356Q50 -340 0 -350Q-50 -340 -88 -356Q-100 -430 -78 -520Z',B1,5),()=>ol('M-76 -480Q-94 -630 0 -634Q94 -630 76 -480Q64 -510 60 -552Q34 -566 16 -590Q-10 -556 -62 -548Q-64 -510 -76 -480Z',B1,5)+ln('M-46 -604Q-8 -624 40 -606',B3,8)],
 pendek:[N,()=>'',()=>ol('M-70 -522Q-88 -616 -40 -626Q-10 -648 30 -630Q86 -622 70 -522Q62 -536 60 -558Q40 -550 24 -566Q0 -548 -20 -556Q-44 -546 -60 -556Q-62 -536 -70 -522Z',N,5)+ln('M-44 -604Q-6 -624 38 -606',B3,8)],
 d:[B1,()=>'',()=>ol('M-72 -512Q-92 -530 -80 -556Q-102 -584 -72 -604Q-74 -636 -40 -632Q-22 -660 6 -642Q36 -660 52 -632Q82 -634 80 -602Q102 -582 80 -556Q92 -530 72 -512Q62 -526 62 -546Q50 -548 44 -562Q34 -544 18 -546Q8 -552 4 -566Q-8 -546 -24 -548Q-34 -552 -38 -564Q-44 -546 -60 -546Q-62 -526 -72 -512Z',B1,5)+ln('M-46 -606Q-8 -632 38 -614',B4,8)+ln('M-20 -590Q-34 -578 -30 -562M34 -596Q48 -584 46 -568',N,4.5)]};
const kepD=o=>{const m=o.w||MD(o.mood in MOOD?o.mood:'tenang'),H=RD[o.who]||(LK[o.who]?RD.pendek:RD.bob),dx=o.dx||0;let s=H[1]()+limb('M0 -470V-444',P4,40,5);
 for(const q of[-1,1])s+=ol(`M${q*62} -532Q${q*80} -540 ${q*80} -522Q${q*78} -504 ${q*62} -506Z`,P4,4.5);
 s+=ol('M-64 -560Q-68 -510 -50 -486Q-28 -464 0 -462Q28 -464 50 -486Q68 -510 64 -560Q50 -600 0 -600Q-50 -600 -64 -560Z',P4,5);
 const bk=o.kedip!==0&&(TT+(o.ph||0))%3.3<.13,b=bk?0:m.bu;let al='';
 for(const q of[-1,1]){const X=q*27+dx,Y=-526,pq=m.pp;
  s+=`<ellipse cx="${q*42+dx}" cy="-500" rx="${9+3.5*pq}" ry="${5.5+1.8*pq}" fill="${P2}" opacity="${cl(.35+pq*.5)}"/>`;if(m.gp)s+=[0,1,2].map(i=>ln(`M${q*42+dx-7+i*6} -496l3 -8`,P1,2.4)).join('');
  if(b<.12)s+=ln(m.tt>0&&!bk?`M${X-12} ${Y+4}Q${X} ${Y-13} ${X+12} ${Y+4}`:`M${X-12} ${Y}Q${X} ${Y+10} ${X+12} ${Y}`,N,5)+(m.tt>0?'':ln(`M${X+q*11} ${Y+1}l${q*5} 2`,N,3.6));
  else{const x=X-m.px*1.1,y=Y+m.py*.6,h=13*Math.min(1.2,b),w=8.6;
   if(b>1.25)s+=el(X,Y,14,17,'#ffffff',`stroke="${N}" stroke-width="3.5"`)+el(x,y,5.6,7.4,N)+c(x-2,y-3,2.2,'#fff');
   else{s+=el(x,y,w,h,N)+el(x,y+h*.42,w*.64,h*.4,B2)+c(x-2.8,y-h*.36,3.2+m.kl*1.2,'#fff')+c(x+2.8,y+h*.4,1.6+m.kl*1.1,'#fff');
    if(m.bk)s+=p(`M${x-w-1} ${y+h*.4}Q${x} ${y+h*1.55} ${x+w+1} ${y+h*.4}Q${x} ${y+h*.85} ${x-w-1} ${y+h*.4}Z`,B5,`stroke="${B4}" stroke-width="1.6"`);
    let yl=y-h+.5;if(m.lid>.02){yl=y-h-3+m.lid*(2*h+2);s+=p(`M${X-16} ${y-h-6}H${X+16}V${yl+1}Q${X} ${yl-3} ${X-16} ${yl+1}Z`,P4)}
    s+=ln(`M${X-11} ${yl+4}Q${X} ${yl-4} ${X+11} ${yl+4}`,N,4.2)}
   if(m.kt)s+=ln(`M${X-8} ${Y+17}Q${X} ${Y+21} ${X+8} ${Y+17}`,P2,3.2)}
  const y=-551-(m.bu>1.2?4:0),D=`M${X-q*12} ${y+m.ai}Q${X} ${y-5+(m.ai+m.ao)*.35} ${X+q*13} ${y+m.ao}`;al+=ln(D,P4,9.5)+ln(D,N,5.4);
  if(m.am>.6)s+=ln(`M${X+q*2} ${Y+8}Q${X+q*7} ${Y+26} ${X+q*4} ${Y+48}`,N,11)+ln(`M${X+q*2} ${Y+8}Q${X+q*7} ${Y+26} ${X+q*4} ${Y+48}`,B5,6.5);
  else if(m.am>.02&&q>0){const k=((TT/1.7)+(o.ph||0))%1;s+=p('M0 -9Q8.5 5 0 11Q-8.5 5 0 -9Z',B5,`stroke="${N}" stroke-width="2.6" transform="translate(${X+5} ${Y+16+26*k}) scale(.95)"`)}}
 s+=ln(`M${-3+dx*1.3} -507q4 3 7 0`,N,3.4);
 const x=dx,y=-486,w=m.mw*1.25;
 if(m.mo>.08){const h=16*m.mo;s+=ol(m.mc>.2?`M${x-w} ${y-5}Q${x} ${y-1} ${x+w} ${y-5}Q${x+w*.8} ${y+h} ${x} ${y+h}Q${x-w*.8} ${y+h} ${x-w} ${y-5}Z`:m.mc<-.2?`M${x-w} ${y+h*.55}Q${x-w*.8} ${y-h*.5} ${x} ${y-h*.5}Q${x+w*.8} ${y-h*.5} ${x+w} ${y+h*.55}Q${x} ${y+h*.2} ${x-w} ${y+h*.55}Z`:`M${x} ${y-h*.55}a${w} ${h*.62} 0 1 0 .1 0Z`,P1,3.6)+(m.gigi&&m.mc>.2?p(`M${x-w*.86} ${y-3}Q${x} ${y} ${x+w*.86} ${y-3}L${x+w*.76} ${y+1.6}Q${x} ${y+4.6} ${x-w*.76} ${y+1.6}Z`,'#fff'):'')}
 else if(m.gg>.5)s+=ln(`M${x-12} ${y+1}l6 -5l6 5l6 -5l6 5`,N,4);
 else s+=ln(`M${x-w} ${y-3*m.mc}Q${x} ${y+7*m.mc} ${x+w} ${y-3*m.mc}`,N,4.2);
 s+=warp(H[2](),(x,y)=>[x,Math.abs(x)<64&&y>-590&&y<-535?y-(H==RD.r?10:16):y])+al;
 if(m.kr)s+=p('M0 -14Q12 6 0 14Q-12 6 0 -14Z',B5,`stroke="${N}" stroke-width="3.2" transform="translate(52 -556)"`);
 if(m.kl>.8)s+=[[-104,-590,14],[-90,-622,8],[108,-634,9]].map(([x,y,r])=>p(`M${x} ${y-r}Q${x} ${y} ${x+r} ${y}Q${x} ${y} ${x} ${y+r}Q${x} ${y} ${x-r} ${y}Q${x} ${y} ${x} ${y-r}Z`,Y1,`stroke="${N}" stroke-width="2.5" stroke-linejoin="round"`)).join('');
 if(m.nf)s+=ln('M22 -478q12 3 20 10M18 -470q8 4 13 10',B4,4.5);
 return rot(s,(o.nod||0)+1.4*sin(TT*1.3+(o.ph||0)),0,-460)};

headR=kepH;

// ===== URUTAN GERAK =====
// babak({who,x,y,z,f}, [[detik,{pose & mood}], ...]): badan dan wajah bergerak mulus dari satu keadaan ke keadaan berikutnya.
const _ps={K:[[5,3,0],[-5,-5,0]],A:[4,14],B:[-6,4],lean:0,nod:0,naik:0,wind:3,x:0,y:0,dx:0,rk:.42},cmp=(a,b,k)=>Array.isArray(a)?a.map((v,i)=>cmp(v??0,(b[i]??0),k)):a+(b-a)*k;
const babak=(o,L,cepat=.55)=>{let i=0;while(i<L.length-1&&TT>=L[i+1][0])i++;const b={..._ps,...o,...L[i][1]},a=i?{..._ps,...o,...L[i-1][1]}:b,k=i?ss(0,1,(TT-L[i][0])/(b.lama||cepat)):1,q={...b};
 if(k<1){for(const n in _ps)if(typeof a[n]==typeof b[n])q[n]=cmp(a[n],b[n],k);q.w=MD(a.mood||'tenang',b.mood||'tenang',k);if(!!a.depan!=!!b.depan||(a.toleh||1)!=(b.toleh||1)){const s=k<.5?a:b;q.depan=s.depan;q.toleh=(s.toleh||1)*Math.max(.55,Math.abs(1-2*k));if(s.depan)q.dx=(q.dx||0)+(k<.5?-14*k:-14*(1-k))}}
 // lompatan melengkung dan ancang-ancang
 if(b.loncat)q.naik=b.loncat*Math.max(0,sin(Math.PI*cl((TT-L[i][0])/(b.udara||.75))));
 return o.lutut?fig({...q,pose:'knees',nod:-(q.nod||0)}):figH(q)};
// siklus kaki: jalan, lari, melawan angin. o.laju = langkah per detik
const siklus=(o,m)=>{const w=TT*(o.laju||m.laju)*Math.PI+(o.ph||0),q=j=>{const p=w+j*Math.PI,a=m.paha*sin(p)+(m.maju||0);return[a,a-m.betis*Math.max(0,cos(p))-(m.tekuk||0),Math.max(0,cos(p))*22]};
 return figH({wind:m.wind,mood:m.mood,lean:m.lean,nod:m.nod||0,naik:m.naik*Math.abs(sin(w)),A:[(m.A?m.A[0]:0)-m.lengan*sin(w),(m.A?m.A[1]:m.siku)-m.lengan*sin(w)],B:[m.lengan*sin(w),m.siku+m.lengan*sin(w)],...o,K:[q(0),q(1)]})};
const jalan=o=>siklus(o,{laju:1.7,paha:24,betis:34,lengan:20,siku:14,lean:3,naik:4,wind:6,mood:'tenang'});
const lari=o=>siklus(o,{laju:2.9,paha:40,betis:72,lengan:44,siku:70,lean:11,naik:26,wind:13,mood:'bahagia'});
const lawanAngin=o=>siklus(o,{laju:1.1,paha:26,betis:40,lengan:8,siku:30,A:[74,172],lean:16,nod:6,naik:3,wind:20,mood:'cemas'});
// gerak siap pakai: gerak('lompat',{who:'e',x:960,y:990,z:1,f:1,mulai:.5}). mulai = detik gerakan dimulai, tempo 1 = biasa, 1.5 = lebih cepat
const GERAK={
 lompat:[[0,{mood:'senyum'}],[0,{K:[[58,-46],[46,-54]],A:[-34,-10],B:[-52,-24],lean:20,nod:-8,mood:'tekad',lama:.35}],[.42,{K:[[64,-34,20],[-20,-84,50]],A:[128,158],B:[-128,-158],loncat:130,udara:.8,lean:-2,nod:-8,mood:'tertawa',depan:1,lama:.22}],[1.22,{K:[[40,-30],[-6,-46]],A:[120,150],B:[-120,-150],mood:'tertawa',depan:1,lama:.12}],[1.42,{K:[[16,-4],[-14,-22]],A:[142,166],B:[-142,-166],mood:'bahagia',depan:1,lama:.35}]],
 lutut:[[0,{A:[36,196],B:[-12,-2],lean:-4,mood:'kaget'}],[.9,{K:[[46,-34],[4,-70,50]],A:[34,60],B:[-30,-6],lean:16,nod:10,mood:'sedih',wind:6,lama:.6}],[1.6,{K:[[10,-88,88],[-2,-90,88]],A:[50,90],B:[56,96],lean:14,nod:14,mood:'sedih',rk:.35,lama:.45}],[2.3,{K:[[10,-88,88],[-2,-90,88]],A:[84,208],B:[92,212],lean:20,nod:16,mood:'tersedu',rk:.35,guncang:1,lama:.6}]],
 toleh:[[0,{K:[[12,4],[-14,-22,8]],A:[2,14],B:[4,14],nod:8,mood:'kecewa'}],[.8,{K:[[10,4],[-12,-18,4]],A:[2,14],B:[4,14],depan:1,dx:-8,mood:'sedih',lama:.4}],[1.5,{K:[[12,4],[-12,-14]],A:[-30,-52],B:[8,14],lean:-4,toleh:-1,mood:'haru',lama:.45}]],
 seka:[[0,{K:[[3,0],[-3,-1]],A:[6,16],B:[-6,-16],nod:4,depan:1,mood:'tersedu'}],[1.2,{K:[[3,0],[-3,-1]],A:[130,225],B:[-6,-16],nod:-6,depan:1,mood:'haru',lama:.6}],[2.5,{K:[[5,0],[-5,-1]],A:[46,232],B:[-46,128],nod:4,depan:1,mood:'senyum',lama:.7}]],
 langit:[[0,{K:[[3,0],[-4,-4]],A:[40,132],B:[36,128],nod:14,lean:4,mood:'damai'}],[1,{K:[[3,0],[-4,-4]],A:[70,140],B:[60,130],nod:-4,mood:'rindu',lama:.9}],[2,{K:[[4,0],[-8,-14]],A:[124,160],B:[140,172],nod:-16,lean:-6,mood:'lega',wind:9,lama:1}]],
 bangkit:[[0,{A:[70,64],B:[76,66],nod:24,mood:'tersedu'}],[1.4,{A:[70,64],B:[76,66],nod:8,mood:'lelah',lama:.9}],[2.6,{A:[70,64],B:[76,66],nod:-14,mood:'bahagia',lama:.8}]],
};
const gerak=(n,o={})=>{const G=GERAK[n];if(!G)throw Error('gerak tidak ada: '+n+'. Yang ada: '+Object.keys(GERAK).join(', ')+', peluk (berpelukan)');const m=o.mulai??.4,t=o.tempo||1;return babak({...o,lutut:n=='bangkit'},G.map(([d,p],i)=>[i?m+d/t:-9,{...p,lama:p.lama?p.lama/t:undefined}]))};
// dua tokoh: a berlari dari kiri lalu memeluk b. gerakan sampai di detik "temu"
const berpelukan=(a,b,x,y,z=1,{temu=1.6,jarak=620,mood=['haru','senyum']}={})=>{const X=x-94*z,k=TT/temu;const B=babak({who:b,x:x+94*z,y,z},[[-9,{mood:'tenang'}],[temu*.35,{A:[76,96],B:[60,80],mood:'kaget'}],[temu,{K:[[8,4],[-6,-10]],A:[66,104],B:[50,96],lean:2,nod:4,mood:mood[0],lama:.4}]]);
 return B+(k<1?lari({who:a,x:X-jarak*z*(1-k),y,z,f:1}):babak({who:a,x:X,y,z,f:1},[[-9,{K:[[30,0],[-20,-60,30]],A:[80,104],B:[80,104],lean:8,mood:'bahagia'}],[temu,{K:[[6,0],[-14,-40,30]],A:[84,112],B:[92,120],lean:3,nod:-4,mood:mood[1],wind:6,lama:.35}]]))};
