/* ---------- bonecos: cada peça é pintada chapada e depois ganha volume e luz ---------- */
const LB={dir:norma([.34,-.72,.6]),sol:[1.42,1.28,1.06],ceu:[.5,.54,.64],rebote:[.34,.25,.2]};
const PECAS=new Set(); // todas as peças prontas, para o banho de cor de cada lugar
const KP=12; // pontos por unidade nas peças grandes (o jogo usa a versão pela metade)
/* boneco maior que o calango pinta direto no tamanho em que a tela mostra: em KP, o velho do saco parava o jogo por um segundo */
const PONTOS_DE={papafigo:4,moca:6,emparedada:5,perna:5,quibungo:5};let PONTOS=KP;
function noTamanho(q,pinta){const v=PONTOS;PONTOS=PONTOS_DE[q]||KP;try{pinta?.()}finally{PONTOS=v}}
function peca(w,h,ox,oy,pinta,{bojo=2,relevo=null,brilho=.2,duro=20,tinta=.62,escama=0,grao=.12,luz=LB}={}){
 const E=PONTOS,W=Math.ceil(w*E),H=Math.ceil(h*E),c=tela(W,H),g=pincel(c),prep=q=>{q.scale(E,E);q.translate(ox,oy);q.lineCap=q.lineJoin='round'};
 prep(g);pinta(g);
 const im=g.getImageData(0,0,W,H),px=im.data,m=new Uint8Array(W*H);for(let k=0;k<m.length;k++)m[k]=px[k*4+3]>120?1:0;
 const d=distancia(m,W,H),r=bojo*E;let A=new Float32Array(W*H);
 for(let k=0;k<A.length;k++){const t=Math.min(d[k]/r,1);A[k]=Math.sqrt(1-(1-t)*(1-t))*r*.9}
 A=borra(A,W,H,Math.max(1,Math.round(bojo*E*.09)));
 let B=null;if(relevo){const t=tela(W,H),q=pincel(t);q.fillStyle='#808080';q.fillRect(0,0,W,H);prep(q);relevo(q);const z=q.getImageData(0,0,W,H).data;B=new Float32Array(W*H);for(let k=0;k<B.length;k++)B[k]=(z[k*4]-128)/128*E*.55;B=borra(B,W,H,1)}
 for(let y=0,k=0;y<H;y++)for(let x=0;x<W;x++,k++){let a=A[k];if(B)a+=B[k];if(escama)a+=(1-Math.min(1,liso(R.graos.f1,x/E*escama*8,y/E*escama*8)*1.5))*E*.09;a+=(liso(R.fino,x*.9,y*.9)-.5)*grao*E*.3;A[k]=a}
 const L=luz.dir,s=luz.sol,u=luz.ceu,b=luz.rebote,hx=L[0],hy=L[1],hz=L[2]+1,hn=1/Math.hypot(hx,hy,hz);
 for(let y=0,k=0;y<H;y++)for(let x=0;x<W;x++,k++){
  const p=k*4;if(!px[p+3])continue;
  const e=x>0?A[k-1]:A[k],f=x<W-1?A[k+1]:A[k],t=y>0?A[k-W]:A[k],v=y<H-1?A[k+W]:A[k];
  let nx=(e-f)*.5,ny=(t-v)*.5,nz=1;const n=1/Math.sqrt(nx*nx+ny*ny+1);nx*=n;ny*=n;nz*=n;
  const sl=Math.max(0,nx*L[0]+ny*L[1]+nz*L[2]),up=.5-.5*ny,dn=Math.max(0,ny),ao=.66+.34*Math.min(1,d[k]/(E*.9)),sp=Math.max(0,(nx*hx+ny*hy+nz*hz)*hn)**duro*brilho;
  px[p]=paraTela((LIN[px[p]]*(sl*s[0]+up*u[0]+dn*b[0])+sp)*ao);px[p+1]=paraTela((LIN[px[p+1]]*(sl*s[1]+up*u[1]+dn*b[1])+sp*.95)*ao);px[p+2]=paraTela((LIN[px[p+2]]*(sl*s[2]+up*u[2]+dn*b[2])+sp*.85)*ao);
 }
 g.putImageData(im,0,0);
 return fecha({c,x:ox,y:oy,w:W/E,h:H/E},tinta,E);
}
/* gera o contorno de nanquim e as versões menores */
function fecha(p,tinta=.62,K=KP){
 const borda=e=>{const k=tela(p.c.width,p.c.height),g=k.getContext('2d');for(let i=0;i<20;i++){const a=i/20*TAU;g.drawImage(p.c,Math.cos(a)*e*K,Math.sin(a)*e*K)}g.globalCompositeOperation='source-in';g.fillStyle='#1b0f10';g.fillRect(0,0,k.width,k.height);return k};
 const metade=c=>{const m=tela(c.width/2,c.height/2);pincel(m).drawImage(c,0,0,m.width,m.height);return m};
 p.k=borda(tinta);p.f=borda(tinta*.55);if(K<KP){p.c2=p.c;p.k2=p.k;p.f2=p.f;PECAS.add(p);return p}p.c2=metade(p.c);p.k2=metade(p.k);p.f2=metade(p.f);
 if(ENXUTO){for(const k of['c','k','f']){const c=p[k];p[k]=p[k+'2']=E<3?metade(p[k+'2']):p[k+'2'];c.width=c.height=0}}
 PECAS.add(p);return p;
}
/* cola uma peça pronta em cima de outra */
function colar(base,extra,x,y,ang=0,tinta=.62){const g=pincel(base.c);g.scale(KP,KP);g.translate(base.x+x,base.y+y);g.rotate(ang);g.drawImage(extra.c,-extra.x,-extra.y,extra.w,extra.h);return fecha(base,tinta)}
let GRANDE=false; // o ateliê liga isto para usar as peças em tamanho cheio e na cor neutra
let ENXUTO=false; // bichos e chefes novos guardam só as versões menores: poupa memória, e o jogo nunca usa as grandes deles
/* cada lugar banha as peças na sua cor. Só se banha a peça na hora em que ela aparece ali */
let climaAtual='',corDoBanho='rgb(255,255,255)';
function tinge(p){if(!climaAtual)return p.c2;p.tc=climaAtual;const t=p.t||(p.t=tela(p.c2.width,p.c2.height)),g=t.getContext('2d');g.globalCompositeOperation='copy';g.drawImage(p.c2,0,0);g.globalCompositeOperation='multiply';g.fillStyle=corDoBanho;g.fillRect(0,0,t.width,t.height);g.globalCompositeOperation='destination-in';g.drawImage(p.c2,0,0);return t}
function bota(g,p,x,y,a=0,sx=1,sy=1,contorno=0){g.save();g.translate(x,y);if(a)g.rotate(a);if(sx!==1||sy!==1)g.scale(sx,sy);g.drawImage(contorno===1?(GRANDE?p.k:p.k2):contorno===2?(GRANDE?p.f:p.f2):(GRANDE?p.c:p.tc===climaAtual?p.t||p.c2:tinge(p)),-p.x,-p.y,p.w,p.h);g.restore()}
/* duas partes de um membro dobram sozinhas para a ponta chegar no alvo */
function dobra(sx,sy,tx,ty,a,b,lado){
 const dx=tx-sx,dy=ty-sy,d=trava(Math.hypot(dx,dy),Math.abs(a-b)+.02,a+b-.02),q=Math.atan2(dy,dx),k=Math.acos(trava((a*a+d*d-b*b)/(2*a*d),-1,1)),a1=q+lado*k,ex=sx+Math.cos(a1)*a,ey=sy+Math.sin(a1)*a,a2=Math.atan2(sy+Math.sin(q)*d-ey,sx+Math.cos(q)*d-ex);
 return{a1:a1-Math.PI/2,a2:a2-Math.PI/2,ex,ey,px:ex+Math.cos(a2)*b,py:ey+Math.sin(a2)*b};
}
/* desenha uma lista de peças: primeiro o contorno de todas, depois as cores */
function desenhaPecas(g,l){
 for(const i of l)i.f?i.f(g,0):bota(g,i.p,i.x,i.y,i.a||0,i.sx||1,i.sy||1,1);
 for(const i of l){if(i.f){i.f(g,1);continue}if(i.d)bota(g,i.p,i.x,i.y,i.a||0,i.sx||1,i.sy||1,2);bota(g,i.p,i.x,i.y,i.a||0,i.sx||1,i.sy||1)}
}
/* corda viva (cauda, rabo de escorpião): tubo de tiras com cores pré-calculadas */
function tabelaTubo(cores,tiras=7,luz=LB,brilho=0){
 return cores.map(h=>{const b=typeof h==='string'?lin(h):h;return Array.from({length:32},(_,q)=>{const a=q/32*TAU;return Array.from({length:tiras},(_,s)=>{const m=-1+2*(s+.5)/tiras,nz=Math.sqrt(1-m*m*.96),e=brilho&&Math.abs(m+.42)<.18?1+brilho:1;return luzir(b,-Math.sin(a)*m,Math.cos(a)*m,nz,luz,1.02*e*(.72+.28*nz))})})});
}
/* a mesma cauda, com mais anéis e escamas, para quando aparece de perto */
const amiuda=(p,k)=>{const o=[];for(let i=0;i<p.length-1;i++){const a=p[Math.max(0,i-1)],b=p[i],c=p[i+1],d=p[Math.min(p.length-1,i+2)];for(let j=0;j<k;j++){const t=j/k,f=q=>.5*(2*b[q]+(c[q]-a[q])*t+(2*a[q]-5*b[q]+4*c[q]-d[q])*t*t+(3*b[q]-a[q]-3*c[q]+d[q])*t*t*t);o.push({x:f('x'),y:f('y'),w:mistura(b.w,c.w,t)})}}o.push(p[p.length-1]);return o};
const amiudaCor=(cs,n)=>Array.from({length:n},(_,i)=>{const u=i/(n-1)*(cs.length-1),k=Math.min(cs.length-2,u|0);return entre(lin(cs[k]),lin(cs[k+1]),u-k)});
function tuboVivo(g,fase,pts,tab,vira=1){
 if(GRANDE&&tab.perto){pts=amiuda(pts,3);tab=tab.perto}
 if(!fase){g.strokeStyle='#1b0f10';g.lineCap=g.lineJoin='round';for(let i=0;i<pts.length-1;i++){g.lineWidth=pts[i].w+1.25;g.beginPath();g.moveTo(pts[i].x,pts[i].y);g.lineTo(pts[i+1].x,pts[i+1].y);g.stroke()}return}
 const n=pts.length,N=pts.map((p,i)=>{const a=pts[Math.max(0,i-1)],c=pts[Math.min(n-1,i+1)],d=Math.hypot(c.x-a.x,c.y-a.y)||1;return[-(c.y-a.y)/d,(c.x-a.x)/d]});
 for(let i=0;i<n-1;i++){
  const A=pts[i],B=pts[i+1],na=N[i],nb=N[i+1],q=((Math.round(Math.atan2(na[1]*0+B.y-A.y,(B.x-A.x)*vira)/TAU*32)%32)+32)%32,cs=tab[Math.min(tab.length-1,i*tab.length/(n-1)|0)][q],t=cs.length;
  for(let s=0;s<t;s++){const s0=-1+2*s/t-.03,s1=-1+2*(s+1)/t+.03,v=vira>0?1:-1;g.fillStyle=cs[s];g.beginPath();g.moveTo(A.x+na[0]*s0*v*A.w/2,A.y+na[1]*s0*v*A.w/2);g.lineTo(A.x+na[0]*s1*v*A.w/2,A.y+na[1]*s1*v*A.w/2);g.lineTo(B.x+nb[0]*s1*v*B.w/2+(B.x-A.x)*.04,B.y+nb[1]*s1*v*B.w/2+(B.y-A.y)*.04);g.lineTo(B.x+nb[0]*s0*v*B.w/2+(B.x-A.x)*.04,B.y+nb[1]*s0*v*B.w/2+(B.y-A.y)*.04);g.fill()}
 }
 if(tab.escamas){g.lineWidth=.16;for(let i=1;i<n-1;i+=2){const A=pts[i],a=N[i],m=pts[Math.min(n-1,i+2)],h=5;for(let s=0;s<h;s++){const u=-1+2*(s+((i>>1)&1?.5:0))/h,v=u+2/h;if(v>1.01)continue;g.strokeStyle=`rgba(6,20,60,${.34-.12*Math.abs(u+v)})`;g.beginPath();g.moveTo(A.x+a[0]*u*A.w/2,A.y+a[1]*u*A.w/2);g.quadraticCurveTo(mistura(A.x,m.x,.9)+a[0]*(u+v)*A.w/4,mistura(A.y,m.y,.9)+a[1]*(u+v)*A.w/4,A.x+a[0]*v*A.w/2,A.y+a[1]*v*A.w/2);g.stroke()}}}
}
