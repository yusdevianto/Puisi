// KUAS SENJA: cat air dan garis tinta, dilukis dengan kode (tanpa gambar AI atau stok).
// Satuan kanvas 1344x756; dikali KS menjadi 1920x1080. Semua acak memakai benih tetap supaya hasilnya selalu sama.
const KS=1920/1344;
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const jepit=(x,a=0,b=1)=>x<a?a:x>b?b:x;
const halus=(a,b,x)=>{x=jepit((x-a)/(b-a));return x*x*(3-2*x)};
const campur=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];
let benih=7;const acak=(a=1,b=0)=>{benih=(benih*16807)%2147483647;return b+(a-b)*(benih/2147483647)};

// ---- derau: petak 256x256 yang bersambung ----
const DR=(()=>{let s=9241;const r=()=>(s=(s*16807)%2147483647)/2147483647;const f=new Float32Array(65536);for(let i=0;i<65536;i++)f[i]=r();return f})();
function dr(x,y){let a=Math.floor(x),b=Math.floor(y),u=x-a,v=y-b;u=u*u*(3-2*u);v=v*v*(3-2*v);const x0=a&255,x1=(a+1)&255,y0=(b&255)<<8,y1=((b+1)&255)<<8,p=DR[y0|x0],q=DR[y1|x0];return p+(DR[y0|x1]-p)*u+(q+(DR[y1|x1]-q)*u-p-(DR[y0|x1]-p)*u)*v}
const fbm=(x,y)=>dr(x,y)*.52+dr(x*2.03+17,y*2.03+5)*.27+dr(x*4.1+3,y*4.1+41)*.14+dr(x*8.3+9,y*8.3+13)*.07;
const butir=(x,y)=>dr(x*1.15,y*1.15)*.6+dr(x*.5+90,y*.5+31)*.4;   // butiran kertas

// ---- bentuk: "x,y x,y !x,y" -> titik rapat; ! = sudut tajam ----
function kur(s,tutup=1){const P=s.trim().split(/\s+/).map(t=>{const c=t[0]=='!';const[x,y]=(c?t.slice(1):t).split(',').map(Number);return{x,y,c}}),n=P.length,o=[];
 const tg=i=>{const p=P[(i+n)%n];if(p.c)return[0,0];if(!tutup&&(i<=0||i>=n-1))return[0,0];const a=P[(i-1+n)%n],b=P[(i+1)%n];return[(b.x-a.x)/6,(b.y-a.y)/6]};
 for(let i=0;i<(tutup?n:n-1);i++){const a=P[i],b=P[(i+1)%n],L=Math.hypot(b.x-a.x,b.y-a.y),t0=tg(i),t1=tg((i+1)%n),m=v=>{const l=Math.hypot(...v)||1,k=Math.min(1,L*.45/l);return[v[0]*k,v[1]*k]},A=m(t0),B=m(t1),N=Math.max(2,Math.ceil(L/1.2));
  for(let j=0;j<N;j++){const t=j/N,u=1-t;o.push([u*u*u*a.x+3*u*u*t*(a.x+A[0])+3*u*t*t*(b.x-B[0])+t*t*t*b.x,u*u*u*a.y+3*u*u*t*(a.y+A[1])+3*u*t*t*(b.y-B[1])+t*t*t*b.y])}}
 if(!tutup)o.push([P[n-1].x,P[n-1].y]);return o}
const kotak=(x,y,w,h,g=0)=>{const r=()=>acak(g,-g);return[[x+r(),y+r()],[x+w+r(),y+r()],[x+w+r(),y+h+r()],[x+r(),y+h+r()]]};
const bulat=(x,y,a,b=a)=>[...Array(48)].map((_,i)=>[x+a*Math.cos(i*Math.PI/24),y+b*Math.sin(i*Math.PI/24)]);
const geserB=(P,x,y)=>P.map(q=>[q[0]+x,q[1]+y]);

const MC=new OffscreenCanvas(8,8),MX=MC.getContext('2d',{willReadFrequently:true});
class Lukis{
 // daerah [x0,y0,x1,y1] dalam satuan 1344x756; ss = kerapatan tambahan
 constructor(x0,y0,x1,y1,ss=1){this.x0=x0;this.y0=y0;this.x1=x1;this.y1=y1;this.k=KS*ss;this.W=Math.ceil((x1-x0)*this.k);this.H=Math.ceil((y1-y0)*this.k);this.d=new Float32Array(this.W*this.H*4)}
 _topeng(P,gambar,buram,pad){let a=1e9,b=1e9,c=-1e9,e=-1e9;for(const[x,y]of P){if(x<a)a=x;if(x>c)c=x;if(y<b)b=y;if(y>e)e=y}const k=this.k;pad+=buram*3+3;
  const X=Math.max(0,Math.floor((a-pad-this.x0)*k)),Y=Math.max(0,Math.floor((b-pad-this.y0)*k)),X2=Math.min(this.W,Math.ceil((c+pad-this.x0)*k)),Y2=Math.min(this.H,Math.ceil((e+pad-this.y0)*k)),w=X2-X,h=Y2-Y;if(w<1||h<1)return null;
  if(MC.width<w||MC.height<h){MC.width=Math.max(MC.width,w);MC.height=Math.max(MC.height,h)}
  const ambil=bl=>{MX.setTransform(1,0,0,1,0,0);MX.filter='none';MX.clearRect(0,0,w,h);MX.filter=bl>0?`blur(${(bl*k).toFixed(2)}px)`:'none';MX.setTransform(k,0,0,k,-this.x0*k-X,-this.y0*k-Y);MX.fillStyle=MX.strokeStyle='#000';gambar(MX);MX.filter='none';const s=MX.getImageData(0,0,w,h).data,m=new Uint8Array(w*h);for(let i=0;i<m.length;i++)m[i]=s[i*4+3];return m};
  return{X,Y,w,h,ambil}}
 // goyangan tepi: ambil topeng di titik yang digeser derau
 _baca(m,w,h,i,j,ux,uy,g){if(!g)return m[j*w+i]/255;const x=i+(dr(ux*.09+7,uy*.09)-.5)*g*this.k+(dr(ux*.35+7,uy*.35)-.5)*g*.5*this.k,y=j+(dr(ux*.09,uy*.09+50)-.5)*g*this.k+(dr(ux*.35,uy*.35+50)-.5)*g*.5*this.k;let a=Math.floor(x),b=Math.floor(y);if(a<0||b<0||a>=w-1||b>=h-1)return 0;const u=x-a,v=y-b,q=b*w+a;return((m[q]*(1-u)+m[q+1]*u)*(1-v)+(m[q+w]*(1-u)+m[q+w+1]*u)*v)/255}
 // sapuan cat air. o: ke (warna kedua), arah [x,y,x,y], ragam, tepi (pigmen mengumpul di tepi), butir, buram, op, goyang, pudar [x,y,x,y] (menghilang ke arah titik kedua), bercak (noda cat), cara: 'atas' | 'dalam' (hanya di atas cat yang ada) | 'kali' (lapisan bening menggelapkan)
 cat(P,warna,o={}){const B=o.buram||0,g=o.goyang??1.4,T=this._topeng(P,c=>{c.beginPath();P.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.closePath();c.fill()},B,4);if(!T)return this;
  const te=o.tepi??.35,m=T.ambil(B),mb=te?T.ambil(o.lebarTepi||2.2):null;return this._tuang(T,m,mb,warna,{...o,tepi:te,goyang:g})}
 _tuang(T,m,mb,warna,o){const{X,Y,w,h}=T,k=this.k,A=hex(warna),Z=o.ke?hex(o.ke):null,ar=o.arah,ra=o.ragam??.3,bu=o.butir??.16,op=o.op??1,sk=o.skala||34,n0=o.benih||0,cr=o.cara||'atas',D=this.d,g=o.goyang||0,te=o.tepi||0,pu=o.pudar,pl2=pu?(pu[2]-pu[0])**2+(pu[3]-pu[1])**2:1;let vx,vy,vl;if(ar){vx=ar[2]-ar[0];vy=ar[3]-ar[1];vl=vx*vx+vy*vy}
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){const ux=(X+i)/k+this.x0,uy=(Y+j)/k+this.y0;let a=this._baca(m,w,h,i,j,ux,uy,g);if(a<.004)continue;const q=((Y+j)*this.W+X+i)*4,da=D[q+3];if(cr!='atas'){if(da<.004)continue}
   const f=fbm(ux/sk+n0,uy/sk+n0*1.7);let e=(o.pekat??1)+ra*(f-.5)*2.4+bu*(butir(ux*1.4,uy*1.4)-.5)*2+(o.bercak??.3)*(fbm(ux/9+n0+5,uy/9+60)-.5);if(pu){a*=1-halus(0,1,((ux-pu[0])*(pu[2]-pu[0])+(uy-pu[1])*(pu[3]-pu[1]))/pl2);if(a<.004)continue}if(te){const b=this._baca(mb,w,h,i,j,ux,uy,g);e+=te*jepit((1-b)*2)*(.45+1.1*dr(ux*.12+3,uy*.12+8))}
   let C=A;if(Z){let t=ar?((ux-ar[0])*vx+(uy-ar[1])*vy)/vl:0;t+=(fbm(ux/26+n0+40,uy/26+9)-.5)*(o.luber??.7);C=campur(A,Z,halus(0,1,t))}
   if(e<.25)e=.25;a*=op;const r=255*Math.pow(C[0]/255,e),G=255*Math.pow(C[1]/255,e),b=255*Math.pow(C[2]/255,e);
   if(cr=='kali'){D[q]*=1-a*(1-r/255);D[q+1]*=1-a*(1-G/255);D[q+2]*=1-a*(1-b/255)}
   else if(cr=='dalam'){D[q]+=(r-D[q])*a;D[q+1]+=(G-D[q+1])*a;D[q+2]+=(b-D[q+2])*a}
   else{const na=a+da*(1-a);D[q]=(r*a+D[q]*da*(1-a))/na;D[q+1]=(G*a+D[q+1]*da*(1-a))/na;D[q+2]=(b*a+D[q+2]*da*(1-a))/na;D[q+3]=na}}
  return this}
 // garis: lebar berubah seperti tekanan pena. o: lancip (ujung meruncing), putus (kering), op, buram, cara
 garis(P,l,warna,o={}){const n=P.length,s0=o.benih??P[0][0]*.37,la=o.lancip??1;let L=0;const S=[0];for(let i=1;i<n;i++)S.push(L+=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));
  const T=this._topeng(P,c=>{c.lineCap='round';c.lineJoin='round';let i=0;while(i<n-1){let j=i+1;while(j<n-1&&S[j]-S[i]<1)j++;const s=(S[i]+S[j])/2,u=la?Math.min(1,.28+Math.min(s,L-s)/Math.min(12,L*.3+.1)):1;c.lineWidth=Math.max(.25,l*(.68+.62*dr(s*.07+s0,s0*3.1))*u);c.beginPath();c.moveTo(P[i][0],P[i][1]);for(let q=i+1;q<=j;q++)c.lineTo(P[q][0],P[q][1]);c.stroke();i=j}},o.buram||0,l+2);if(!T)return this;
  const m=T.ambil(o.buram||0),{X,Y,w,h}=T,k=this.k;
  if(o.putus)for(let j=0;j<h;j++)for(let i=0;i<w;i++){const ux=(X+i)/k+this.x0,uy=(Y+j)/k+this.y0;m[j*w+i]*=jepit(1.25-o.putus*2.2*butir(ux*1.9,uy*1.9))}
  return this._tuang(T,m,null,warna,{ragam:.25,butir:.12,goyang:o.goyang??.9,op:o.op??.96,cara:o.cara||'atas',tepi:0,ke:o.ke,arah:o.arah})}
 garisT(P,l,w,o){return this.garis([...P,P[0]],l,w,{lancip:0,...o})}
 // lukis bebas per titik: f(x,y) -> [r,g,b,a]
 titik(f){const D=this.d,k=this.k;for(let j=0,q=0;j<this.H;j++)for(let i=0;i<this.W;i++,q+=4){const v=f(i/k+this.x0,j/k+this.y0);D[q]=v[0];D[q+1]=v[1];D[q+2]=v[2];D[q+3]=v[3]}return this}
 async jadi(){const c=new OffscreenCanvas(this.W,this.H),x=c.getContext('2d'),I=x.createImageData(this.W,this.H),d=I.data,D=this.d;for(let i=0;i<D.length;i+=4){d[i]=D[i];d[i+1]=D[i+1];d[i+2]=D[i+2];d[i+3]=D[i+3]*255}x.putImageData(I,0,0);this.d=null;
 const b=new Uint8Array(await(await c.convertToBlob({type:'image/png'})).arrayBuffer());let t='';for(let i=0;i<b.length;i+=32768)t+=String.fromCharCode.apply(null,b.subarray(i,i+32768));
  return{png:btoa(t),x:this.x0*KS,y:this.y0*KS,w:this.W/this.k*KS,h:this.H/this.k*KS}}
}
// letakkan hasil lukisan di SVG (koordinat 1920x1080, bisa dipakai di dalam pl() milik mesin)
const tempel=(s,t='',e='')=>`<image href="${s.u}" x="${s.x.toFixed(2)}" y="${s.y.toFixed(2)}" width="${s.w.toFixed(2)}" height="${s.h.toFixed(2)}" preserveAspectRatio="none" decoding="sync" ${t?`transform="${t}"`:''} ${e}/>`;
