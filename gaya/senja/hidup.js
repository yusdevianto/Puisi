// EKSPRESI & GERAK tambahan gaya SENJA, dipakai puisi baru (12 ke atas). Dimuat setelah latar.js; puisi 08-11 tidak memuatnya.
// Panduan: panduan/ekspresi-gerak.md
// [mata, alis, mulut, pipi, hiasan]
Object.assign(RAUT_BARU,{tertawa:['gembira','naik','lebar',1,''],tersedu:['banjir','pilu','ratap',1,''],menahan:['basah','pilu','gigit',.85,''],takut:['bulat','pilu','gemetar',.25,'keringat'],geram:['tajam','marah','katup',.95,''],sayang:['teduh','lega','manis',1,'']});
const BARU6={tertawa:1,tersedu:1,menahan:1,takut:1,geram:1,sayang:1},mukaD0=mukaDBaru,mukaS0=mukaSBaru,G0={goyang:.1,tepi:0},GD={cara:'dalam',goyang:0,tepi:0};
const deras=(L,s,w)=>{L.garis(kur(s,0),w+1.6,'#6f9cc0',{op:.85,goyang:.3,lancip:0});L.garis(kur(s,0),w,'#e6f4ff',{goyang:.3,lancip:0})};
mukaDBaru=function(L,r,cowok){if(!BARU6[r])return mukaD0(L,r,cowok);const[m,a,u,pipi,fx]=RAUT_BARU[r],Y=-54;
 const F=kur('-41,-68 -41,-48 -37,-30 -24,-14 0,-6 24,-14 37,-30 41,-48 41,-68 30,-98 0,-106 -30,-98');for(const s of[-1,1])L.isi(bulat(s*42,-50,6.5,10),'#f3b896','#e79c80',[s*36,-50,s*48,-44],1.5);
 L.isi(F,KULIT,'#fcdcb0',[-20,-80,20,-20],1.8,T1,{ragam:.12,tepi:.1});L.cat(kur('-40,-90 40,-90 40,-70 20,-64 -20,-64 -40,-70'),'#e3a183',{cara:'dalam',op:.55,buram:3,tepi:0});
 for(const s of[-1,1]){const x=s*17;L.cat(bulat(s*26,-35,10.5,6.4),'#ee8366',{cara:'dalam',op:pipi*.85,buram:2.4,tepi:0});
  const AL={naik:[[-7,-3],[0,-7],[7,-4]],pilu:[[-7.5,-6.6],[0,-3],[8.5,3]],marah:[[-9,4.6],[0,-.4],[8,-4.4]],lega:[[-7,-1.5],[0,-4],[7,-2]]}[a];L.garis(kur(AL.map(q=>`${x+s*q[0]},${Y-14+q[1]}`).join(' '),0),cowok?2.4:1.9,T1);
  if(m=='gembira'){L.garis(kur(`${x-7.6},${Y+4.6} ${x-4},${Y-1} ${x},${Y-2.8} ${x+4},${Y-1} ${x+7.6},${Y+4.6}`,0),2.3,T1)}
  else if(m=='banjir'){L.garis(kur(`${x-7.4},${Y+1} ${x},${Y+6} ${x+7.4},${Y+1}`,0),2.2,T1);if(!cowok)for(const e of[-5,0,5])L.garis([[x+e,Y+4.6],[x+e*1.4,Y+7.6]],1,T1);deras(L,`${x+s*1},${Y+8} ${x+s*4},${Y+19} ${x+s*4.4},${Y+30} ${x+s*2},${Y+41}`,3.6)}
  else{const by=m=='bulat',tj=m=='tajam',td=m=='teduh',bs=m=='basah';
   if(by){const P=bulat(x,Y+3,7.4,8.6);L.cat(P,'#fffaf0',G0);L.garisT(P,1.7,T1);L.cat(bulat(x,Y+3.4,2.7,3.5),'#3a2220',G0);L.cat(bulat(x-1,Y+2.2,.9,1.1),'#fffaf0',GD)}
   else{L.cat(bulat(x,Y+3.4,4.4,tj?5.4:td?5.4:6.9),'#3a2220',{ke:'#6f4030',arah:[x,Y-2,x,Y+9],goyang:.1,tepi:0});L.cat(bulat(x-1.4,Y+(td?2:.4),1.7,2),'#fffaf0',GD);L.cat(bulat(x+1.5,Y+6,1,1.2),'#fbe3cf',GD);
    if(tj){L.garis(kur(`${x-s*7.4},${Y+1} ${x},${Y-1.6} ${x+s*7.4},${Y-3}`,0),2.4,T1)}else if(td)L.garis(kur(`${x-7},${Y+1} ${x},${Y-2.4} ${x+7},${Y+1}`,0),2.1,T1);else L.garis(kur(`${x-7},${Y-.6} ${x},${Y-5.6} ${x+7},${Y-.6}`,0),2,T1);if(!cowok&&!tj)L.garis([[x+s*6.4,Y-(td?0:1.2)],[x+s*9.6,Y-(td?2:4)]],1.3,T1);
    if(bs){L.garis(kur(`${x-6},${Y+8.8} ${x},${Y+11} ${x+6},${Y+8.8}`,0),3,'#8aaec8',{op:.9});L.garis(kur(`${x-5.6},${Y+8.6} ${x},${Y+10.6} ${x+5.6},${Y+8.6}`,0),2,'#eef8ff');}}}}
 L.garis(kur('-1.6,-37 1.4,-35 3,-37.4',0),1.2,T1,{op:.8});
 if(u=='lebar'){const P=kur('!-10.5,-29 0,-27 !10.5,-29 8,-18.6 0,-14.4 -8,-18.6');L.cat(P,'#93343a',{goyang:.1});L.cat(kur('-5.5,-18.6 0,-20.6 5.5,-18.6 0,-15.4'),'#ee8f7c',{cara:'dalam',tepi:0});L.cat(kur('!-9.4,-28.6 0,-26.8 !9.4,-28.6 8.4,-25.6 0,-24 -8.4,-25.6'),'#fffaf0',{cara:'dalam',tepi:0});L.garisT(P,1.6,T1)}
 else if(u=='ratap'){const P=kur('!-8.5,-16.4 -6,-24 0,-26.4 6,-24 !8.5,-16.4 0,-18.6');L.cat(P,'#93343a',{goyang:.1});L.garisT(P,1.6,T1);L.garis(kur('-3.4,-13 0,-12 3.4,-13',0),1.1,T1,{op:.6})}
 else if(u=='gigit'){L.garis(kur('-7,-20 -3.4,-23.6 0,-21.8 3.4,-23.6 7,-20',0),1.9,T1);L.garis(kur('-3.4,-17.4 0,-16.4 3.4,-17.4',0),1.2,T1,{op:.7})}
 else if(u=='gemetar'){L.garis([[-8,-20.4],[-5,-23.4],[-2,-20.6],[1,-23.4],[4,-20.6],[7.4,-23]],1.8,T1)}
 else if(u=='katup'){L.garis(kur('-7.6,-19.6 -3,-23 3,-23 7.6,-19.6',0),2.2,T1);L.garis([[-3,-17.6],[3,-17.6]],1.1,T1,{op:.6})}
 else L.garis(kur('-7.4,-26 -3,-22.4 0,-21.6 3,-22.4 7.4,-26',0),1.9,T1);
 if(fx=='keringat')L.isi(kur('!33,-74 37,-62 33,-57 29,-62'),'#d8ecff','#7fa8d4',[31,-72,36,-60],1.2,'#3a5388')};
mukaSBaru=function(L,r){if(!BARU6[r])return mukaS0(L,r);const[m,a,u,pipi,fx]=RAUT_BARU[r];
 L.garis(kur({naik:'24,-55 29.6,-59.4 35,-59',pilu:'22,-47.4 29,-54 36,-59',marah:'22.6,-57.6 29.6,-54 36.6,-49.4',lega:'24,-51 29.4,-54.8 34.8,-54'}[a],0),1.8,T1);
 if(m=='gembira')L.garis(kur('22.6,-37.6 25.4,-43 29,-44.8 34,-41.4',0),2,T1);
 else if(m=='banjir'){L.garis(kur('22.6,-41 28,-37 34,-39.4',0),2,T1);deras(L,'28.4,-36 28,-27 26.4,-17 24,-7',3)}
 else if(m=='bulat'){const P=bulat(30,-41,4.6,6.4);L.cat(P,'#fffaf0',G0);L.garisT(P,1.5,T1);L.cat(bulat(31.4,-41,1.8,2.6),T1,G0)}
 else{L.garis(kur(m=='tajam'?'23,-45 28,-44.4 34.4,-42.6':'23.6,-40.6 27,-45 33,-48',0),1.8,T1);L.cat(kur('28.6,-44 31.6,-45 32.6,-40 31.4,-35.2 28.8,-36.6'),T1,{goyang:0,tepi:0});L.cat(bulat(30.9,-42,1,1.4),'#fffaf0',GD);if(m=='basah')L.garis(kur('26,-34.8 30,-33.4 34,-34.8',0),2,'#cfe6f6')}
 if(u=='lebar'||u=='ratap'){const P=u=='lebar'?kur('!28,-23 34,-21 !40.6,-21.4 38,-12.6 33,-11.4'):kur('!30,-11.6 32,-18 !39,-19.6 38.6,-12 34,-13');L.cat(P,'#93343a',{goyang:.1});if(u=='lebar')L.garis(kur('29.6,-21.6 34.6,-19.8 39.6,-20.2',0),2,'#fffaf0',GD);L.garisT(P,1.4,T1)}
 else L.garis(kur({gigit:'30.4,-15.6 33,-18.4 35.4,-16.6 38.6,-18',gemetar:'30,-16 32,-18.4 34,-16 36,-18.4 38.6,-16.6',katup:'30.4,-14.6 34,-17.6 38.8,-17',manis:'29.4,-21 33.4,-16.4 39.4,-18.8'}[u],0),1.8,T1);
 L.cat(bulat(25,-29,10,6),'#ee8366',{cara:'dalam',op:pipi*.85,buram:2.4,tepi:0});if(fx=='keringat')L.isi(kur('!18,-56 21,-47 18,-43 15,-47'),'#d8ecff','#7fa8d4',[16,-54,20,-44],1.1,'#3a5388')};
// Alis digambar lagi di atas poni supaya emosi selalu terbaca (depan). Hanya untuk ekspresi upgrade.
let _alis=null;const mD1=mukaDBaru,r90=rambut9,rok0=rok;
mukaDBaru=function(L,r,cw){mD1(L,r,cw);const a=RAUT_BARU[r][1],T={biasa:[[-7,-1],[0,-3.4],[7,-1]],sedih:[[-7,-4.6],[0,-2.4],[8,2.2]],naik:[[-7,-3.5],[0,-7],[7,-3.5]],cemas:[[-8,-2],[0,-5],[8,2.6]],lega:[[-7,-1.5],[0,-4],[7,-2.2]],tekad:[[-8,1.8],[0,-2.4],[7,-3.6]],pilu:[[-7.5,-6.6],[0,-3],[8.5,3]],marah:[[-9,4.6],[0,-.4],[8,-4.4]]}[a];_alis=T&&(()=>{for(const s of[-1,1]){const P=kur(T.map(q=>`${s*17+s*q[0]},${-68+q[1]}`).join(' '),0);L.garis(P,cw?2.4:1.9,T1)}})};
rambut9=function(L,W,kp,bl){if(!bl&&kp=='depan'){const q0=L.q;L.q=function(p){const[x,y]=p,t=v=>Math.max(0,Math.min(1,v)),k=t((44-Math.abs(x))/7)*t((y+97)/14)*t((-46-y)/8)*(W.rb=='bob'?1:t((14-x)/22));return q0.call(L,[x,y-13*k])};r90(L,W,kp,bl);delete L.q}else r90(L,W,kp,bl);if(!bl&&kp=='depan'&&_alis){_alis();_alis=null}};
// rok pendek (rokP < .28, saat berlutut): bagian pahanya yang dipendekkan, supaya tepi bawah rok tidak kusut
rok=function(L,hx,hy,K,W,w,o){const p=W.rokP;if(p==null)return rok0(L,hx,hy,W.rokK||K,W,w,o);const q=Math.max(.28,p);return rok0(L,hx,hy,W.rokK||K,{...W,lk:[W.lk[0]-W.lk[1]*(q-p),W.lk[1]]},w,{...o,pj:q})};

// ===== PILIHAN BARU orang(): rokK/rokP (arah rok), depanTangan (tangan di atas wajah), hip otomatis (kaki menapak) =====
const orang0=orang;let _nk=0;const _tk={};
orang=function(o){let q=o;if(o.rokK){const k=(o.siapa||'dia')+JSON.stringify([o.rokK,o.rokP]);if(!_tk[k]){_tk[k]='_'+(_nk++);TOKOH[_tk[k]]={...TOKOH[o.siapa||'dia'],rokK:o.rokK,rokP:o.rokP}}q={...o,siapa:_tk[k]}}
 const E=orang0(q);if(!o.depanTangan)return E;const F=[...E.filter(z=>z.n!='l1'),...E.filter(z=>z.n=='l1')];F.tg=E.tg;F.tj=E.tj;F.lh=E.lh;return F};
const hipOto=(W,K)=>-Math.max(...K.map(([a,b])=>Math.max(W.lk[0]*cosd(a)+(W.lk[1]-10)*cosd(b)+20,W.lk[0]*cosd(a)+12)));
// ===== URUTAN GERAK =====
// babak({siapa,x,...}, [[detik,{pose,raut}], ...]): tiap pergantian dilukis dengan gambar antara, lalu diputar berurutan.
// halus = banyak gambar antara; lama = detik peralihan. Semua lapisan cat air tetap disimpan, jadi hanya dilukis sekali.
const _cp=(a,b,k)=>Array.isArray(a)?a.map((v,i)=>_cp(v??0,b[i]??0,k)):a+(b-a)*k,_hl=k=>k*k*(3-2*k);
const isiPose=(o,p)=>{const W=TOKOH[o.siapa||'dia'],P=POSE[p.pose||o.pose||'berdiri'],q={A:[4,14],B:[-8,4],lean:P.lean||0,nod:0,y:716,raut:'tenang',...o,...p};q.K=(q.K||P.K).map(k=>[k[0],k[1],k[2]||0]);q.hip=p.hip??o.hip??P.hip??hipOto(W,q.K);return q};
const jendelaWaktu=(E,a,b)=>E.map(z=>({...z,ada:t=>t>=a&&t<b}));
const babak=(o,L,{halus=7}={})=>{const Q=L.map(([,p])=>isiPose(o,p)),out=[];let ak=null;
 const pas=(q,a,b)=>{const E=orang({...q,kedip:0,f:o.f??o.x*.01});out.push(...jendelaWaktu(E,a,b));ak=E};
 Q.forEach((q,i)=>{const t0=i?L[i][0]:-99,t1=i<Q.length-1?L[i+1][0]:1e9;let m=t0;
  if(i){const a=Q[i-1],beda=(a.v||'sisi')!=(q.v||'sisi')||(a.hadap||1)!=(q.hadap||1)||(a.kepala||'')!=(q.kepala||''),d=q.lama||.5;if(!beda){const n=q.halus||halus;for(let j=1;j<n;j++){const k=_hl(j/n),r={...q};for(const s of['A','B','K','lean','nod','hip','x','y'])if(a[s]!=null&&q[s]!=null)r[s]=_cp(a[s],q[s],k);if(a.rokK&&q.rokK){r.rokK=_cp(a.rokK,q.rokK,k);r.rokP=_cp(a.rokP??.42,q.rokP??.42,k)}r.raut=k<.5?a.raut:q.raut;r.depanTangan=a.depanTangan||q.depanTangan;pas(r,t0+d*(j-1)/n,t0+d*j/n);m=t0+d*j/n}}}
  pas(q,m,t1)});out.tg=ak.tg;out.tj=ak.tj;out.lh=ak.lh;return out};
// wajah berubah di tempat: rautUbah({siapa,x,v:'depan'}, [[0,'tenang'],[1.5,'menahan'],[3,'tersedu']])
const rautUbah=(o,L)=>babak(o,L.map(([t,r])=>[t,{raut:r,lama:.24}]),{halus:4});
// siklus kaki bergambar 8: jalan, lari, melawan angin. laju = langkah per detik
const siklus=(o,m)=>{const n=8,T=2/(o.laju||m.laju),W=TOKOH[o.siapa||'dia'],out=[];for(let i=0;i<n;i++){const w=i/n*2*Math.PI,q=j=>{const p=w+j*Math.PI,a=m.paha*Math.sin(p)+(m.maju||0),c=Math.max(0,Math.cos(p));return[a,a-m.betis*c-4,-c*30]},K=[q(0),q(1)],s=m.lengan*Math.sin(w),rr=m.paha*.5;
  const E=orang({raut:m.raut,lean:m.lean,nod:m.nod||0,ss:1.45,A:m.A||[-s,m.siku-s],B:[s,m.siku+s],...(W.cw?{}:{rokK:[[rr+4,rr*.3],[-rr,-rr*.9]],rokP:.36}),hip:hipOto(W,K)-(m.naik||0)*Math.abs(Math.sin(w)),...o,K,f:o.f??(o.x||672)*.01});out.push(...E.map(z=>({...z,ada:t=>Math.floor((((t/T)%1)+1)%1*n)==i})))}return out};
const jalan=o=>siklus(o,{laju:1.7,paha:24,betis:34,lengan:20,siku:12,lean:3,naik:2,raut:'tenang'});
const lari=o=>siklus(o,{laju:2.9,paha:42,betis:66,lengan:40,siku:62,lean:12,naik:16,raut:'tertawa'});
const lawanAngin=o=>siklus(o,{laju:1.1,paha:26,betis:38,lengan:10,siku:26,A:[72,166],lean:17,nod:8,raut:'cemas'});
// geser semua lapisan tokoh: pindah(lari({...}), t=>[x,y])
const pindah=(E,g)=>E.map(z=>z.f?{...z,f:t=>`<g transform="${ges_(...g(t))}">${z.f(t)}</g>`}:{...z,gerak:t=>ges_(...g(t))+' '+(z.gerak?z.gerak(t):'')});
const RS={rokK:[[3,0],[-4,-3]],rokP:.42};
const GERAK={
 lutut:[[0,{...RS,A:[34,168],B:[-10,2],raut:'takut',lean:-3}],[.9,{K:[[50,-38],[2,-74,-50]],rokK:[[44,8],[2,-8]],rokP:.12,lean:14,nod:12,A:[34,56],B:[-26,-4],raut:'menahan',lama:.6}],[1.7,{K:[[6,-86,-80],[-2,-88,-80]],rokK:[[7,7],[-5,-5]],rokP:.02,lean:20,nod:20,A:[74,196],B:[84,204],raut:'tersedu',lama:.7}]],
 toleh:[[0,{v:'belakang',A:[6,10],B:[6,10]}],[1,{v:'belakang',kepala:'sisi',hadap:-1,raut:'rindu',A:[6,10],B:[6,10]}],[2.2,{v:'depan',hadap:-1,raut:'menahan',A:[8,14],B:[8,14],nod:3}],[2.7,{v:'depan',hadap:-1,raut:'menahan',A:[8,14],B:[34,58],nod:3,lama:.6}]],
 seka:[[0,{v:'depan',raut:'tersedu',nod:5,A:[4,8],B:[4,8]}],[1.2,{v:'depan',raut:'menahan',nod:-3,A:[115,-130],B:[4,8],depanTangan:1,lama:.6}],[2.5,{v:'depan',raut:'sayang',nod:4,A:[34,-118],B:[34,-118],lama:.7}]],
 langit:[[0,{A:[34,122],B:[30,116],nod:16,lean:4,raut:'pejam'}],[1,{A:[66,130],B:[56,120],nod:-4,raut:'harap',lama:.9}],[2,{A:[126,158],B:[142,170],nod:-16,lean:-6,raut:'takjub',lama:1}]],
 bangkit:[[0,{pose:'peluklutut',A:[72,58],B:[78,62],nod:26,raut:'tersedu'}],[1.4,{pose:'peluklutut',A:[72,58],B:[78,62],nod:8,raut:'lelah',lama:.9}],[2.6,{pose:'peluklutut',A:[70,56],B:[76,60],nod:-14,lean:6,raut:'takjub',lama:.8}]],
 lompat:[[0,{...RS,raut:'senyum'}],[0,{K:[[52,-40],[44,-46]],rokK:[[36,6],[26,0]],rokP:.3,A:[-30,-8],B:[-44,-20],lean:20,nod:-6,raut:'tekad',lama:.35,halus:4}],[.42,{K:[[40,-20],[-16,-60,-40]],rokK:[[24,8],[-10,-20]],rokP:.36,naik:90,A:[140,165],B:[128,156],nod:-10,lean:-3,raut:'tertawa',lama:.3,halus:5}],[.95,{K:[[34,-26],[20,-34]],rokK:[[24,4],[12,-6]],rokP:.36,naik:0,A:[120,150],B:[110,140],lean:4,raut:'tertawa',lama:.26,halus:5}],[1.3,{...RS,K:[[8,2],[-10,-14]],A:[142,166],B:[130,158],nod:-6,raut:'tertawa',lama:.35,halus:4}]],
};
const gerak=(n,o={})=>{if(n=='putar')return putar(o);const G=GERAK[n];if(!G)throw Error('gerak tidak ada: '+n+'. Yang ada: '+Object.keys(GERAK).join(', ')+', putar');const m=o.mulai??.4,t=o.tempo||1,W=TOKOH[o.siapa||'dia'];
 return babak(o,G.map(([d,p],i)=>{const q={...p};if(W.cw){delete q.rokK;delete q.rokP}if(q.lama)q.lama/=t;if(q.naik!=null&&q.K)q.hip=hipOto(W,q.K)-q.naik;return[i?m+d/t:-9,q]}))};
// berputar: depan, samping, belakang, samping, depan; berhenti menghadap depan setelah "kali" putaran
const putar=(o={})=>{const m=o.mulai??.4,d=.2/(o.tempo||1),kali=o.kali||2,K=[[8,2],[-8,-6]],V=[{v:'depan',A:[58,70],B:[58,70],raut:'tertawa',K},{hadap:1,A:[80,96],B:[-52,-72],raut:'tertawa',nod:-6,K:[[14,4],[-14,-24,-20]]},{v:'belakang',A:[64,80],B:[64,80],K},{hadap:-1,A:[80,96],B:[-52,-72],raut:'tertawa',nod:-6,K:[[14,4],[-14,-24,-20]]}],n=4*kali;
 return V.flatMap((p,j)=>orang({...o,...p,f:o.f??(o.x||672)*.01}).map(z=>({...z,ada:t=>{const i=Math.floor((t-m)/d);return t<m||i>=n?j==0:i%4==j}})))};
// a berlari dari kiri lalu memeluk b; bertemu di detik "temu". x = titik tengah pelukan
const berpelukan=(a,b,x,o={})=>{const{temu=1.6,jarak=480,raut=['terharu','sayang'],...r}=o,s=r.s||1.1,X=x-42*s,d=r.d??.72,wa=TOKOH[a].cw,p={...r,s,d};
 const B=babak({...p,siapa:b,x:x+42*s,hadap:-1},[[-9,{raut:'tenang'}],[temu*.35,{A:[70,92],B:[56,78],raut:'kaget'}],[temu,{lean:4,nod:8,B:[30,112],A:[34,116],raut:raut[1],lama:.35}]]);
 const J=pindah(lari({...p,siapa:a,x:X}),t=>[-jarak*Math.max(0,1-t/temu),0]).map(z=>({...z,ada:(g=>t=>t<temu&&g(t))(z.ada)}));
 const P=babak({...p,siapa:a,x:X},[[-9,{K:[[30,0],[-20,-60,-30]],...(wa?{}:{rokK:[[20,4],[-12,-22]]}),lean:10,A:[74,96],B:[62,84],raut:'tertawa'}],[temu,{K:[[4,-2],[-10,-44,-30]],...(wa?{}:{rokK:[[6,0],[-10,-22]]}),lean:8,nod:-2,A:[32,108],B:[40,120],raut:raut[0],lama:.35}]]).map(z=>({...z,ada:(g=>t=>t>=temu&&g(t))(z.ada)}));
 return[...B,...J,...P]};
