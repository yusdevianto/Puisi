const END=354.95,TRD={c:0,b:.9,x:.5,y:.6,g:.6,p:.8,h:.7,o:.6,w:.4,a:.8,k:.55,z:.5};
let PORT=0;const FX={jendela:740,payung:965,bangku:980,kereta:985,kejar:980,menunggu:965,rumah:985,pergi:935,berdua:985,burung:1000,kerja:930,lampion:955,pantai:800,pusara:985,abai:985,surat:955,barisan:925,foto:960,lorong:1000,tangga:880,peta:930,tombol:1010,kamar:950,lantai:950};
function shot(i,t){const[a,n,o,cm,tr,px]=SHOTS[i],b=SHOTS[i+1][0],d0=TRD[tr]/2;TT=t-a+d0;DUR=b-a+d0+TRD[SHOTS[i+1][4]||'c']/2;PR=cl(TT/DUR);const e=.45*PR+.55*ss(0,1,PR);
 let[x0,y0,z0,x1,y1,z1]=cm;let x=x0+(x1-x0)*e+3*sin(TT*.9),y=y0+(y1-y0)*e+2.5*sin(TT*1.1+1),z=z0*Math.pow(z1/z0,e);let ox=0;
 if(PORT){const fx=px||FX[n]||960;ox=fx+(x1-x0)*.16*(e-.5);x=960+(ox-960);z=1+(z-1)*.38;y=540+(y-540)*.3}
 z=Math.max(z,1.02);CM=[x,y,z];sd=7+i;CX=1;let s;
 if(n=='jendela'){if(PORT){z=Math.max(z,1.15);y=520}else{y=cl(y,542/z,1080-542/z);x=cl(x,962/z,1920-962/z)}const p0=PR;PR=0;s=S[n](o);PR=p0;s=`<g transform="translate(960 540) scale(${z}) translate(${-x} ${-y})">${s}</g>`}else s=S[n](o);
 if(n=='surat'||n=='polaroid'){}
 if(s.includes('clipPath'))s=s.replace(/id="([\w]+)"/g,`id="$1_${i}"`).replace(/url\(#(\w+)\)/g,`url(#$1_${i})`);
 return s}
const cloudEdge=(w,h,q)=>{let y=h*1.15-q*h*1.35,d=`M-50 ${h+80}V${y}`;const n=9,st=(w+100)/n;for(let i=0;i<n;i++)d+=`A${st*.56} ${st*.56} 0 0 1 ${-50+(i+1)*st} ${y+(i%2?0:18)}`;return d+`V${h+80}Z`};
function mixT(A,B,k,q,w,h){const e=ss(0,1,q),cx=w/2,cy=h*.46;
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
