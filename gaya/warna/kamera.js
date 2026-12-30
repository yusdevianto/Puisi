// ALAT ANGLE & KAMERA gaya WARNA, dipakai puisi 12 ke atas. Dimuat setelah hidup.js. Panduan: panduan/kamera.md
// Dunia bergulir untuk kamera IKUT: s digambar di x 0 sampai P, lalu diulang tanpa putus. v = kecepatan (makin dekat makin besar)
const gulir=(v,s,P=2400)=>{const o=-(((v*TT)%P+P)%P);return g(s+g(s,`translate(${P} 0)`),`translate(${(o-240).toFixed(1)} 0)`)};
// Gedung menyempit ke atas untuk angle BAWAH. l = condong ke kanan (+) atau kiri (-)
const gedungMiring=(x,w,h,l,f,wn=Y1)=>{let o=ol(`M${x-w/2} 1300L${x-w*.29+l} ${1100-h}H${x+w*.29+l}L${x+w/2} 1300Z`,f,8);for(let j=1;j<8;j++)for(const q of[-.27,.02,.3]){const k=j/8.6,ww=w*(1-.42*k),cx=x+l*k,cy=1100-h*k;o+=p(`M${cx+q*ww-ww*.08} ${cy}l${ww*.004} ${-h*.05}h${ww*.15}l${ww*.004} ${h*.05}Z`,(j+q*10|0)%3?wn:N)}return o};
// Tikar piknik dilihat dari atas (angle ATAS)
const tikar=(x,y,r=-5,z=1,f=Y3,a=Y1,b=P2)=>g(orc(-640,-400,1280,800,f,18,8)+[-3,-2,-1,0,1,2,3].map(i=>rc(i*180-32,-396,64,792,a,0,'opacity=".55"')).join('')+[-1,0,1].map(i=>rc(-636,i*250-32,1272,64,b,0,'opacity=".55"')).join(''),`translate(${x} ${y}) rotate(${r}) scale(${z})`);
// Tokoh berbaring dilihat dari atas: tidur({who,...}, kaki x, kaki y, putaran)
const tidur=(o,x,y,r)=>g(figH({x:0,y:0,z:1.05,depan:1,ns:1,...o}),`translate(${x} ${y}) rotate(${r})`);
// Bunga dari atas
const bungaA=(x,y,z=1.25,f=P1)=>g([0,72,144,216,288].map(a=>g(p('M0 0C-26 -14 -22 -44 -4 -40Q0 -34 4 -40C22 -44 26 -14 0 0Z',f,`stroke="${N}" stroke-width="3"`),`rotate(${a})`)).join('')+c(0,0,11,Y1),`translate(${x} ${y}) scale(${z})`);
// Kepala sangat dekat (angle DETAIL): mukaDekat({who,mood}, x, y, zoom)
const mukaDekat=(o,x=960,y=540,z=6.6)=>g(kepH({depan:1,...o}),`translate(${x} ${y}) scale(${z}) translate(0 526)`);
// Celah pintu di depan kamera (angle INTIP). Taruh di pl(..., 1). x0..x1 = celah yang terlihat
const celahPintu=(x0=620,x1=1360,f=P1,f2='#d93f7a')=>rc(x0-1300,-300,1300,1800,f)+rc(x0-110,-300,110,1800,f2)+rc(x0-16,-300,18,1800,N)+rc(x1,-300,1300,1800,f)+rc(x1,-300,110,1800,f2)+rc(x1-2,-300,18,1800,N)+c(x0-130,610,42,Y1);
// Dua tangan tokoh memegang selembar gambar (angle MATA). isi = SVG di dalam foto, x -296..296, y -268..82
const fotoTangan=(isi,o={})=>{const f=o.baju||Y1,x=o.x??960,y=o.y??590;return g(orc(-330,-300,660,470,'#ffffff',10,9)+rc(-296,-268,592,350,o.latar||B5)+`<clipPath id="fT"><rect x="-296" y="-268" width="592" height="350"/></clipPath><g clip-path="url(#fT)">${isi}</g>`,`translate(${x} ${y}) rotate(${o.r??-3})`)
 +[-1,1].map(q=>g(limb('M330 660L120 170',f,150,9)+limb('M150 226L122 172',P4,150,9)+ol('M-40 60Q-70 -70 0 -130Q60 -160 120 -90Q200 10 190 130Q110 210 30 170Z',P4,9)+ol('M-20 -40Q-130 -70 -150 -20Q-150 24 -70 30L10 30Z',P4,8),`translate(${x+q*330} ${y+210}) scale(${q} 1)`)).join('')};
// Genangan air dan pantulannya (angle PANTUL). tokoh = SVG tokoh yang berdiri dengan kaki di y
const genangan=(tokoh,y=250,{air=P3,isi='',d='M120 640Q80 330 560 290Q960 230 1400 290Q1880 340 1800 660Q1760 1010 1100 1030Q200 1060 120 640Z'}={})=>`<clipPath id="kol"><path d="${d}"/></clipPath>`+p(d,air,`stroke="${N}" stroke-width="9"`)+`<g clip-path="url(#kol)">${isi}<g transform="translate(${(5*sin(TT*1.8)).toFixed(1)} ${2*y+40}) scale(1 -1)">${tokoh}</g>${[0,1,2].map(i=>{const k=(TT*.22+i/3)%1;return`<ellipse cx="960" cy="600" rx="${180+520*k}" ry="${50+150*k}" fill="none" stroke="#fff" stroke-width="6" opacity="${(.6*(1-k)).toFixed(2)}"/>`}).join('')}</g>`+tokoh;
