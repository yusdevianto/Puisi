// Puisi 10: "Sebelum Tahun Ini Pergi" (gaya Senja).
// Semua tokoh dan adegan BARU, tidak memakai ulang adegan puisi 08/09.
// Satuan adegan 1344x756, pusat x=672. Potret hanya melihat x 462..882.
const S={};
// Tokoh baru puisi 10:
// sa = ibu/istri (rambut panjang cokelat gelap tanpa bando, kardigan sage + rok terakota)
// ba = ayah/suami (rambut pendek, kemeja krem-zaitun berkerah, celana biru tua abu)
// ka = anak perempuan (bob, sweter koral hangat, rok biru lembut)
// la = anak laki-laki (pendek, baju biru laut lembut, celana cokelat hangat)
// ot1 = ibu/orang tua perempuan (bob abu-ungu lembut, kardigan mauve)
// ot2 = ayah/orang tua laki-laki (pendek abu lembut, kemeja cokelat hangat)
// sh = sahabat (bob cokelat keemasan, sweter mustard hangat)
Object.assign(TOKOH,{
 sa:{lk:[92,96],hip:-198,bh:110,la:[58,52],lw:[13.5,12.5,10.5],baju:['#6d8c82','#a4bfa8','#3f5e56'],garis:T1,kk:'#e2a287',sz:.9,rb:'panjang',wr:['#2b222a','#5e3f38','#b88c6c'],rok:['#d89268','#f5c698','#965440'],kardigan:1},
 ba:{lk:[96,100],hip:-206,bh:116,la:[62,56],lw:[14.5,14,11.5],baju:['#c9a068','#ebd09e','#8a643c'],garis:T1,kk:'#465868',sz:.92,cw:1,rb:'pendek',wr:['#26242a','#4d403c','#9a806a'],celana:['#465868','#2e3c4c','#1e2836'],kerah:1},
 ka:{lk:[92,96],hip:-198,bh:108,la:[58,52],lw:[12.5,11.5,9.5],baju:['#d9786c','#f4b09c','#9a4648'],garis:T1,kk:'#e2a287',sz:.92,rb:'bob',wr:['#2f2228','#6b4438','#c99674'],rok:['#8ba2b8','#bfd2de','#546c88']},
 la:{lk:[96,100],hip:-204,bh:112,la:[60,54],lw:[13.5,13,11],baju:['#6a94a8','#9fc0cc','#3f6478'],garis:NV,kk:'#8a6a58',sz:.92,cw:1,rb:'pendek',wr:['#282228','#523e36','#9e7c64'],celana:['#8a6a58','#624a42','#403030']},
 ot1:{lk:[92,96],hip:-196,bh:108,la:[58,52],lw:[13,12,10],baju:['#9c7a8e','#cfb0bc','#644860'],garis:T1,kk:'#e2a287',sz:.9,rb:'bob',wr:['#6d6672','#9f94a0','#dcd4dc'],rok:['#6e5662','#9a7e8a','#483644'],kardigan:1},
 ot2:{lk:[96,100],hip:-204,bh:114,la:[60,54],lw:[14,13.5,11],baju:['#8a6a5a','#c2a08c','#5a3e38'],garis:T1,kk:'#4a4a5a',sz:.92,cw:1,rb:'pendek',wr:['#63606c','#98909c','#d8d2dc'],celana:['#4a4a5a','#343444','#222230'],kerah:1},
 sh:{lk:[92,96],hip:-198,bh:108,la:[58,52],lw:[12.5,11.5,9.5],baju:['#c99c4a','#f0cc7e','#8a642c'],garis:T1,kk:'#e2a287',sz:.9,rb:'bob',wr:['#52322c','#8f5842','#dca87e'],rok:['#6f7f6e','#a4b8a0','#465448']},
});

// Helper latar dan benda bersama
const LG=(p='senja',x=672,y=338,o={})=>[
 lap(.05,L=>{langit(L,p,x,y,o.hz||440);if(o.r!==0)matahari(L,x,y,o.r||150,...(o.w||[]))},null,1),
 o.sinar===0||o.r===0?[]:lap(.06,L=>sinarP(L,x,y,0,o.a,o.op),t=>put_(1.6*Sn(t*.45),x,y),.7),
 (o.awan||[[0,250,130,.9],[1,1110,120,.9]]).map(([i,X,Y,s,f],k)=>lap(.12+k*.02,L=>(o.gelap?awanGelap:awan)(L,i,X,Y,s,f),alir(k%2?-3.6:3.6,0,k%2?5:-5),1))
];
const DL=(p,o={})=>[lap(.25,L=>{dinding(L,o.d||{p,y:o.y||648});o.isi&&o.isi(L)})];
const O=o=>orang({s:1.12,y:712,d:.72,...o});
const Q=(siapa,x,o={})=>O({siapa,x,...o});
const TN={senja:['#b9716a','#f5b984','#a05a64'],lembayung:['#a8687a','#f0a880','#8a5a80'],malam:['#4f4c80','#8a74a0','#3f3c70'],hujan:['#6a6496','#a58fae','#524e80'],fajar:['#c77f6c','#fbd09a','#a8645f'],pagi:['#b98078','#f7cf9c','#9a6a78']};
const BK={senja:['#cb8d9b','#f8caa0'],lembayung:['#a98aae','#e6a892'],malam:['#4b4a80','#7d6c9c'],hujan:['#7a72a0','#a892ae'],fajar:['#d3a0a4','#fbd3a6'],pagi:['#a99ab8','#f6cba4']};
const RM={malam:['#6a609a','#544c84','#9a86b0'],hujan:['#7a6f9c','#5d5488','#a892b0'],fajar:['#d9a06c','#b97a58','#fae09c'],pagi:['#d9a66c','#b97f5c','#f9dc98']};
const taman=(p='senja',o={})=>[LG(p,o.x??672,o.y??320,o),lap(.32,L=>{if(o.b!==0)bukit(L,o.b||590,50,...BK[p],o.sd||3);o.jauh&&o.jauh(L)}),lap(.55,L=>{const y=o.t||620;L.titik('bidang',[-90,y,1434,850],...TN[p],o.x??672,y+20,520,1.5);rumput(L,y+12,830,o.n??80,RM[p],o.sd||3);o.isi&&o.isi(L)})];
const kota2=(p='senja',o={})=>[LG(p,o.x??672,o.y??310,o),lap(.35,L=>kota(L,{seed:o.sd||5,p:GEDUNG[p]?p:'senja',y:o.t||630,t:o.h||[100,240],nyala:o.nyala??.48})),lap(.55,L=>{ubin(L,{y:o.t||630,p:LT[p]?p:'senja'});o.isi&&o.isi(L)})];
const kamar=(p='hangat',isi,isi2,o={})=>[DL(p,{d:{p,cy:o.cy,y:o.t||648},isi}),lap(.5,L=>{kayu(L,{y:o.t||648,p:/malam|ungu|hujan|biru/.test(p)?'kayuM':'kayu'});isi2&&isi2(L)})];
const mimpi=(a='#5f5a94',b='#f0b8a0',c='#8a6fa8',o={})=>[lap(.05,L=>polos(L,a,b,c,o.x??672,o.y??380,o.r||660)),lap(.25,L=>{benih=(o.sd||5)*31;for(let i=0;i<14;i++)L.cat(bulat(acak(1400,-60),acak(800,-60),acak(72,24)),i%2?b:c,{op:.24,buram:10,tepi:.1})})];
const ga=(L,s,w,c,k=T1)=>{const P=typeof s=='string'?kur(s,0):s;L.garis(P,w+3.2,k,{lancip:0});L.garis(P,w,c,{lancip:0})};
const pg=(e,fn,o={})=>{const[x,y]=o.kiri?e.tj:e.tg;return lap(o.d||.72,L=>L.di(x+(o.dx||0),y+(o.dy||0),o.s||1,o.r||0,0,fn),naik(.5,2.0,x*.01),1.4)};
const gerakE=(E,f)=>E.flat(9).map(z=>({...z,gerak:t=>f(t)+' '+(z.gerak?z.gerak(t):'')}));
const pudarE=(E,f)=>E.map(z=>({...z,op:f}));
const bintangK=(L,n=46,s=8,maxY=410)=>{benih=s;for(let i=0;i<n;i++)L.cat(bulat(acak(1400,-60),acak(maxY,-60),acak(2.8,1)),'#fff6d8',{tepi:0,buram:.5})};
const lampion=(L,x,y,s=1,c=['#ffd58a','#f3966a'])=>L.di(x,y,s,0,0,L=>{L.cat(bulat(0,0,34,40),'#ffe4a2',{op:.38,buram:10,tepi:0});L.isi(kur('!-14,-20 0,-25 !14,-20 18,0 13,18 !-13,18 -18,0'),c[0],c[1],[0,-24,0,18],1.5);L.garis([[-8,-22],[-8,18]],.9,'#a86040',{op:.5});L.garis([[8,-22],[8,18]],.9,'#a86040',{op:.5})});
const lenteraNaik=(n=10,d=.45,seed=21)=>hidup(d,t=>{const r=r7(seed);let o='';for(let i=0;i<n;i++){const v=r(22,11),x=r(1280,60)+14*Sn(t*.6+i),y=((r(760)-v*t)%780+780)%780-40,s=r(1.0,.52),op=(.5+.35*Sn(t*1.8+i)).toFixed(2);o+=`<g transform="translate(${XX(x)} ${XX(y)}) scale(${s.toFixed(2)})" opacity="${op}"><circle r="34" fill="#ffe6a0" opacity=".28"/><rect x="-13" y="-17" width="26" height="32" rx="7" fill="#ffd98a" stroke="#6b3e2c" stroke-width="1.8"/><rect x="-9" y="13" width="18" height="4" rx="2" fill="#b96d48"/></g>`}return o});
const kalender=(L,x,y,s=1,teks='31',r=0,bulan='DES')=>L.di(x,y,s,r,0,L=>{L.isi(kotak(-56,-68,112,134,.4),'#fdf3e2','#e8cec4',[-40,-60,40,60],2);L.isi(kotak(-56,-68,112,34,.4),'#c95c54','#8f3a44',[0,-68,0,-34],1.8);for(const q of[-28,28])L.isi(bulat(q,-68,7,11),'#c9d2e0','#7f8aa8',[q,-76,q,-60],1.5,NV);L.garis([[-44,-14],[44,-14]],1.1,'#9c7a78',{op:.4});L.garis([[-44,18],[44,18]],1.1,'#9c7a78',{op:.4});L.garis([[-44,44],[18,44]],1.1,'#9c7a78',{op:.4})});
const bukuT=(L,x,y,w=170,h=110,r=0)=>L.di(x,y,1,r,0,L=>{L.isi(kur(`!${-w/2},${-h/2+10} 0,${-h/2} !${w/2},${-h/2+10} !${w/2},${h/2} 0,${h/2-10} !${-w/2},${h/2}`),'#9c6454','#6a3c3e',[-w/2,0,w/2,0],2);L.isi(kur(`!${-w/2+10},${-h/2+14} 0,${-h/2+4} 0,${h/2-12} !${-w/2+10},${h/2-4}`),'#fdf5e4','#e8d2c0',[-w/2,0,0,0],1.5);L.isi(kur(`!${w/2-10},${-h/2+14} 0,${-h/2+4} 0,${h/2-12} !${w/2-10},${h/2-4}`),'#fdf5e4','#ecd8c4',[0,0,w/2,0],1.5);for(let i=0;i<4;i++){L.garis([[-w/2+22,-h/2+32+i*18],[-12,-h/2+26+i*18]],1.5,'#9a7a78',{op:.55,putus:.3});L.garis([[12,-h/2+26+i*18],[w/2-22,-h/2+32+i*18]],1.5,'#9a7a78',{op:.55,putus:.3})}});
const payung=(L,x,y,s=1,c=['#6d8fb0','#45628a'],r=0)=>L.di(x,y,s,r,0,L=>{L.garis(kur('0,-4 0,136 -10,148 -22,144',0),5.5,T1);L.garis(kur('0,-4 0,136 -10,148 -22,144',0),2.6,'#c58f6c');const P=kur('!-124,0 -116,-56 -72,-98 0,-112 72,-98 116,-56 !124,0 !84,-10 !42,2 !0,-10 !-42,2 !-84,-10');L.isi(P,c[0],c[1],[-60,-100,80,0],2.2,NV);for(const q of[-48,0,48])L.garis(kur(`0,-112 ${q*.85},-60 ${q},-4`,0),1.4,NV,{op:.55})});
const kembangApi=(x,y,r0=90,d=.2,t0=0,w='#ffd67c')=>hidup(d,t=>{const q=((t+t0)%2.8)/2.8;if(q>.92)return'';let o='';for(let i=0;i<14;i++){const a=i*Math.PI*2/14,R=r0*halus(0,.85,q);o+=`<line x1="${XX(x+R*.35*Math.cos(a))}" y1="${XX(y+R*.35*Math.sin(a))}" x2="${XX(x+R*Math.cos(a))}" y2="${XX(y+R*Math.sin(a))}" stroke="${w}" stroke-width="${(3.2*(1-q*.6)).toFixed(1)}" stroke-linecap="round" opacity="${((1-q)*.85).toFixed(2)}"/>`}return o});
const sajadah=(L,x,y,w=240,h=70,c=['#5f8c7f','#3f625a'])=>L.di(x,y,1,0,0,L=>{L.isi(kur(`!${-w*.36},${-h/2} !${w*.36},${-h/2} !${w/2},${h/2} !${-w/2},${h/2}`),c[0],c[1],[0,-h/2,0,h/2],2);L.isi(kur(`!${-w*.26},${-h/2+10} !${w*.26},${-h/2+10} !${w*.36},${h/2-12} !${-w*.36},${h/2-12}`),'#e9cf96','#c9a060',[0,-h/2,0,h/2],1.3);L.isi(kur(`!${-w*.12},${-h/2+18} 0,${-h/2+6} !${w*.12},${-h/2+18} !${w*.16},${h/2-22} !${-w*.16},${h/2-22}`),c[0],c[1],[0,-h/2,0,h/2],1.2)});
const kertasLayang=(n=7,d=.85,seed=13)=>hidup(d,t=>{const r=r7(seed);let o='';for(let i=0;i<n;i++){const x=((r(1400)+r(50,26)*t)%1500)-80,y=r(520,100)+30*Sn(t*1.4+i),a=r(40,-20)+18*Sn(t*1.8+i),s=r(1.1,.65);o+=`<g transform="translate(${XX(x)} ${XX(y)}) rotate(${a.toFixed(1)}) scale(${s.toFixed(2)})"><rect x="-24" y="-30" width="48" height="60" rx="3" fill="#fdf3e2" stroke="#6b4238" stroke-width="2"/><line x1="-15" y1="-12" x2="15" y2="-12" stroke="#9a7268" stroke-width="2"/><line x1="-15" y1="2" x2="12" y2="2" stroke="#9a7268" stroke-width="2"/><line x1="-15" y1="16" x2="6" y2="16" stroke="#9a7268" stroke-width="2"/></g>`}return o});
const mejaMakan=(L,x,y,w=460,h=130)=>{meja(L,x,y,w,h,['#b97c5e','#7f4f44']);L.isi(bulat(x,y-8,54,11),'#fdf4e6','#e0c8be',[x-40,y-12,x+40,y],1.6);L.isi(bulat(x,y-14,34,11),'#f4d38c','#c98c54',[x-20,y-22,x+20,y-8],1.3);for(const dx of[-135,135]){L.isi(bulat(x+dx,y-6,36,8),'#fdf4e6','#dcc6bc',[x+dx-20,y-10,x+dx+20,y],1.4);L.isi(bulat(x+dx,y-12,18,6),'#e8a878','#c27858',[x+dx,y-16,x+dx,y-8],1)}};
const lampuGantung=(x,y=210)=>lap(.62,L=>lampu(L,x,-90,y,90,1));
const lilin=(L,x,y,s=1)=>L.di(x,y,s,0,0,L=>{L.cat(bulat(0,-42,32,36),'#ffe59c',{op:.55,buram:10,tepi:0});L.isi(kotak(-10,-32,20,32,.3),'#fdf4e2','#e8ccb8',[-8,-30,8,0],1.5);L.isi(kur('!0,-34 -5,-44 0,-56 5,-44'),'#fff4c0','#f7b058',[0,-56,0,-34],1.2)});
const mini10=(L,x,y,s,a='sa',b,jr=26)=>{const F=(X,w,fl)=>L.di(X,y,s,0,fl,L=>{const c={sa:['#6d8c82','#d89268','#2b222a'],ba:['#c9a068','#465868','#26242a'],ka:['#d9786c','#8ba2b8','#2f2228'],la:['#6a94a8','#8a6a58','#282228'],ot1:['#9c7a8e','#6e5662','#6d6672'],ot2:['#8a6a5a','#4a4a5a','#63606c'],sh:['#c99c4a','#6f7f6e','#52322c']}[w]||['#6d8c82','#d89268','#2b222a'];const cw=w=='ba'||w=='la'||w=='ot2';if(cw){kb(L,-9,-34,8,34,[c[1],c[1]],1);kb(L,1,-34,8,34,[c[1],c[1]],1)}else L.isi(kur('!-8,-44 !8,-44 !15,-8 0,-6 !-15,-8'),c[1],c[1],[0,0,1,1],1.1);L.isi(kur('-9,-68 0,-72 9,-68 !11,-36 !-11,-36'),c[0],c[0],[0,0,1,1],1.2);L.isi(bulat(0,-86,14,15),KULIT,null,null,1.1);L.isi(kur('!-14,-80 -17,-92 -8,-104 6,-104 16,-94 !15,-84 8,-92 -6,-92'),c[2],c[2],[0,0,1,1],1.2);if(!cw)L.isi(kur('-15,-92 -20,-76 -16,-60 -9,-64 -12,-80'),c[2],c[2],[0,0,1,1],1.1);L.garis([[-4,-85],[-4,-82]],1.6,T1);L.garis([[5,-85],[5,-82]],1.6,T1);L.garis(kur('-2,-78 1,-76.6 4,-78',0),1,T1)});if(a)F(b?x-jr*s:x,a,0);if(b)F(x+jr*s,b,1)};

// ========== ADEGAN 1 - 17 ==========
Object.assign(S,{
// 1. "Malam ini… tahun yang panjang itu akhirnya sampai di ujungnya."
ujungtahun:()=>[
 LG('malam',672,210,{r:66,sinar:0,w:['#fff6dc','#e6c9c2']}),
 lap(.1,L=>bintangK(L,60,12)),
 lenteraNaik(9,.32,14),
 lap(.35,L=>kota(L,{seed:19,p:'malam',y:590,t:[100,220],nyala:.55})),
 lap(.52,L=>{L.isi(kotak(-90,584,1524,270,.3),'#6a5274','#463458',[672,584,672,850],0);kb(L,-90,520,1524,14,['#8f6a7c','#5a3e54']);for(let x=-60;x<1430;x+=78)kb(L,x,534,10,54,['#805c6e','#4d344a']);bay(L,660,726,110,.55)}),
 Q('sa',640,{y:720,v:'belakang',s:1.12,A:[14,22],B:[14,22]}),
 lap(.74,L=>kalender(L,806,494,.62,'31',10)),
 debu(18,'#ffe9b4',.9)
],
// 2. "Tidak ada yang benar-benar siap mengucapkan selamat tinggal,"
jendelamalam:()=>[
 ...kamar('malam',L=>{
  jendela(L,672,112,350,330,{p:'malam',tirai:'#9f6f8a',mt:1,seed:22});
  jamD(L,960,192,52,354,342);
  bingkai(L,370,224,110,130,L=>{mini10(L,0,50,.95,'sa','ba',24)},-3);
 },L=>bay(L,660,716,95)),
 lenteraNaik(5,.26,33),
 Q('sa',650,{y:718,s:1.14,v:'belakang',A:[34,116],B:[8,12],nod:-4}),
 lap(.75,L=>lampu(L,470,-90,145,70,1)),
 nyala(470,155,140,'#ffd994',.7,.45),
 debu(18)
],
// 3. "bahkan pada tahun yang pernah membuat kita menangis."
menangis:()=>[
 ...kamar('ungu',L=>{
  jendela(L,980,120,230,270,{p:'hujan',tirai:'#8f6a8a',seed:9});
  cahaya(L,kur('!860,120 !1095,120 !1020,660 !700,660'),.28,'#d9c4e0');
 },L=>{bay(L,664,734,128,.6)}),
 hujan(95,.3,.4),
 Q('sa',664,{y:732,pose:'peluklutut',s:1.18,raut:'nangis',nod:16,A:[68,142],B:[62,138],T:'genggam'}),
 debu(14,'#d9d0ee',.9)
],
// 4. "Di awal tahun, kita pernah berjanji akan menjadi lebih baik."
bukujanji:()=>[
 ...kamar('fajar'.replace('fajar','hangat'),L=>{
  jendela(L,960,124,250,270,{p:'pagi',tirai:'#e2a07a',mt:1,seed:7});
  cahaya(L,kur('!830,124 !1090,124 !920,648 !520,648'),.38,'#ffeaad');
 },L=>{bay(L,672,724,190);kursi(L,540,720,1.08,0)}),
 Q('sa',546,{y:722,pose:'duduk',hip:-142,raut:'senyum',nod:10,A:[48,96],T:'genggam',B:[42,90],d:.66}),
 lap(.72,L=>{meja(L,738,548,360,172);bukuT(L,712,532,140,84,-4);cangkir(L,850,548,.82,['#fdf4e6','#e0b8a8']);}),
 uap(850,516,.74,2,.45),
 debu(22,'#fff3c4',.9)
],
// 5. "Kita pernah menulis harapan dengan penuh keyakinan."
tulisharapan:()=>[
 LG('pagi',672,290,{r:145}),
 lap(.35,L=>bukit(L,570,52,...BK.pagi,8)),
 lap(.56,L=>{L.titik('bidang',[-90,600,1434,850],...TN.pagi,672,620,520,1.5);rumput(L,612,830,70,RM.pagi,4);bay(L,660,716,130)}),
 lap(.66,L=>{meja(L,672,566,420,152);bukuT(L,660,550,210,118,-2);ga(L,[[710,542],[754,484]],4,'#d9a24c');}),
 Q('sa',542,{y:718,pose:'duduk',hip:-142,raut:'bahagia',A:[50,96],T:'genggam',nod:12,d:.7}),
 lenteraNaik(6,.38,44),
 debu(22,'#fff5d0',.92)
],
// 6. "Lalu hidup datang dengan caranya sendiri,"
persimpangan:()=>[
 LG('lembayung',672,310,{r:130}),
 lap(.32,L=>bukit(L,560,64,...BK.lembayung,15)),
 lap(.52,L=>{L.titik('bidang',[-90,564,1434,850],...TN.lembayung,672,610,560,1.4);L.cat(kur('!590,850 640,660 660,564 !684,564 704,660 !754,850'),'#d9b098',{ke:'#b9867c',arah:[672,564,672,850],tepi:.3});L.cat(kur('!656,680 420,620 !220,610 !220,640 620,730'),'#c9a094',{tepi:.2});L.cat(kur('!688,680 940,620 !1160,610 !1160,640 724,730'),'#c9a094',{tepi:.2});kb(L,782,424,14,220,['#8f5f4c','#5e3e38']);L.isi(kur('!790,446 894,432 !908,452 894,472 790,478'),'#d99c6e','#a86a4c',[790,432,900,478],1.8);L.isi(kur('!786,492 692,482 !676,502 692,520 786,524'),'#b98692','#8a5c72',[680,482,786,524],1.8);bay(L,642,718,74)}),
 Q('sa',642,{y:718,v:'belakang',s:1.08,A:[12,18],B:[12,18]}),
 kelopak(10,['#e8a89a','#c98aa0','#f7cca0'],.9,1,21)
],
// 7. "mengubah rencana, menguji kesabaran,"
kertasrencana:()=>[
 LG('hujan',672,280,{r:90,gelap:1}),
 lap(.35,L=>bukit(L,590,46,...BK.hujan,17)),
 lap(.55,L=>{L.titik('bidang',[-90,614,1434,850],...TN.hujan,672,630,520,1.5);rumput(L,626,830,75,RM.hujan,9);bay(L,650,718,86)}),
 Q('ba',650,{y:718,pose:'berdiri',raut:'sedih',A:[108,154],B:[96,142],T:'buka',U:'buka',nod:-6}),
 kertasLayang(11,.8,29),
 debu(16,'#d9d2e8',.9)
],
// 8. "dan mengajarkan kita arti bertahan."
pohonteguh:()=>[
 LG('senja',672,330,{r:156}),
 lap(.32,L=>bukit(L,584,54,...BK.senja,20)),
 lap(.52,L=>{L.titik('bidang',[-90,608,1434,850],...TN.senja,672,624,520,1.5);rumput(L,620,830,75);bay(L,672,714,160,.6)}),
 lap(.62,L=>pohon(L,672,690,1.38,['#d98478','#f5c294','#9e5c78'],12)),
 Q('sa',620,{y:716,s:.96,raut:'tenang',A:[8,16]}),
 Q('ba',734,{y:716,s:.98,hadap:-1,raut:'tenang',A:[8,16]}),
 kelopak(14,['#ee9a92','#f9c4ae','#d9786c'],.92,-1,31)
],
// 9. "Ada hari-hari yang terasa begitu berat,"
langkahberat:()=>[
 LG('hujan',672,260,{r:0,gelap:1}),
 lap(.35,L=>kota(L,{seed:25,p:'hujan',y:600,t:[110,240],nyala:.28})),
 lap(.55,L=>{ubin(L,{y:600,p:'hujan'});bay(L,660,722,92)}),
 lap(.62,L=>lampuJalan(L,850,656,360,1)),
 nyala(850,296,130,'#ffe3a0',.64,.5),
 Q('ba',650,{y:722,pose:'jalan',lean:10,nod:14,raut:'sedih',A:[18,22],B:[-14,6]}),
 hujan(120,.9,.48)
],
// 10. "sampai bangun pagi saja membutuhkan keberanian."
bangunpagi:()=>[
 ...kamar('krem',L=>{
  jendela(L,960,112,260,290,{p:'pagi',tirai:'#d9a080',mt:1,seed:14});
  cahaya(L,kur('!830,112 !1090,112 !960,648 !520,648'),.4,'#fff0b8');
 },L=>bay(L,660,730,180,.48)),
 lap(.58,L=>ranjang(L,672,732,490,'#9ab0a8','#6a8286')),
 Q('sa',610,{y:756,pose:'duduk',hip:-118,tanpaKaki:1,raut:'sedih',nod:16,lean:8,A:[28,74],B:[20,68],d:.68}),
 lap(.72,L=>L.isi(kur('!546,642 630,628 760,636 !916,650 !916,712 !546,716'),'#9ab0a8','#6a8286',[700,630,700,716],1.8)),
 debu(24,'#fff3c4',.9)
],
// 11. "Ada malam-malam yang begitu sunyi,"
malamsunyi:()=>[
 LG('malam',672,180,{r:56,sinar:0,w:['#fff8e0','#d9c4d2']}),
 lap(.1,L=>bintangK(L,68,21)),
 lap(.35,L=>kota(L,{seed:33,p:'malam',y:606,t:[100,250],nyala:.18})),
 lap(.55,L=>{ubin(L,{y:606,p:'malam'});lampuJalan(L,500,684,380,1);bangku(L,672,704,280,['#8a6a78','#544058']);bay(L,672,724,110)}),
 nyala(500,304,135,'#ffd994',.58,.46),
 Q('sa',672,{y:718,pose:'duduk',hip:-142,raut:'sedih',nod:14,A:[36,92],B:[30,86],d:.7}),
 debu(16,'#e8e2ff',.88)
],
// 12. 'sampai kita bertanya dalam hati, "Sampai kapan harus sekuat ini?"'
bertanyahati:()=>[
 ...kamar('malam',L=>{
  jendela(L,672,110,320,310,{p:'malam',tirai:'#7d6490',mt:1,seed:31});
  jamD(L,370,210,48,60,120);
 },L=>bay(L,672,724,96)),
 Q('sa',672,{y:718,v:'depan',s:1.2,raut:'sedih',nod:10,A:[12,-104],B:[12,-104],T:'lepas',U:'lepas'}),
 nyala(672,494,130,'#ffd99c',.74,.45),
 debu(20,'#e8dcff',.9)
],
// 13. "Namun lihatlah… kita masih di sini."
lihatlah:()=>[
 LG('fajar',672,300,{r:168,w:['#fffbe6','#ffe2a6']}),
 lap(.3,L=>bukit(L,584,54,...BK.fajar,22)),
 lap(.52,L=>{L.titik('bidang',[-90,606,1434,850],...TN.fajar,672,626,560,1.5);rumput(L,620,830,85,RM.fajar,12);bay(L,672,718,140,.5)}),
 Q('sa',618,{y:716,v:'belakang',s:1.08,A:[22,12],B:[22,12]}),
 Q('ba',726,{y:716,v:'belakang',s:1.1,A:[22,12],B:[22,12]}),
 burung(7,.28,5,260,175,28),
 debu(26,'#fff4cc',.92)
],
// 14. "Masih bernapas."
bernapas:()=>[
 ...mimpi('#8c7fa8','#f8cda8','#c99ca8',{y:350}),
 Q('sa',672,{y:1060,s:1.88,v:'depan',raut:'damai',A:[10,-102],B:[10,-102],nod:-4}),
 nyala(672,560,180,'#ffebc0',.75,.52),
 debu(26,'#fff4d0',.9)
],
// 15. "Masih diberi kesempatan membuka mata,"
bukamata:()=>[
 ...kamar('krem',L=>{
  jendela(L,672,102,380,320,{p:'pagi',tirai:'#f0b880',mt:1,seed:27});
  cahaya(L,kur('!482,102 !862,102 !1040,680 !320,680'),.48,'#fff0b8');
 },L=>bay(L,672,724,105,.45)),
 Q('sa',672,{y:722,s:1.16,raut:'senyum',nod:-8,A:[68,128],B:[60,120],T:'buka',U:'buka'}),
 burung(11,.26,4,520,210,18),
 debu(28,'#fff6d4',.92)
],
// 16. "melihat orang-orang yang kita sayangi,"
orangdisayang:()=>[
 taman('pagi',{x:672,y:280,r:148,sd:19,isi:L=>{pohon(L,280,626,1.02,['#eaa090','#fbd3a8','#c47888'],8);pohon(L,1060,626,1.02,['#eaa090','#fbd3a8','#c47888'],11);bay(L,672,720,240,.5)}}),
 Q('ba',568,{y:718,s:1.05,raut:'bahagia',hadap:1,A:[28,46]}),
 Q('sa',654,{y:718,s:1.03,raut:'senyum',hadap:-1,A:[28,46]}),
 Q('ka',734,{y:722,s:.74,raut:'bahagia',hadap:-1,A:[80,120]}),
 Q('la',802,{y:722,s:.7,raut:'senyum',hadap:-1,A:[68,110]}),
 kelopak(12,['#f7b8a2','#ee9488','#fce0a6'],.94,1,39)
],
// 17. "dan pulang ke rumah yang sama."
pulangrumah:()=>[
 LG('senja',672,300,{r:154}),
 lap(.3,L=>bukit(L,580,46,...BK.senja,24)),
 lap(.46,L=>{L.titik('bidang',[-90,602,1434,850],...TN.senja,672,620,540,1.5);L.cat(kur('!590,850 644,616 !700,616 754,850'),'#dfae8c',{ke:'#b97a66',arah:[672,616,672,850],tepi:.3});rumah(L,672,626,1.38);pohon(L,350,636,1.05,['#e58a86','#f9bd9a','#c0688a'],5);pohon(L,1010,636,1.0,['#e58a86','#f9bd9a','#c0688a'],9)}),
 nyala(672,540,145,'#ffe69c',.5,.48),
 Q('ba',630,{y:724,v:'belakang',s:.94}),
 Q('sa',712,{y:724,v:'belakang',s:.92}),
 debu(22,'#fff2c4',.9)
],
});
