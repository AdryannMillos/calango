/* ---------- utilidades ---------- */
const $=id=>document.getElementById(id);
const TAU=Math.PI*2;
const trava=(v,a,b)=>v<a?a:v>b?b:v;
const mistura=(a,b,t)=>a+(b-a)*t;
const suave=(a,b,x)=>{const t=trava((x-a)/(b-a),0,1);return t*t*(3-2*t)};
/* gerador de sorte com semente: a mesma semente pinta sempre o mesmo desenho */
function sorte(semente){let s=semente>>>0||1;return()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const rgb=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
const cor=(c,a=1)=>`rgba(${c[0]|0},${c[1]|0},${c[2]|0},${a})`;
const entre=(a,b,t)=>[mistura(a[0],b[0],t),mistura(a[1],b[1],t),mistura(a[2],b[2],t)];
const tom=(h,k)=>{const c=rgb(h);return k>0?cor(entre(c,[255,244,220],k)):cor(entre(c,[24,10,18],-k))};
function tela(w,h){w=Math.max(1,Math.ceil(w));h=Math.max(1,Math.ceil(h));if(typeof document==='undefined')return new OffscreenCanvas(w,h);const c=document.createElement('canvas');c.width=w;c.height=h;return c}
const pincel=c=>{const g=c.getContext('2d');g.setTransform(1,0,0,1,0,0);g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';return g};

/* luz é calculada em escala linear e só no fim volta para a escala da tela */
const LIN=Float32Array.from({length:256},(_,i)=>{const v=i/255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4});
/* a curva final segura os claros, como um filme: nada estoura em branco chapado */
const SRGB=Uint8ClampedArray.from({length:4097},(_,i)=>{const x=i/1024,v=(1-Math.exp(-1.32*x))*1.03;return 255*(v<=.0031308?v*12.92:1.055*v**(1/2.4)-.055)+.5});
const paraTela=v=>SRGB[v<=0?0:v>=4?4096:v*1024|0];
const lin=h=>{const c=rgb(h);return[LIN[c[0]],LIN[c[1]],LIN[c[2]]]};

/* pinta em fatias curtas para a página não travar */
let prazo=0,folga=30,calmo=false;
const canal=new MessageChannel(),espera=[];
canal.port1.onmessage=()=>espera.shift()?.();
const pausa=()=>new Promise(r=>{const vai=()=>{prazo=performance.now()+folga;r()};if(calmo)setTimeout(vai,14);else{espera.push(vai);canal.port2.postMessage(0)}});
const cansou=()=>performance.now()>prazo;

/* ---------- ruídos que se repetem sem emenda (512 x 512) ---------- */
const TN=512,MN=511;
function nuvem(celulas,oitavas,semente,ganho=.5){
 const out=new Float32Array(TN*TN);let amp=1;
 const ix0=new Uint16Array(TN),ix1=new Uint16Array(TN),fx=new Float32Array(TN);
 for(let o=0,c=celulas;o<oitavas&&c<=TN/2;o++,c*=2,amp*=ganho){
  const r=sorte(semente+o*131),g=Float32Array.from({length:c*c},()=>r()),passo=c/TN;
  for(let x=0;x<TN;x++){const f=x*passo,i=f|0,t=f-i;ix0[x]=i;ix1[x]=(i+1)%c;fx[x]=t*t*t*(t*(t*6-15)+10)}
  for(let y=0,k=0;y<TN;y++){
   const a=ix0[y]*c,b=ix1[y]*c,ty=fx[y];
   for(let x=0;x<TN;x++,k++){const i=ix0[x],j=ix1[x],t=fx[x],u=g[a+i]+(g[a+j]-g[a+i])*t,v=g[b+i]+(g[b+j]-g[b+i])*t;out[k]+=(u+(v-u)*ty)*amp}
  }
 }
 let mi=1e9,ma=-1e9;for(const v of out){if(v<mi)mi=v;if(v>ma)ma=v}
 const e=1/(ma-mi);for(let i=0;i<out.length;i++)out[i]=(out[i]-mi)*e;
 return out;
}
/* células: distância ao centro mais perto (f1), folga até o segundo (borda) e a identidade de cada pedra */
function celulas(nx,ny,semente,torto,N=TN){
 const r=sorte(semente),px=[],py=[],pid=[];
 for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){px.push((i+.12+r()*.76)/nx);py.push((j+.12+r()*.76)/ny);pid.push(r())}
 const f1=new Float32Array(N*N),borda=new Float32Array(N*N),id=new Float32Array(N*N),e=TN/N;
 for(let y=0,k=0;y<N;y++)for(let x=0;x<N;x++,k++){
  let u=x/N,v=y/N;
  if(torto){u+=(liso(torto,x*e,y*e)-.5)*.9/nx;v+=(liso(torto,x*e+77,y*e+131)-.5)*.9/ny}
  const ci=Math.floor(u*nx),cj=Math.floor(v*ny);let a=9,b=9,q=0;
  for(let dj=-1;dj<=1;dj++)for(let di=-1;di<=1;di++){
   const i=ci+di,j=cj+dj,ii=((i%nx)+nx)%nx,jj=((j%ny)+ny)%ny,n=jj*nx+ii;
   const dx=(px[n]+(i-ii)/nx-u)*nx,dy=(py[n]+(j-jj)/ny-v)*ny,d=dx*dx+dy*dy;
   if(d<a){b=a;a=d;q=pid[n]}else if(d<b)b=d;
  }
  a=Math.sqrt(a);b=Math.sqrt(b);f1[k]=a;borda[k]=b-a;id[k]=q;
 }
 return{f1,borda,id};
}
const ponto=(t,u,v)=>t[(v&MN)*TN+(u&MN)];
function liso(t,u,v){
 const x=Math.floor(u),y=Math.floor(v),fx=u-x,fy=v-y,a=(y&MN)*TN,b=((y+1)&MN)*TN,i=x&MN,j=(x+1)&MN;
 const p=t[a+i]+(t[a+j]-t[a+i])*fx,q=t[b+i]+(t[b+j]-t[b+i])*fx;return p+(q-p)*fy;
}
/* as pedras grandes têm textura de 1024, para a rachadura não serrilhar */
const pontoG=(t,u,v)=>t[(Math.floor(v*2)&1023)*1024+(Math.floor(u*2)&1023)];
function lisoG(t,u,v){
 u*=2;v*=2;const x=Math.floor(u),y=Math.floor(v),fx=u-x,fy=v-y,a=(y&1023)*1024,b=((y+1)&1023)*1024,i=x&1023,j=(x+1)&1023;
 const p=t[a+i]+(t[a+j]-t[a+i])*fx,q=t[b+i]+(t[b+j]-t[b+i])*fx;return p+(q-p)*fy;
}
const R={}; // os ruídos usados por todos os materiais
function preparaRuidos(){
 R.fino=nuvem(64,3,11,.62);R.medio=nuvem(16,5,23,.55);R.grosso=nuvem(4,6,37,.52);R.largo=nuvem(3,4,41,.5);
 R.pedras=celulas(6,7,51,R.medio,1024);R.lajes=celulas(5,17,67,R.medio,1024);R.seixos=celulas(26,26,71,R.medio);R.graos=celulas(64,64,83);
}

/* ---------- distâncias ---------- */
/* distância de cada ponto até o ponto "fora" mais próximo (Felzenszwalb) */
function distancia(dentro,w,h){
 const INF=1e12,n=Math.max(w,h),f=new Float64Array(n),d=new Float64Array(n),v=new Int32Array(n),z=new Float64Array(n+1),out=new Float32Array(w*h);
 const passa=len=>{let k=0;v[0]=0;z[0]=-INF;z[1]=INF;
  for(let q=1;q<len;q++){let s;do{const r=v[k];s=(f[q]+q*q-f[r]-r*r)/(2*q-2*r)}while(s<=z[k]&&--k>-1);k++;v[k]=q;z[k]=s;z[k+1]=INF}
  k=0;for(let q=0;q<len;q++){while(z[k+1]<q)k++;const r=v[k];d[q]=(q-r)*(q-r)+f[r]}};
 for(let x=0;x<w;x++){for(let y=0;y<h;y++)f[y]=dentro[y*w+x]?1e9:0;passa(h);for(let y=0;y<h;y++)out[y*w+x]=d[y]}
 for(let y=0;y<h;y++){for(let x=0;x<w;x++)f[x]=out[y*w+x];passa(w);for(let x=0;x<w;x++)out[y*w+x]=Math.sqrt(Math.min(d[x],1e9))}
 return out;
}
/* desfoque suave: três passadas de média */
function borra(a,w,h,raio){
 let src=Float32Array.from(a),dst=new Float32Array(w*h);const k=1/(2*raio+1);
 for(let n=0;n<3;n++){
  for(let y=0;y<h;y++){const o=y*w;let s=src[o]*(raio+1);for(let i=1;i<=raio;i++)s+=src[o+Math.min(i,w-1)];
   for(let x=0;x<w;x++){dst[o+x]=s*k;s+=src[o+Math.min(x+raio+1,w-1)]-src[o+Math.max(x-raio,0)]}}
  for(let x=0;x<w;x++){let s=dst[x]*(raio+1);for(let i=1;i<=raio;i++)s+=dst[Math.min(i,h-1)*w+x];
   for(let y=0;y<h;y++){src[y*w+x]=s*k;s+=dst[Math.min(y+raio+1,h-1)*w+x]-dst[Math.max(y-raio,0)*w+x]}}
 }
 return src;
}
