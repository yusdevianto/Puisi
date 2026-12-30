let RAIN=1,TT=0,PR=0,DUR=8,CX=1;const sin=Math.sin,cos=Math.cos,cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)};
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

const absd=s=>s.replace(/ d="M-150 -20H330/,' d="M-150 -20L330 -20').replace(/120 1160H-150Z/,'120 1160L-150 1160Z').replace(/120 1160H70Q/,'120 1160L70 1160Q').replace(/T30 1160H-150V-17Z/,'T30 1160L-150 1160L-150 -17Z');
const warp0=(s,f)=>warp(absd(s),f);
function sedih(){sd=23;const e=PR;const L=[],lay=(z)=>{L.push(cam(o,1+z*e));o=''};let o=`<rect width="1920" height="1080" fill="${B2}"/>`;
 o+=p('M0 0H1920V250Q1500 330 1000 250T0 300Z',B1)+p('M0 520Q600 420 1100 500T1920 460V1080H0Z',B3);
 o+=c(1240,265,210+8*sin(TT*1.6),B2)+c(1240,265,160+6*sin(TT*1.6+.6),B3)+c(1240,265,112,Y3)+p('M1170 178A112 112 0 1 0 1340 315A128 128 0 0 1 1170 178Z',Y4)+c(1262,228,14,Y2)+c(1212,284,20,Y2)+c(1285,296,9,Y2);
 lay(.012);o+=g(cloud([[820,430],[890,360],[980,370],[1040,300],[1150,320],[1200,370],[1290,380],[1330,430]],432,P2,Y3,6,-7)+p('M740 432H1400Q1300 456 1160 450T740 432Z',P2),`translate(${PR*60-20} 0)`);
 o+=g(cloud([[1380,330],[1430,260],[1510,270],[1570,190],[1690,200],[1740,270],[1840,280]],332,P3,Y4,-7,-6)+p('M1290 330H1900V350Q1500 362 1290 330Z',P3),`translate(${PR*-40} 0)`);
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
 lay(.045);for(let i=0;i<(RAIN?14:0);i++){const q0=R(),x=R(1700,960),y=R(822,808),k=(q0+TT*1.4)%1;o+=`<ellipse cx="${x}" cy="${y}" rx="${4+20*k}" ry="${1+4*k}" fill="none" stroke="${B5}" stroke-width="${2.6*(1-k)}"/>`}
 for(let i=0;i<(RAIN?150:0);i++){const l=R(62,24),v=560+l*9,F=(R(960)+TT*v)%960,x=R(2060,250)-F*.22,y=F-70;o+=ln(`M${x} ${y}l${-l*.22} ${l}`,i%4?B4:B5,i%5?2.5:4)}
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
 return (cam(s+sadFig(),1+.06*e)+cam(warp0(cur(''),cw(0))+g(warp0(cur(''),cw(2)),'translate(1920 0) scale(-.86 1)'),1+.085*e))}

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
