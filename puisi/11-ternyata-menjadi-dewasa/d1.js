// Puisi 11: "Ternyata Menjadi Dewasa Tidak Seindah yang Kubayangkan" (gaya Senja)
// Semua tokoh dan adegan BARU, memakai lapisan latar & properti kanonik agar pelukisan cepat & seragam seperti film.
const S={};
// Tokoh baru puisi 11:
// dv = aku dewasa (bob cokelat tua, kardigan karamel hangat, rok biru laut gelap)
// kc = aku kecil (rambut panjang pita oranye lembut, baju kuning gandum, rok merah bata hangat)
// ay = ayah (rambut pendek gelap, kemeja biru keabu-abuan berkerah, celana cokelat tua)
// ib = ibu (bob cokelat keunguan, kardigan dusty rose, rok plum gelap)
// tm = teman laki-laki (pendek cokelat, sweter hijau zaitun, celana slate biru)
// tm2 = teman perempuan (panjang tanpa bando, sweter aprikot, rok krem)
Object.assign(TOKOH,{
 dv:{lk:[92,96],hip:-198,bh:110,la:[58,52],lw:[13.5,12.5,10.5],baju:['#b98352','#e8be8c','#7a4e36'],garis:T1,kk:'#e2a287',sz:.9,rb:'bob',wr:['#2b1e24','#5c3b32','#b08062'],rok:['#465872','#748aa8','#2a3850'],kardigan:1},
 kc:{lk:[92,96],hip:-196,bh:108,la:[58,52],lw:[13,12,10],baju:['#d9a84c','#f6d884','#9a6e2c'],garis:T1,kk:'#e2a287',sz:.94,rb:'panjang',wr:['#322026','#6d4536','#c9966e'],bando:'#ea8e58',rok:['#b85c54','#e29684','#7a3838']},
 ay:{lk:[96,100],hip:-206,bh:116,la:[62,56],lw:[14.5,14,11.5],baju:['#6d8294','#a4b8c8','#425468'],garis:NV,kk:'#4d3e3a',sz:.92,cw:1,rb:'pendek',wr:['#252028','#4e4244','#948688'],celana:['#4d3e3a','#342a2a','#221c1e'],kerah:1},
 ib:{lk:[92,96],hip:-198,bh:108,la:[58,52],lw:[13,12,10],baju:['#b96c72','#e4a49c','#7a4250'],garis:T1,kk:'#e2a287',sz:.9,rb:'bob',wr:['#342630','#684852','#a88a90'],rok:['#645268','#968298','#403248'],kardigan:1},
 tm:{lk:[96,100],hip:-206,bh:114,la:[60,54],lw:[14,13.5,11],baju:['#6e8268','#a4b898','#445644'],garis:T1,kk:'#3d4c5c',sz:.92,cw:1,rb:'pendek',wr:['#2e2220','#624234','#b08666'],celana:['#3d4c5c','#293444','#1a2230']},
 tm2:{lk:[92,96],hip:-198,bh:108,la:[58,52],lw:[12.5,11.5,9.5],baju:['#d98c62','#f6c298','#965440'],garis:T1,kk:'#e2a287',sz:.9,rb:'panjang',wr:['#3e2824','#7a4c3c','#cf9c74'],rok:['#d9c4a6','#f6e8cc','#9c866e']},
});

// Helper dasar kanonik (parameter seragam agar cache lukis.js tinggi!)
const LG=(p='senja',x=672,y=330,o={})=>[
 lap(.05,L=>{langit(L,p,x,y,o.hz||440);if(o.r!==0)matahari(L,x,y,o.r||152,...(o.w||[]))},null,1),
 o.sinar===0||o.r===0?[]:lap(.06,L=>sinarP(L,x,y,0,o.a,o.op),t=>put_(1.5*Sn(t*.42),x,y),.7),
 (o.awan||[[0,250,130,.9],[1,1110,120,.9]]).map(([i,X,Y,s,f],k)=>lap(.12+k*.02,L=>(o.gelap?awanGelap:awan)(L,i,X,Y,s,f),alir(k%2?-3.4:3.4,0,k%2?4:-4),1))
];
const TN={senja:['#b9716a','#f5b984','#a05a64'],lembayung:['#a8687a','#f0a880','#8a5a80'],malam:['#4f4c80','#8a74a0','#3f3c70'],hujan:['#6a6496','#a58fae','#524e80'],fajar:['#c77f6c','#fbd09a','#a8645f'],pagi:['#b98078','#f7cf9c','#9a6a78']};
const BK={senja:['#cb8d9b','#f8caa0'],lembayung:['#a98aae','#e6a892'],malam:['#4b4a80','#7d6c9c'],hujan:['#7a72a0','#a892ae'],fajar:['#d3a0a4','#fbd3a6'],pagi:['#a99ab8','#f6cba4']};
const RM={malam:['#6a609a','#544c84','#9a86b0'],hujan:['#7a6f9c','#5d5488','#a892b0'],fajar:['#d9a06c','#b97a58','#fae09c'],pagi:['#d9a66c','#b97f5c','#f9dc98']};
const O=o=>orang({s:1.1,y:716,d:.72,...o});
const Q=(siapa,x,o={})=>O({siapa,x,...o});
const ga=(L,s,w,c,k=T1)=>{const P=typeof s=='string'?kur(s,0):s;L.garis(P,w+3.2,k,{lancip:0});L.garis(P,w,c,{lancip:0})};
const pg=(e,fn,o={})=>{const[x,y]=o.kiri?e.tj:e.tg;return lap(o.d||.72,L=>L.di(x+(o.dx||0),y+(o.dy||0),o.s||1,o.r||0,0,fn),naik(.5,2.0,x*.01),1.4)};
const pudarE=(E,f)=>E.map(z=>({...z,op:f}));
const bintangK=(L,n=50,s=14)=>{benih=s;for(let i=0;i<n;i++)L.cat(bulat(acak(1400,-60),acak(410,-60),acak(2.7,1)),'#fff6d8',{tepi:0,buram:.5})};
const lenteraNaik=(n=8,d=.42,seed=21)=>hidup(d,t=>{const r=r7(seed);let o='';for(let i=0;i<n;i++){const v=r(20,10),x=r(1280,60)+12*Sn(t*.6+i),y=((r(760)-v*t)%780+780)%780-40,s=r(.95,.5),op=(.45+.32*Sn(t*1.8+i)).toFixed(2);o+=`<g transform="translate(${XX(x)} ${XX(y)}) scale(${s.toFixed(2)})" opacity="${op}"><circle r="30" fill="#ffe6a0" opacity=".25"/><rect x="-12" y="-15" width="24" height="29" rx="6" fill="#ffd98a" stroke="#6b3e2c" stroke-width="1.8"/></g>`}return o});
const mini11=(L,x,y,s,a='dv',b,jr=26)=>{const F=(X,w,fl)=>L.di(X,y,s,0,fl,L=>{const c={dv:['#b98352','#465872','#2b1e24'],kc:['#d9a84c','#b85c54','#322026'],ay:['#6d8294','#4d3e3a','#252028'],ib:['#b96c72','#645268','#342630'],tm:['#6e8268','#3d4c5c','#2e2220'],tm2:['#d98c62','#d9c4a6','#3e2824']}[w]||['#b98352','#465872','#2b1e24'];const cw=w=='ay'||w=='tm';if(cw){kb(L,-9,-34,8,34,[c[1],c[1]],1);kb(L,1,-34,8,34,[c[1],c[1]],1)}else L.isi(kur('!-8,-44 !8,-44 !15,-8 0,-6 !-15,-8'),c[1],c[1],[0,0,1,1],1.1);L.isi(kur('-9,-68 0,-72 9,-68 !11,-36 !-11,-36'),c[0],c[0],[0,0,1,1],1.2);L.isi(bulat(0,-86,14,15),KULIT,null,null,1.1);L.isi(kur('!-14,-80 -17,-92 -8,-104 6,-104 16,-94 !15,-84 8,-92 -6,-92'),c[2],c[2],[0,0,1,1],1.2);if(!cw)L.isi(kur('-15,-92 -20,-76 -16,-60 -9,-64 -12,-80'),c[2],c[2],[0,0,1,1],1.1);L.garis([[-4,-85],[-4,-82]],1.6,T1);L.garis([[5,-85],[5,-82]],1.6,T1);L.garis(kur('-2,-78 1,-76.6 4,-78',0),1,T1)});if(a)F(b?x-jr*s:x,a,0);if(b)F(x+jr*s,b,1)};

// ====== 10 LATAR KANONIK (digunakan ulang agar cepat dilukis & konsisten) ======
const B_SENJA=LG('senja',672,320,{r:154});
const B_FAJAR=LG('fajar',672,300,{r:168,w:['#fffce8','#ffe2a4']});
const B_PAGI=LG('pagi',672,290,{r:150});
const B_LEMBA=LG('lembayung',672,300,{r:136});
const B_MALAM=[...LG('malam',672,190,{r:56,sinar:0,w:['#fff8e0','#d9c4d2']}),lap(.1,L=>bintangK(L,58,19))];
const B_HUJAN=LG('hujan',672,260,{r:0,gelap:1});

const T_SENJA=[...B_SENJA,lap(.32,L=>bukit(L,586,52,...BK.senja,11)),lap(.54,L=>{L.titik('bidang',[-90,608,1434,850],...TN.senja,672,626,540,1.5);rumput(L,622,830,78)})];
const T_FAJAR=[...B_FAJAR,lap(.32,L=>bukit(L,584,54,...BK.fajar,13)),lap(.54,L=>{L.titik('bidang',[-90,606,1434,850],...TN.fajar,672,626,540,1.5);rumput(L,620,830,80,RM.fajar,13)})];
const T_PAGI=[...B_PAGI,lap(.32,L=>bukit(L,588,48,...BK.pagi,15)),lap(.54,L=>{L.titik('bidang',[-90,612,1434,850],...TN.pagi,672,628,540,1.5);rumput(L,624,830,76,RM.pagi,15)})];
const T_LEMBA=[...B_LEMBA,lap(.32,L=>bukit(L,590,50,...BK.lembayung,17)),lap(.54,L=>{L.titik('bidang',[-90,612,1434,850],...TN.lembayung,672,628,540,1.5);rumput(L,624,830,74)})];
const T_HUJAN=[...B_HUJAN,lap(.32,L=>bukit(L,588,52,...BK.hujan,19)),lap(.54,L=>{L.titik('bidang',[-90,612,1434,850],...TN.hujan,672,628,540,1.5);rumput(L,624,830,74,RM.hujan,19)})];
const K_SENJA=[...B_SENJA,lap(.35,L=>kota(L,{seed:23,p:'senja',y:604,t:[100,235],nyala:.5})),lap(.55,L=>ubin(L,{y:604,p:'senja'}))];
const K_MALAM=[...B_MALAM,lap(.35,L=>kota(L,{seed:29,p:'malam',y:604,t:[100,240],nyala:.36})),lap(.55,L=>ubin(L,{y:604,p:'malam'}))];
const K_HUJAN=[...B_HUJAN,lap(.35,L=>kota(L,{seed:31,p:'hujan',y:604,t:[100,235],nyala:.34})),lap(.55,L=>ubin(L,{y:604,p:'hujan'}))];
const R_HANGAT=[lap(.25,L=>{dinding(L,{p:'hangat',y:648});jendela(L,672,110,300,270,{p:'senja',tirai:'#c97a6e',mt:1,seed:12})}),lap(.5,L=>kayu(L,{y:648,p:'kayu'}))];
const R_KREM=[lap(.25,L=>{dinding(L,{p:'krem',y:648});jendela(L,672,110,300,270,{p:'pagi',tirai:'#d9a07a',mt:1,seed:14})}),lap(.5,L=>kayu(L,{y:648,p:'kayu'}))];
const R_MALAM=[lap(.25,L=>{dinding(L,{p:'malam',y:648});jendela(L,672,110,300,270,{p:'malam',tirai:'#7d6490',mt:1,seed:16})}),lap(.5,L=>kayu(L,{y:648,p:'kayuM'}))];
const R_UNGU=[lap(.25,L=>{dinding(L,{p:'ungu',y:648});jendela(L,672,110,300,270,{p:'lembayung',tirai:'#9f6f8a',mt:1,seed:18})}),lap(.5,L=>kayu(L,{y:648,p:'kayuM'}))];
const R_MIMPI=[lap(.05,L=>polos(L,'#6e5d8e','#f2bfa0','#9a78a0',672,360,680)),lap(.25,L=>{benih=37;for(let i=0;i<12;i++)L.cat(bulat(acak(1400,-60),acak(800,-60),acak(70,24)),i%2?'#f2bfa0':'#9a78a0',{op:.22,buram:10,tepi:.1})})];

// ====== PROPERTI KHAS PUISI 11 ======
const gunung=(L,retak=0)=>L.di(672,608,1,0,0,L=>{
 L.isi(kur('!-580,0 -340,-210 -120,-340 40,-380 220,-240 420,-130 !580,0'),'#7f7298','#4e4674',[0,-380,0,0],2,NV);
 L.cat(kur('!-40,-340 40,-380 120,-310 60,-280 -20,-300'),'#fdf2e4',{op:.65,tepi:.2});
 if(retak)for(const s of['-10,-320 -34,-210 12,-140 -26,-50','110,-250 76,-150 116,-80',' -180,-190 -140,-110 -174,-40'])L.garis(kur(s,0),3,'#2a1c30',{op:.85});
});
const sepeda=(L,x,y,s=1,c=['#c95c54','#8a3c42'])=>L.di(x,y,s,0,0,L=>{
 for(const dx of[-56,56])L.garisT(bulat(dx,-34,32),4.5,T1);
 for(const dx of[-56,56])L.garisT(bulat(dx,-34,26),2,'#d9c4b0');
 ga(L,[[-56,-34],[-14,-66],[36,-66],[-8,-34],[-56,-34]],4.2,c[0]);
 ga(L,[[36,-66],[56,-34]],4.2,c[0]);
 ga(L,[[-14,-66],[-18,-80]],4.2,c[1]);
 ga(L,[[-30,-80],[-4,-80]],5,T1);
 ga(L,[[36,-66],[28,-90],[46,-92]],4.2,T1);
});
const gerbang=(L,x,y,s=1)=>L.di(x,y,s,0,0,L=>{
 for(const dx of[-130,130])kb(L,dx-14,-290,28,290,['#9c7a6c','#624a48']);
 L.garisT(kur('!-126,-230 -60,-300 0,-320 60,-300 !126,-230'),6,T1);
 for(let i=-5;i<=5;i++)L.garis([[i*22,-280+Math.abs(i)*9],[i*22,0]],3.5,T1,{op:.8});
 L.garis([[-120,-140],[120,-140]],4,T1,{op:.8});
});
const sungai=(L,y=540,p='senja')=>{const q={senja:['#a88ca8','#fcd2a0'],lembayung:['#7c6c9c','#f0b49c'],fajar:['#a4a0c4','#ffe4b4']}[p]||['#a88ca8','#fcd2a0'];L.cat(kur(`!540,${y} !804,${y} 780,610 920,680 1080,850 !340,850 540,700 620,610`),q[0],{ke:q[1],arah:[672,y,672,850],tepi:.3});benih=y;for(let i=0;i<28;i++){const Y=y+20+i*11,X=620+Sn(i*.5)*60+acak(60,-60);L.garis([[X,Y],[X+acak(60,24),Y]],1.6,'#fff2c8',{op:.55})}};
const mejaKopi=(L,x=672,y=568,w=360,h=150)=>{meja(L,x,y,w,h,['#b97c5e','#7f4f44']);cangkir(L,x-60,y,.92,['#fdf4e6','#d9b0a0']);cangkir(L,x+60,y,.92,['#9fb6d0','#6d83b0'])};
const bukuBuka=(L,x,y,s=1,r=0)=>L.di(x,y,s,r,0,L=>{L.isi(kur('!-90,-48 0,-56 !90,-48 !90,48 0,40 !-90,48'),'#8c5848','#5c3638',[-90,0,90,0],2);L.isi(kur('!-82,-42 0,-50 0,34 !-82,42'),'#fdf5e4','#e8d2c0',[-82,0,0,0],1.5);L.isi(kur('!82,-42 0,-50 0,34 !82,42'),'#fdf5e4','#ecd8c4',[0,0,82,0],1.5);for(let i=0;i<4;i++){L.garis([[-70,-26+i*16],[-12,-32+i*16]],1.5,'#9a7a78',{op:.5});L.garis([[12,-32+i*16],[70,-26+i*16]],1.5,'#9a7a78',{op:.5})}});
const timbangan=(L,x,y,s=1,m=12)=>L.di(x,y,s,0,0,L=>{kb(L,-6,-160,12,160,['#b9926a','#7a5846']);kb(L,-48,-12,96,14,['#b9926a','#7a5846']);L.di(0,-150,1,m,0,L=>{ga(L,[[-120,0],[120,0]],5,'#d9b078');for(const dx of[-112,112]){L.garis([[dx,0],[dx-22,60]],2,T1);L.garis([[dx,0],[dx+22,60]],2,T1);L.isi(kur(`!${dx-36},60 !${dx+36},60 ${dx+22},78 ${dx-22},78`),'#e0b87c','#9c704c',[dx,60,dx,78],1.8)}})});
const amplop=(L,x,y,s=1,r=0,c=['#fdf3e2','#e8c8b8'])=>L.di(x,y,s,r,0,L=>{L.isi(kotak(-46,-30,92,60,.4),c[0],c[1],[-40,-30,40,30],1.8);L.garis(kur('-46,-30 0,4 46,-30',0),1.8,T1)});
const lilin11=(L,x,y,s=1)=>L.di(x,y,s,0,0,L=>{L.cat(bulat(0,-42,32,36),'#ffe59c',{op:.5,buram:10,tepi:0});L.isi(kotak(-10,-32,20,32,.3),'#fdf4e2','#e8ccb8',[-8,-30,8,0],1.5);L.isi(kur('!0,-34 -5,-44 0,-56 5,-44'),'#fff4c0','#f7b058',[0,-56,0,-34],1.2)});
const kacamata=(L,x,y,s=1)=>L.di(x,y,s,0,0,L=>{for(const dx of[-46,46])L.isi(bulat(dx,0,34,26),'#e8eff8','#b8cce0',[dx-20,-20,dx+20,20],4,T1,{op:.55});ga(L,[[-12,-2],[12,-2]],4,T1);ga(L,[[-80,-4],[-124,-14]],3.5,T1);ga(L,[[80,-4],[124,-14]],3.5,T1)});
const payung11=(L,x,y,s=1,c=['#627894','#3c4e68'],r=0)=>L.di(x,y,s,r,0,L=>{L.garis(kur('0,-4 0,136 -10,148 -22,144',0),5.5,T1);L.garis(kur('0,-4 0,136 -10,148 -22,144',0),2.6,'#c58f6c');const P=kur('!-124,0 -116,-56 -72,-98 0,-112 72,-98 116,-56 !124,0 !84,-10 !42,2 !0,-10 !-42,2 !-84,-10');L.isi(P,c[0],c[1],[-60,-100,80,0],2.2,NV);for(const q of[-48,0,48])L.garis(kur(`0,-112 ${q*.85},-60 ${q},-4`,0),1.4,NV,{op:.55})});
const bayT=(x=672,w=120,op=.5)=>lap(.57,L=>bay(L,x,722,w,op));
const POHON_L=(x,c=['#e58a86','#f9bd9a','#c0688a'],s=1.1,sd=9)=>lap(.6,L=>pohon(L,x,650,s,c,sd));
const B_DUK=lap(.57,L=>bangku(L,672,708,340,['#9c705e','#6a4648']));
const LAMPU_J=x=>lap(.61,L=>lampuJalan(L,x,684,380,1));

// ====== TOKOH KANONIK (posisi standar agar cepat dilukis & bersih) ======
const DV_BK=Q('dv',672,{v:'belakang'});
const DV_FR=Q('dv',672,{v:'depan',raut:'tenang'});
const DV_FR_SD=Q('dv',672,{v:'depan',raut:'sedih'});
const DV_FR_SN=Q('dv',672,{v:'depan',raut:'senyum'});
const DV_FR_DM=Q('dv',672,{v:'depan',raut:'damai'});
const DV_SI=Q('dv',620,{raut:'tenang'});
const DV_SI_SD=Q('dv',620,{raut:'sedih',nod:10});
const DV_SI_SN=Q('dv',620,{raut:'senyum'});
const DV_JL=Q('dv',640,{pose:'jalan',raut:'tenang'});
const DV_DD=Q('dv',620,{pose:'duduk',hip:-142,raut:'tenang'});
const DV_DD_SD=Q('dv',620,{pose:'duduk',hip:-142,raut:'sedih',nod:10});
const DV_DD_SN=Q('dv',620,{pose:'duduk',hip:-142,raut:'senyum'});
const DV_PL=Q('dv',672,{pose:'peluklutut',raut:'nangis',nod:14,A:[66,138],B:[60,132]});
const KC_SN=Q('kc',672,{s:.74,raut:'bahagia',A:[42,88]});
const KC_JL=Q('kc',640,{s:.74,pose:'lari',raut:'bahagia',A:[98,142]});
const KC_BK=Q('kc',672,{s:.74,v:'belakang'});
const AY_FR=Q('ay',672,{raut:'tenang'});
const AY_BK=Q('ay',672,{v:'belakang'});
const AY_SD=Q('ay',620,{pose:'duduk',hip:-142,raut:'sedih',nod:12});
const IB_FR=Q('ib',672,{raut:'senyum'});
const IB_SI=Q('ib',720,{hadap:-1,raut:'senyum'});
const TM_SI=Q('tm',740,{hadap:-1,raut:'bahagia'});
const TM2_SI=Q('tm2',560,{raut:'bahagia'});
// Pasangan dewasa + kecil
const PAIR_DK=[Q('dv',612,{raut:'senyum',nod:8,A:[14,22]}),Q('kc',724,{s:.72,hadap:-1,raut:'bahagia',A:[48,92]})];
const PAIR_DK_BK=[Q('dv',618,{v:'belakang'}),Q('kc',716,{s:.72,v:'belakang'})];
const PAIR_AI=[Q('ay',616,{raut:'tenang'}),Q('ib',728,{hadap:-1,raut:'senyum'})];
const PAIR_AI_BK=[Q('ay',616,{v:'belakang'}),Q('ib',728,{v:'belakang'})];
const PAIR_AI_DD=[Q('ay',608,{pose:'duduk',hip:-142,raut:'tenang'}),Q('ib',732,{pose:'duduk',hip:-142,hadap:-1,raut:'senyum'})];
