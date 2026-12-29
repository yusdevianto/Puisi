let TT=0;const D=5,sin=Math.sin,cos=Math.cos,cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)};
const warp=(s,f)=>s.replace(/ d="([^"]+)"/g,(_,d)=>' d="'+d.replace(/(-?[\d.]+) (-?[\d.]+)/g,(_,x,y)=>f(+x,+y).map(v=>v.toFixed(2)).join(' '))+'"');
const cam=(s,z,x=0,y=0)=>`<g transform="translate(${960+x} ${540+y}) scale(${z}) translate(-960 -540)">${s}</g>`;
const rot=(s,a,x,y)=>`<g transform="rotate(${a.toFixed(3)} ${x} ${y})">${s}</g>`;
const N='#152063',B1='#1d3c9e',B2='#1f55c9',B3='#3a78e8',B4='#7fa8f7',B5='#bcd2fd',Y1='#ffc21c',Y2='#ffd95c',Y3='#ffef9a',Y4='#fffbd0',P1='#f2588f',P2='#ff86ae',P3='#ffb0c8',P4='#ffdce4';
let sd=7;const R=(a=1,b=0)=>{sd=(sd*16807)%2147483647;return b+(a-b)*(sd/2147483647)};
const p=(d,f,x='')=>`<path d="${d}" fill="${f}" ${x}/>`;
const ol=(d,f,w=6)=>p(d,f,`stroke="${N}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`);
const ln=(d,c=N,w=4)=>p(d,'none',`stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`);
const limb=(d,f,w,o=6)=>ln(d,N,w+o*2)+ln(d,f,w);
const c=(x,y,r,f,e='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${e}/>`;
const g=(s,t='',e='')=>`<g transform="${t}" ${e}>${s}</g>`;
// awan gumpal: puncak-puncak [x,y], garis tepi terang di sisi matahari
function cloud(pts,base,f,rim,dx=-9,dy=-9){let d=`M${pts[0][0]} ${pts[0][1]}`;for(let i=1;i<pts.length;i++){const[a,b]=pts[i-1],[x,y]=pts[i],r=Math.hypot(x-a,y-b)*.56;d+=`A${r} ${r} 0 0 1 ${x} ${y}`}
 d+=`L${pts.at(-1)[0]} ${base}L${pts[0][0]} ${base}Z`;return(rim?g(p(d,rim),`translate(${dx} ${dy})`):'')+p(d,f)}
const streak=(x,y,w,h,f)=>p(`M${x} ${y}Q${x+w*.35} ${y-h} ${x+w*.6} ${y-h*.8}T${x+w} ${y-h*1.1}Q${x+w*.8} ${y+h*.1} ${x+w*.55} ${y+h*.15}T${x} ${y}Z`,f);
const petal=(x,y,r,s,f=P2)=>g(p('M-16 0Q-6 -13 14 -5Q18 0 14 6Q-4 11 -16 0Z',f)+ln('M-9 0Q2 -2 9 0',P1,2),`translate(${x} ${y}) rotate(${r}) scale(${s})`);
const bird=(x,y,s,f=B1)=>g(p('M-44 -14Q-22 -20 -4 2Q0 6 4 2Q20 -22 44 -18Q20 -8 6 12Q0 16 -7 12Q-22 -8 -44 -14Z',f),`translate(${x-TT*16*s} ${y+5*sin(TT*1.7+x)}) scale(${s} ${s*(.35+.75*sin(TT*9+x))})`);
function tuft(x,y,s,f,n=7){let o='';for(let i=0;i<n;i++){const a=(i-(n-1)/2)*13+R(8,-4),h=R(1,.6)*70*s,q=a*Math.PI/180,tx=x+Math.sin(q)*h*1.1+h*.25+h*.13*sin(TT*3.4-x*.012+i*.35),ty=y-Math.cos(q)*h,b=(i-(n-1)/2)*3.2*s;o+=p(`M${x+b-4*s} ${y+1}Q${x+b+Math.sin(q)*h*.3-3*s} ${y-h*.6} ${tx} ${ty}Q${x+b+Math.sin(q)*h*.4+6*s} ${y-h*.45} ${x+b+5*s} ${y+6}Z`,f)}return o}
function flower(x,y,s,f=P2,h=110){return rot(flower0(x,y,s,f,h),4*sin(TT*2.6-x*.01)+2,x,y+h)}
function flower0(x,y,s,f,h){let o=p(`M${x-3*s} ${y}Q${x-14*s} ${y+h*.5} ${x-6*s} ${y+h}L${x+4*s} ${y+h}Q${x-4*s} ${y+h*.5} ${x+3*s} ${y}Z`,B4)+p(`M${x-6*s} ${y+h*.75}Q${x+40*s} ${y+h*.3} ${x+48*s} ${y+h*.35}Q${x+30*s} ${y+h*.75} ${x-6*s} ${y+h*.8}Z`,B4);for(let i=0;i<5;i++)o+=g(p('M0 0C-26 -14 -22 -44 -4 -40Q0 -34 4 -40C22 -44 26 -14 0 0Z',f),`translate(${x} ${y}) rotate(${i*72+10}) scale(${s})`);return o+c(x,y,9*s,Y1)+c(x-2*s,y-2*s,4*s,Y3)}
function palm(x,y,h,s,f){return rot(palm0(x,y,h,s,f),1.7*sin(TT*1.9-x*.008),x,y)}
function palm0(x,y,h,s,f){let o=p(`M${x-9*s} ${y}Q${x-4*s} ${y-h*.5} ${x+22*s} ${y-h}L${x+32*s} ${y-h}Q${x+10*s} ${y-h*.5} ${x+9*s} ${y}Z`,f);const X=x+27*s,Y=y-h;for(let[a,l]of[[-172,120],[-145,125],[-112,100],[-70,100],[-38,125],[-8,120],[158,95],[22,95]]){a+=3*sin(TT*2.6+a*.05+x);const q=a*Math.PI/180,ex=X+Math.cos(q)*l*s,ey=Y+Math.sin(q)*l*s*.8+34*s,mx=X+Math.cos(q)*l*.55*s,my=Y+Math.sin(q)*l*s-14*s;let e='';for(let k=1;k<=6;k++){const t=1-k/7,u=1-t;const bx=u*u*X+2*u*t*mx+t*t*ex,by=u*u*Y+2*u*t*my+t*t*ey;e+=`L${bx+Math.cos(q)*8*s} ${by+30*s*(1-t*.6)}L${bx-Math.cos(q)*5*s} ${by+8*s}`}o+=p(`M${X} ${Y}Q${mx} ${my} ${ex} ${ey}${e}Z`,f)}return o+c(X-7*s,Y+8*s,9*s,f)+c(X+9*s,Y+9*s,9*s,f)}
const wrap=s=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" width="1920" height="1080">${s}</svg>`;

function semangat(){sd=11;const e=ss(0,5,TT),L=[],lay=(d)=>{L.push(cam(s,1.1-.045*e*(.4+d),(e-.5)*-34*d,(e-.5)*34*d));s=''};let s=`<rect x="-200" y="-200" width="2320" height="1480" fill="${Y2}"/>`;
 const sx=600,sy=500;
 for(let i=0;i<22;i++){const a=(i*360/22+4)*Math.PI/180+TT*.055,b=a+.13;s+=p(`M${sx} ${sy}L${sx+2200*Math.cos(a)} ${sy+2200*Math.sin(a)}L${sx+2200*Math.cos(b)} ${sy+2200*Math.sin(b)}Z`,'#ffe37c')}
 s+=c(sx,sy,275+9*sin(TT*2.2),'#ffe98c')+c(sx,sy,205,Y4);
 lay(.05);s+=g(streak(60,210,430,34,P3)+streak(760,130,520,40,P3)+streak(1010,215,300,20,P2)+streak(1460,120,470,46,P3),`translate(${TT*13} 0)`);
 s+=g(cloud([[1180,640],[1250,560],[1330,540],[1390,450],[1500,430],[1560,330],[1700,300],[1800,340],[1870,250],[1990,240],[2080,260]],760,P3,Y4,-10,-8),`translate(${TT*9} 0)`);
 s+=g(cloud([[1330,700],[1420,610],[1520,620],[1590,520],[1720,500],[1790,440],[1960,450],[2060,430]],800,P2,P4,-8,-7),`translate(${TT*15} 0)`);
 s+=g(cloud([[-190,470],[-60,430],[30,360],[120,390],[180,470],[270,480],[320,560],[400,590]],700,P3,Y4,9,-8),`translate(${TT*9-20} 0)`);lay(.15);
 s+=g(streak(330,575,560,24,P2)+streak(520,470,330,16,P3),`translate(${TT*12-30} 0)`);
 // gunung
 s+=p('M-160 690Q120 610 215 455Q232 428 250 436L276 446L300 432Q318 428 334 455Q440 610 640 690Z',B3)+p('M215 455Q232 428 250 436L276 446L300 432Q318 428 334 455Q350 484 372 516L342 498L322 530L296 494L268 534L246 500L200 486Z',P4)+p('M334 455Q440 610 640 690L420 690Q350 590 322 530L342 498L372 516Z',B4);
 s+=p('M380 690Q560 600 720 640T1040 590T1400 660L1400 740L380 740Z',B4)+p('M-160 690Q200 640 420 672T860 650T1300 690L1300 780L-160 780Z',B3);
 for(let i=0;i<9;i++){const x=690+i*42+R(12),y=676-R(8);s+=p(`M${x-19} ${y}L${x-11} ${y-15}L${x+13} ${y-15}L${x+21} ${y}Z`,N)+`<rect x="${x-14}" y="${y}" width="30" height="15" fill="${B1}"/><rect x="${x-4}" y="${y+4}" width="8" height="8" fill="${Y3}"/>`}
 s+=palm(560,700,120,.55,B1)+palm(1050,705,150,.62,B1)+palm(610,705,85,.45,B1)+palm(90,705,140,.6,B1);
 lay(.35);
 const T=[[700,Y3],[738,P3],[784,Y2],[842,P2],[914,Y3],[1004,P3]];
 T.forEach(([y,f],i)=>{const k=1+i*.55,w=t=>y+Math.sin(t/210+i*1.7)*12*k+Math.sin(t/95+i)*4*k;let e='',e2='';for(let x=-160;x<=2100;x+=20)e+=`L${x} ${w(x).toFixed(1)}`;for(let x=2100;x>=-160;x-=20)e2+=`L${x} ${(w(x)+11*k+Math.sin(x/60+i)*2*k).toFixed(1)}`;
  s+=p('M-160 1260'+e+'L2100 1260Z',f)+p('M'+e.slice(1)+e2+'Z',i%2?B1:B2)+ln('M'+e.slice(1),B4,3*Math.sqrt(k));
  if(i<5)for(let j=0;j<13;j++){const x=R(1150),yy=w(x)+11*k+R(18,8)*k;s+=ln(`M${x+22*sin(TT*1.5+j)} ${yy}h${R(90,30)*k*(.75+.35*sin(TT*2.3+j*2))}`,i%2?Y3:'#fff',2.2*k)}
  for(let j=0;j<20+i*3;j++){const x=j*1200/(20+i*3)+R(20);s+=tuft(x,w(x)+4*k,.17*k,i%2?B1:B2,5)}});
 lay(.6);
 s+=p('M150 1190Q640 1010 850 900Q1050 795 1290 800Q1600 806 2100 700L2150 1300L-150 1300Z',B2)+p('M150 1190Q640 1010 850 900Q1050 795 1290 800Q1600 806 2100 700L2100 722Q1600 838 1290 826Q1070 822 870 922Q680 1020 290 1190Z',B4)+p('M760 1240Q1200 930 1500 950T2100 850L2150 1300L-150 1300Z',B1);
 for(const[x,y,z]of[[760,955,.7],[905,880,.6],[1010,838,.7],[1090,820,.55],[1420,812,.7],[1530,806,.9],[1680,790,.7],[1800,772,1],[1880,755,.8]])s+=tuft(x,y,z,B1);
 s+=semFig(1235,818);
 s+=tuft(1165,826,.5,B1,6)+tuft(1300,828,.55,B1,6);
 lay(.8);s+=plane();lay(.8);
 s+=bird(330,250,.8)+bird(425,300,.55)+bird(250,320,.5)+bird(1010,400,.45);
 for(const[x,y,r,z,f]of[[1010,520,20,1.3,P2],[880,560,-30,1,P1],[1520,560,40,1.3,P4],[1660,650,-15,1.6,P1],[1770,560,60,1.2,P4],[420,790,20,1.4,P1],[760,800,-25,1.2,P1],[180,880,35,1.6,P1],[1390,700,-40,1.1,P1],[90,120,30,1.5,P1]]){const w=(x+TT*(95+z*45)+260)%2260-170;s+=petal(w,y+26*sin(TT*2.1+x)+TT*8,r+TT*85+30*sin(TT*3+y),z,f)}lay(.95);
 s+=g(flower(1500,930,1.3)+flower(1600,890,1,P3,150)+flower(1700,950,1.5,P2,130)+flower(1405,985,.9,P3,95)+flower(1825,900,1.15,P3,180));
 for(const[x,z]of[[960,1.5],[1120,1.2],[1290,1.5],[1460,1.3],[1590,1.6],[1760,1.5],[1890,1.7]])s+=tuft(x,1100,z*1.1,N,7);lay(1.25);
 return wrap(L.join(''))}

function semFig(X,Y){let s='';const hair=(x,y)=>{const a=cl((x-30)/170,0,1.1);return[x+4*a*cos(TT*6-y*.03),y+13*a*sin(x*.028-TT*7.5)]},sc=(x,y)=>{const a=cl((x-45)/330,0,1.1);return[x+7*a*sin(TT*5),y+30*a*sin(x*.017-TT*6.5)]},sk=(x,y)=>{const a=cl((y+290)/220)*cl((x+110)/260,0,1.2);return[x+15*a*sin(TT*4.6-x*.012-y*.01),y+7*a*sin(TT*4.6-x*.03)]};
 // kaki & sepatu
 s+=limb('M-26 -90L-32 -22',P4,24,5)+limb('M34 -90L36 -20',P4,24,5);
 s+=ol('M-52 -30Q-32 -22 -14 -30L-12 2Q-30 8 -72 4Q-76 -10 -52 -30Z',Y4,5)+ol('M16 -28Q36 -20 54 -28L58 4Q36 10 -4 6Q-8 -8 16 -28Z',Y4,5)+ln('M-70 -3L-14 -4M-2 -1L56 -2',P1,4);
 const s0=s;s='';
 // rok
 s+=ol('M-56 -292Q-72 -180 -92 -72Q-60 -48 -22 -66Q10 -44 44 -62Q86 -44 120 -76Q160 -62 226 -112Q120 -180 62 -292Z',B2,6);
 s+=p('M62 -290Q120 -180 222 -112Q160 -66 121 -80Q88 -50 72 -56Q84 -160 30 -286Z',B1)+ln('M-24 -262Q-30 -160 -22 -72M14 -250Q36 -160 44 -68M46 -262Q92 -160 119 -84',N,4)+ln('M-50 -250Q-64 -170 -78 -92',B4,6);
 const s1=warp(s,sk);s='';
 // lengan kanan (belakang)
 s+=limb('M50 -424Q112 -386 128 -318',Y1,42)+c(133,-292,17,P4,`stroke="${N}" stroke-width="6"`)+limb('M124 -330L129 -314',Y3,40,6);
 // badan
 s+=ol('M-58 -440Q-10 -462 52 -444Q74 -430 70 -380Q66 -320 74 -268Q8 -246 -66 -270Q-60 -330 -70 -384Q-76 -424 -58 -440Z',Y1,6)+p('M50 -440Q70 -430 67 -380Q63 -320 70 -271Q42 -262 14 -261Q48 -330 36 -442Z','#f7ab00')+ln('M-62 -288Q6 -264 71 -286',N,4)+ln('M-34 -330Q-22 -310 -26 -290M40 -350Q30 -320 36 -300',N,3.5);
 const s2=s;s='';
 // lengan kiri terangkat
 s+=limb('M-44 -416Q-110 -452 -158 -548',Y1,44)+p('M-62 -442Q-108 -470 -146 -540',"none",`stroke="${Y3}" stroke-width="8" stroke-linecap="round"`)+limb('M-153 -536L-160 -552',Y3,42,6)+p('M-50 -436L-20 -444L-16 -384L-40 -380Q-24 -400 -50 -436Z',Y1);
 {const F=['M-150 -588L-126 -606','M-156 -602L-140 -640','M-165 -604L-160 -652','M-174 -602L-179 -646','M-182 -596L-196 -628'];for(const f of F)s+=ln(f,N,23);s+=c(-166,-584,25,N);for(const f of F)s+=ln(f,P4,12.5);s+=c(-166,-584,19.5,P4)+ln('M-168 -576Q-158 -572 -152 -580',P2,4)+limb('M-153 -536L-160 -552',Y3,42,6)}
 const s3=rot(s,armA(),-44,-416);s='';
 // syal ekor
 s+=ol('M30 -462Q120 -500 190 -452T340 -470Q382 -486 420 -474Q400 -450 412 -426Q360 -420 320 -426Q250 -400 180 -412T34 -430Z',P1,6)+p('M60 -452Q130 -470 190 -430T330 -446Q370 -458 408 -452L408 -430Q360 -424 320 -430Q250 -404 180 -416T60 -432Z','#d93f7a')
 +ol('M36 -446Q110 -432 160 -386T290 -350Q316 -344 338 -352Q326 -326 338 -306Q290 -298 250 -312Q160 -340 120 -384T30 -424Z',P2,6);
 const s4=warp(s,sc);s='';
 // wajah profil
 s+=limb('M-6 -470L-4 -448',P4,38,5);
 s+=ol('M-46 -574Q-66 -556 -68 -536Q-80 -522 -82 -514Q-78 -508 -72 -508Q-76 -498 -70 -492Q-70 -474 -48 -468Q-20 -464 2 -482L10 -560Z',P4,5);
 s+=ln('M-60 -526Q-52 -518 -42 -524',N,4.5)+ln('M-66 -497Q-58 -490 -52 -494',N,3.5)+p('M-54 -510Q-42 -516 -34 -508Q-42 -499 -54 -510Z',P2);
 s+=ol('M-48 -462Q0 -444 48 -470Q58 -448 44 -426Q0 -406 -46 -424Q-60 -444 -48 -462Z',P1,6)+ln('M-34 -444Q0 -432 34 -448',N,3.5);
 const s5=s;s='';
 // rambut
 s+=ol('M-66 -556Q-64 -604 -14 -616Q46 -622 76 -580Q120 -566 172 -580Q150 -556 126 -548Q170 -536 214 -544Q184 -512 142 -508Q172 -494 200 -494Q150 -462 96 -476Q50 -462 14 -478Q0 -492 2 -514Q-8 -530 -18 -548Q-26 -556 -36 -552Q-48 -546 -56 -534Q-62 -540 -66 -556Z',N,5);
 s+=ln('M-30 -594Q10 -608 48 -582',B3,8)+ln('M60 -556Q100 -540 142 -534M44 -520Q88 -500 134 -496',B2,5)+ln('M20 -586Q56 -566 84 -560',B1,5);
 s+=ol('M-8 -524Q4 -532 10 -518Q10 -502 -2 -502Q-10 -508 -8 -524Z',P4,4);
 s=warp(s,hair);const br=1.2*sin(TT*1.8);return g(s0+rot(s1+s2+s3+s4+rot(s5+s,1.6*sin(TT*1.4)-1,0,-460),br*.5,0,-60),`translate(${X} ${Y}) scale(1.06)`)}
const armA=()=>TT<.35?22*ss(0,.3,TT):22-30*ss(.35,.62,TT)+(TT>.62?8*ss(.62,1.3,TT)+4*sin((TT-.62)*3.2)*ss(.62,1.4,TT):0);
const PP=[[1100,60],[1052,165],[960,275],[860,335],[760,300],[712,215],[765,135],[850,140],[885,225],[815,320],[660,310],[520,225],[400,120],[300,20]];
function pt(u){u=cl(u,0,PP.length-3.001);const i=Math.floor(u),t=u-i,a=PP[i],b=PP[i+1],e=PP[i+2],d=PP[i+3];return[0,1].map(k=>.5*(2*b[k]+(e[k]-a[k])*t+(2*a[k]-5*b[k]+4*e[k]-d[k])*t*t+(3*b[k]-a[k]-3*e[k]+d[k])*t*t*t))}
const hand=()=>{const q=(armA())*Math.PI/180,x=-122-20,y=-190-20;return[1235+1.06*(-44+x*cos(q)-y*sin(q)),818+1.06*(-416+x*sin(q)+y*cos(q))]};
function plane(){const T0=.5;let u=TT<T0?0:10.6*(1-Math.pow(1-(TT-T0)/(4.9-T0),1.35));u=TT>4.9?10.6:u;let P=pt(u),Q=pt(u+.06),A=Math.atan2(Q[1]-P[1],Q[0]-P[0])*180/Math.PI,o='';
 const h=hand(),k=1-ss(T0,T0+.25,TT);if(k>0){P=[P[0]+(h[0]-P[0])*k,P[1]+(h[1]-P[1])*k];const a0=200+armA()*.5;A=((A%360)+360)%360;A=A+(a0-A)*k}
 for(let i=0;i<62;i++){const v=i*.16+.35;if(v<u-.45&&v>u-5.2){const c0=pt(v);o+=c(c0[0],c0[1],3.6*cl((v-(u-5.2))/1.4),'#ffffff')}}
 const z=1.02-.03*u;return o+g(ol('M-95 10L80 -50L10 46L-8 20Z',P4,5)+ol('M-8 20L80 -50L-20 52Z',P1,5)+ol('M-95 10L80 -50L-24 18Z',P2,5)+ol('M-20 52L-8 20L10 34Z',P2,5),`translate(${P[0]} ${P[1]}) rotate(${A-212}) scale(${-z} ${z})`)}

const absd=s=>s.replace(/ d="M-150 -20H330/,' d="M-150 -20L330 -20').replace(/120 1160H-150Z/,'120 1160L-150 1160Z').replace(/120 1160H70Q/,'120 1160L70 1160Q').replace(/T30 1160H-150V-17Z/,'T30 1160L-150 1160L-150 -17Z');
const warp0=(s,f)=>warp(absd(s),f);
function sedih(){sd=23;const e=ss(-.6,5.4,TT)*1.0;const L=[],lay=(z)=>{L.push(cam(o,1+z*e));o=''};let o=`<rect width="1920" height="1080" fill="${B2}"/>`;
 o+=p('M0 0H1920V250Q1500 330 1000 250T0 300Z',B1)+p('M0 520Q600 420 1100 500T1920 460V1080H0Z',B3);
 o+=c(1240,265,210+8*sin(TT*1.6),B2)+c(1240,265,160+6*sin(TT*1.6+.6),B3)+c(1240,265,112,Y3)+p('M1170 178A112 112 0 1 0 1340 315A128 128 0 0 1 1170 178Z',Y4)+c(1262,228,14,Y2)+c(1212,284,20,Y2)+c(1285,296,9,Y2);
 lay(.012);o+=g(cloud([[820,430],[890,360],[980,370],[1040,300],[1150,320],[1200,370],[1290,380],[1330,430]],432,P2,Y3,6,-7)+p('M740 432H1400Q1300 456 1160 450T740 432Z',P2),`translate(${TT*9-20} 0)`);
 o+=g(cloud([[1380,330],[1430,260],[1510,270],[1570,190],[1690,200],[1740,270],[1840,280]],332,P3,Y4,-7,-6)+p('M1290 330H1900V350Q1500 362 1290 330Z',P3),`translate(${TT*-7} 0)`);
 o+=streak(840,170,300,20,P1)+streak(1440,130,300,18,P2);
 lay(.022);o+=p('M300 600Q600 470 860 540T1300 500T1920 560V1080H300Z',B2)+p('M300 640Q700 570 1000 600T1920 590V1080H300Z',B1);
 o+=palm(1000,650,210,.85,N)+palm(1690,640,270,1,N)+palm(1080,650,140,.65,N);
 lay(.032);
 const house=(x,y,w,h,f,r,win)=>{let q=`<rect x="${x+w*.1}" y="${y}" width="${w*.8}" height="${h}" fill="${f}"/>`;for(const u of win)q+=`<rect x="${x+w*u-19}" y="${y+24}" width="38" height="44" fill="${Y1}"/><rect x="${x+w*u-19}" y="${y+24}" width="38" height="14" fill="${Y3}"/>`+ln(`M${x+w*u} ${y+24}v44`,N,4);
  q+=p(`M${x-14} ${y+8}L${x+w*.2} ${y-h*.62}H${x+w*.8}L${x+w+14} ${y+8}Z`,r)+ln(`M${x+w*.2} ${y-h*.62}H${x+w*.8}`,P3,7);for(let k=1;k<4;k++){const t=k/4;q+=ln(`M${x+w*.2*(1-t)-14*t+8} ${y-h*.62*(1-t)+8*t}H${x+w*.8+(w*.2+14)*t-8}`,B4,2.5)}return q};
 o+=house(860,650,230,110,B1,B3,[.5])+house(1330,640,250,120,B1,B3,[.35,.65])+house(1090,690,280,150,N,B2,[.3,.7])+house(1600,700,300,150,N,B2,[.35])+house(700,710,250,150,N,B2,[.7]);
 // jalan basah & lampu
 o+=p('M700 850Q1100 790 1400 800T1920 830V900H700Z',B3);for(let i=0;i<16;i++){o+=ln(`M${1390+R(90,-90)+10*sin(TT*3+i)} ${806+i*3}h${R(80,24)*(.8+.35*sin(TT*4+i*2))}`,i%3?Y2:Y3,3.5)}
 o+=c(1462,505,124,B3)+c(1462,505,84+4*sin(TT*3.1),B4)+c(1462,505,52,Y2)+p('M1436 520L1310 812H1600L1488 520Z',B5,'opacity=".32"')+`<rect x="1456" y="470" width="11" height="345" fill="${N}"/>`+p('M1424 496L1436 462H1488L1500 496Z',N)+p('M1432 496H1492L1482 530H1442Z',Y3);
 lay(.045);for(let i=0;i<14;i++){const q0=R(),x=R(1700,960),y=R(822,808),k=(q0+TT*1.4)%1;o+=`<ellipse cx="${x}" cy="${y}" rx="${4+20*k}" ry="${1+4*k}" fill="none" stroke="${B5}" stroke-width="${2.6*(1-k)}"/>`}
 for(let i=0;i<150;i++){const l=R(62,24),v=560+l*9,F=(R(960)+TT*v)%960,x=R(2060,250)-F*.22,y=F-70;o+=ln(`M${x} ${y}l${-l*.22} ${l}`,i%4?B4:B5,i%5?2.5:4)}
 lay(.055);o=L.join('');
 let s=`<defs><clipPath id="w"><rect x="300" y="70" width="1480" height="760"/></clipPath></defs><rect width="1920" height="1080" fill="${B1}"/>`;
 for(let i=0;i<7;i++)s+=`<rect x="${i*300+20}" y="0" width="5" height="1080" fill="${N}" opacity=".45"/>`;
 s+=`<g clip-path="url(#w)">${o}</g>`;
 s+=`<rect x="300" y="70" width="1480" height="790" fill="none" stroke="${N}" stroke-width="44"/><rect x="300" y="70" width="1480" height="790" fill="none" stroke="${B3}" stroke-width="30"/>`+ln('M285 56H1795',B4,6);
 s+=ol('M230 828H1850V888H230Z',B4,6)+p('M233 862H1847V885H233Z',B3)+p('M260 891H1820V912H260Z',N);
 // cahaya di kusen, surat, vas
 s+=p('M1330 831H1560L1590 861H1300Z',B5);
 s+=g(ol('M-100 0L-70 -52L92 -44L74 8Z',Y4,5)+ln('M-100 0L4 -18L92 -44M-70 -52L4 -18',N,4)+c(4,-18,10,P1),'translate(1120 848)');
 s+=ol('M1622 742Q1614 780 1596 800Q1584 846 1622 856H1690Q1728 846 1716 800Q1698 780 1690 742Z',P2,6)+p('M1690 745Q1696 780 1713 800Q1724 844 1690 853H1662Q1700 820 1668 745Z',P1)+ln('M1614 806Q1608 826 1616 838',P4,7);
 {const s9=s;s='';s+=ln('M1660 744Q1672 620 1628 590Q1584 566 1562 616',N,13)+ln('M1660 744Q1672 620 1628 590Q1584 566 1562 616',B3,6)+ol('M1662 690Q1704 640 1744 650Q1730 696 1662 706Z',B3,5);
 for(const a of[-62,-30,0,30,62])s+=g(ol('M0 0Q-20 26 -3 60Q18 32 0 0Z',a%60?P2:P3,4),`translate(1560 618) rotate(${a+8})`);s+=ol('M1540 624Q1546 602 1564 600Q1582 606 1582 626Q1560 636 1540 624Z',Y1,4);s=s9+rot(s,1.5*sin(TT*1.7),1660,744)}
 {const k=cl((TT-.7)/3.1),y=655+(838-655)*(k*k*.35+k*.65);if(k>0)s+=petal(1548-k*22-62*sin(k*7)*(1-k),y,60+70*sin(k*7+1)*(1-k)-46*k,1.5,P2)}s+=petal(1470,842,8,1.6,P2)+petal(1390,850,-14,1.3,P3);
 // tirai
 const cur=(m)=>g(ol('M-150 -20H330Q300 260 210 470Q150 610 160 760Q170 930 120 1160H-150Z',P2,6)+p('M330 -17Q300 260 210 470Q150 610 160 760Q170 930 120 1160H70Q110 860 96 700Q100 540 180 400Q260 220 262 -17Z',P1)+p('M60 -17Q70 300 40 560T30 1160H-150V-17Z',P3)+ln('M120 -10Q120 240 74 470M200 -10Q190 210 122 420M70 720Q86 900 50 1080M126 720Q132 900 92 1080',N,4)+ol('M-150 520Q60 610 176 560L170 606Q90 652 -150 566Z',Y1,5),m);
 const cw=ph=>(x,y)=>x<-100?[x,y]:[x+cl(y/500,0,1.6)*(9*sin(TT*1.9-y*.006+ph)+4*sin(TT*3.1-x*.02)),y];
 return wrap(cam(s+sadFig(),1+.06*e)+cam(warp0(cur(''),cw(0))+g(warp0(cur(''),cw(2)),'translate(1920 0) scale(-.86 1)'),1+.085*e))}

function sadFig(){let s='';
 // lengan kiri rebah di kusen
 s+=limb('M452 760Q392 820 420 852Q520 868 640 850',P4,78,6);
 // lengan kanan menopang pipi
 s+=limb('M905 838Q872 740 818 596',P4,66,6)+ol('M782 604Q772 566 742 552Q722 540 728 524Q736 514 754 520Q752 500 770 498Q800 492 822 520Q846 552 852 596Q820 620 782 604Z',P4,5)+ln('M754 520Q774 526 784 542M772 500Q794 508 802 528',N,3.5)+limb('M833 626L824 600',Y2,68,6);
 s+=limb('M810 730Q868 790 908 842',P4,88,6);
 s+=p('M876 640Q900 740 936 828Q944 868 914 880Q930 840 876 640Z',P3);
 // badan
 s+=ol('M560 640Q440 664 412 780Q388 900 392 1100H880Q886 900 862 780Q836 668 740 644Z',P4,7)+p('M745 648Q832 670 858 780Q882 900 876 1100H770Q800 900 770 780Q758 700 700 660Z',P3);
 s+=ln('M470 850Q480 960 466 1080M790 830Q776 960 792 1080M560 930Q590 990 584 1060M680 900Q664 960 676 1010',N,4)+ln('M438 760Q418 850 416 960','#ffffff',8);
 // leher, pipi
 s+=limb('M656 600L650 652',P4,80,6)+ol('M548 648Q650 696 756 648L748 690Q650 730 558 690Z',Y2,6);
 let h=ol('M500 560H732Q726 610 746 640Q720 656 690 652Q640 690 590 654Q540 662 520 630Z',N,6)+ol('M720 330Q772 350 778 408Q792 432 794 444Q788 454 780 454Q782 470 774 478Q768 520 720 532L640 500Z',P4,6)+ln('M750 424Q762 434 776 428M752 424l-7 6M759 430l-4 8',N,5)+p('M738 462Q752 452 766 462Q756 476 738 462Z',P2)+tear();
 h+=ol('M770 366Q756 262 640 254Q508 250 484 376Q470 470 478 540Q470 600 440 632Q488 646 520 634Q532 660 566 668Q584 660 592 650Q620 676 664 672Q680 662 684 650Q720 660 752 640Q730 610 728 560Q732 500 728 470Q716 440 722 410Q736 372 770 366Z',N,6);
 h+=ln('M536 356Q560 300 624 290',B3,14)+ln('M650 290Q684 292 704 308',B3,11)+ln('M560 430Q540 530 552 620M622 400Q606 520 626 640M676 400Q664 520 688 620M516 470Q512 550 500 606',B1,6)+ln('M724 296Q748 320 756 352',Y3,6);
 h+=ol('M520 436Q470 396 462 424Q456 462 478 470Q500 468 520 436Z',Y1,5)+ol('M520 436Q566 390 580 416Q588 452 566 464Q544 466 520 436Z',Y1,5)+ol('M508 428Q520 420 532 428V446Q520 454 508 446Z',Y2,5);
 return g(s+rot(h,7+.5*sin(TT*1.5),640,640),`translate(0 1100) scale(1 ${1+.0045*sin(TT*1.9)}) translate(0 -1100)`)}
function tear(){const k=(TT+.35)%2.6/2.6,a=ss(0,.18,k),y=26*ss(.25,.85,k),o=1-ss(.8,.95,k);return g(p('M768 440Q780 462 770 474Q756 474 761 456Z',B4,`stroke="${N}" stroke-width="3"`),`translate(${768-y*.32} ${440+y}) scale(${a}) translate(-768 -440)`,`opacity="${o}"`)}
// ===== subtitle kata demi kata
const _c=document.createElement('canvas').getContext('2d');
function sub(rows,mode){let sh='',bd='',fl='';for(const r of rows){_c.font=`700 ${r.s}px Lem`;const W=r.w.map(w=>_c.measureText(w[0]).width),sp=r.s*.3,tot=W.reduce((a,b)=>a+b,0)+sp*(W.length-1);let x=r.x-tot/2;r.w.forEach(([w,t0],i)=>{const X=x+W[i]/2;x+=W[i]+sp;const d=(X-r.x)/(tot/2),y=r.y+r.b*d*d+(r.k||0)*d,a=Math.atan2(2*r.b*d+(r.k||0),tot/2)*180/Math.PI,k=cl((TT-t0)/(mode?.42:.7));if(k<=0)return;
 let z,dy,op=cl(k*(mode?4:1.6));if(mode){const q=k-1;z=1+2.6*q*q*q+1.6*q*q;dy=0;z=Math.max(.01,z)}else{const q=1-Math.pow(1-k,3);z=.92+.08*q;dy=26*(1-q)}
 dy+=(mode?3:2.5)*sin(TT*(mode?2.6:1.7)+X*.006);const T=(e,ox=0,oy=0)=>`<g transform="translate(${X+ox} ${y+dy+oy}) rotate(${a}) scale(${z})" opacity="${op}"><text text-anchor="middle" font-family="Lem" font-weight="700" font-size="${r.s}" ${e}>${w}</text></g>`;
 const st=v=>`fill="${N}" stroke="${N}" stroke-width="${v}" stroke-linejoin="round"`;sh+=T(st(22),5,8);bd+=T(st(18));fl+=T(`fill="${r.f}"`)})}return sh+bd+fl}
const add=(a,b)=>a.replace('</svg>',b+'</svg>');
const F={sedih:()=>add(sedih(),sub([{x:1335,y:948,b:16,s:59,f:Y4,w:[['Hujan',.5],['masih',.95],['menyebut',1.4]]},{x:1345,y:1040,b:10,s:100,f:P3,w:[['namamu',2.35]]}],0)),
semangat:()=>add(semangat(),sub([{x:500,y:890,b:10,k:-12,s:106,f:Y1,w:[['Terbanglah,',.6]]},{x:525,y:1000,b:12,k:-12,s:70,f:Y4,w:[['meski',1.6],['angin',2.0],['melawan',2.4]]}],1))};
window.frame=(k,t)=>{TT=t;document.body.innerHTML=F[k]()};
