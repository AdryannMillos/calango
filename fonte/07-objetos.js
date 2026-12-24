/* ---------- objetos feitos à mão: barro, madeira, pano, pedra ---------- */
/* palavras do cenário: ficam prontas como figura, porque o ajudante que pinta as salas não enxerga as fontes da página */
const LETRAS={};
function fazLetras(){
 for(const[t,fonte,px,c]of[['CORDEL','700 5px "Work Sans",sans-serif',5,'#f0d9a8'],['FEIRA DE BARRO','400 6.2px Rye,Georgia,serif',6.2,'#3a1812']]){
  const k=12,m=pincel(tela(8,8));m.font=fonte;const w=Math.ceil(m.measureText(t).width+3),h=Math.ceil(px*1.8),f=tela(w*k,h*k),g=pincel(f);
  g.scale(k,k);g.font=fonte;g.textAlign='center';g.fillStyle=c;g.fillText(t,w/2,px*1.3);LETRAS[t]={t,c:f,w,h,b:px*1.3};
 }
}
const escreve=(g,t,x,y)=>{const l=LETRAS[t];if(l)g.drawImage(l.c,x-l.w/2,y-l.b,l.w,l.h)};
/* peça torneada (pote, moringa, vela): um perfil girado em volta do eixo */
function torno({h,raio,cor:pinta,luz,E,relevo=.35,brilho=.12,claro=1,sem=0}){
 let rm=0;for(let i=0;i<=40;i++)rm=Math.max(rm,raio(i/40));
 const m=2,W=rm*2+m*2,H=h+m*2,c=tela(W*E,H*E),g=c.getContext('2d'),im=g.createImageData(c.width,c.height),px=im.data,cx=W/2,L=luz.dir,s=luz.sol,k=luz.ceu,q=luz.rebote,o=[0,0,0],hz=L[2]+1,hn=1/Math.hypot(L[0],L[1],hz);
 for(let Y=0;Y<c.height;Y++){
  const y=(Y+.5)/E-m,v=y/h;if(v<0||v>1)continue;
  const r=raio(v),dr=(raio(Math.min(1,v+.01))-raio(Math.max(0,v-.01)))/(.02*h);
  for(let X=0;X<c.width;X++){
   const x=(X+.5)/E-cx,al=trava((r-Math.abs(x))*E+.5,0,1);if(al<=0)continue;
   const t=trava(x/r,-1,1),a=Math.asin(t);
   const u=a*rm,hb=(X,Y)=>liso(R.medio,(X+sem*41)*3,(Y+sem*13)*3)*.7+ponto(R.fino,X*5+sem*7,Y*5)*.3,b0=hb(u,y),bx=(hb(u+.5,y)-b0)*relevo*5,by=(hb(u,y+.5)-b0)*relevo*5;
   let nx=t-bx,ny=-dr-by,nz=Math.sqrt(1-t*t)+.02;const n=1/Math.hypot(nx,ny,nz);nx*=n;ny*=n;nz*=n;
   pinta(o,a/Math.PI,v,x,y);
   const sl=Math.max(0,nx*L[0]+ny*L[1]+nz*L[2]),up=.5-.5*ny,dn=Math.max(0,ny),ao=(.55+.45*suave(0,.22,1-Math.abs(t)))*(1-.35*suave(.8,1,v))*claro,sp=Math.max(0,(nx*L[0]+ny*L[1]+nz*hz)*hn)**22*brilho,p=(Y*c.width+X)*4;
   px[p]=paraTela((o[0]*(sl*s[0]+up*k[0]+dn*q[0])+sp*s[0])*ao);px[p+1]=paraTela((o[1]*(sl*s[1]+up*k[1]+dn*q[1])+sp*s[1])*ao);px[p+2]=paraTela((o[2]*(sl*s[2]+up*k[2]+dn*q[2])+sp*s[2])*ao);px[p+3]=al*255;
  }
 }
 g.putImageData(im,0,0);return{c,x:cx,y:h+m,E,w:W,h:H};
}
const PERFIL={
 pote:v=>v<.07?.62+.1*Math.sin(v/.07*Math.PI):v<.14?.6-.08*suave(.07,.14,v):mistura(.52,1,Math.sin(suave(.14,.52,v)*Math.PI/2))*(1-.46*suave(.5,1,v)**1.6),
 moringa:v=>v<.05?.3:v<.3?.22+.05*Math.sin(v*9):mistura(.24,1,Math.sin(suave(.3,.62,v)*Math.PI/2))*(1-.42*suave(.62,1,v)**1.8),
 panela:v=>v<.12?.86+.05*Math.sin(v/.12*Math.PI):.84+.16*Math.sin(suave(.12,.5,v)*Math.PI/2)-.4*suave(.5,1,v)**2,
 emborcado:v=>mistura(.62,1,suave(0,.55,v))*(v>.88?1.05:1)
};
/* barro cozido com pintura de tauá: linhas, ziguezague, pingos e folhas */
function barroPintado(estilo,base='#b5623a',tinta='#f0dcc0'){
 const b=lin(base),t=lin(tinta),e=lin('#5b2a1c'),p2=lin('#7a2f22');
 return(o,u,v)=>{
  const mancha=liso(R.medio,u*150+estilo*50,v*160);for(let i=0;i<3;i++)o[i]=b[i]*(.78+.44*mancha);
  const f=(x,n)=>{const z=x*n;return Math.abs(z-Math.floor(z)-.5)*2};let m=0,cr=t;
  if(estilo===1){if(Math.abs(v-.36)<.012||Math.abs(v-.6)<.012)m=1;const z=f(u,9);if(v>.385&&v<.575&&Math.abs(v-.48-(z-.5)*.13)<.018)m=1;if(v>.385&&v<.575&&f(u+.055,9)<.16&&Math.abs(v-.48)<.018)m=1;if(v>.62&&v<.645){m=1;cr=p2}}
  else if(estilo===2){if(Math.abs(v-.3)<.01||Math.abs(v-.33)<.007||Math.abs(v-.66)<.01)m=1;const a=(u*7)%1,q=Math.abs(((a+1)%1)-.5)*2,r=Math.abs(v-.49)/.13;if(r<1&&Math.abs(q-.5)<(1-r*r)*.34&&(q*9+v*60)%1>.22)m=1}
  else if(estilo===3){if(v>.4&&v<.56){cr=e;m=.75}if(Math.abs(v-.4)<.01||Math.abs(v-.56)<.01){cr=t;m=1}const q=f(u,12),r=(v-.48)/.045;if(q*q*3+r*r<.6){cr=t;m=1}}
  else if(estilo===4){if(v<.1){cr=e;m=.5}}
  if(m){const g=m*suave(.18,.42,liso(R.fino,u*160,v*170+estilo*30));for(let i=0;i<3;i++)o[i]=mistura(o[i],cr[i],g)}
 };
}
const pote=(h,l,estilo,luz,E,{perfil='pote',base,sem=1}={})=>{const f=PERFIL[perfil],p=torno({h,raio:v=>f(v)*l/2,cor:barroPintado(estilo,base),luz,E,sem});
 if(perfil!=='emborcado'){const g=pincel(p.c);g.scale(E,E);const r=f(.03)*l/2,y=2+h*.035;g.fillStyle=luzir(lin(base||'#b5623a'),0,-.9,.4,luz,1);g.beginPath();g.ellipse(p.x,y,r*.98,r*.2,0,0,TAU);g.fill();const q=g.createLinearGradient(0,y-r*.16,0,y+r*.16);q.addColorStop(0,'rgb(20,9,8)');q.addColorStop(1,luzir(lin('#6b3a26'),0,.3,.6,luz,.6));g.fillStyle=q;g.beginPath();g.ellipse(p.x,y,r*.84,r*.145,0,0,TAU);g.fill()}
 return p};

/* tábua com veio, nó e quina gasta */
function tabua(g,x,y,w,h,luz,sem,{cor:c='#8a6444',k=1,pregos=true}={}){
 const r=sorte(sem*19+w*7|0),b=lin(c),q=g.createLinearGradient(0,y,0,y+h);
 q.addColorStop(0,luzir(b,luz.dir[0]*.2,-.85,.5,luz,1.1*k));q.addColorStop(.16,luzir(b,0,-.25,.95,luz,.95*k));q.addColorStop(.85,luzir(b,0,.1,.98,luz,.72*k));q.addColorStop(1,luzir(b,0,.7,.6,luz,.45*k));
 g.save();g.beginPath();const e=.5;g.moveTo(x+e*r(),y+r()*e);for(let i=1;i<=6;i++)g.lineTo(x+w*i/6-(i===6?e*r():0),y+(r()-.5)*e*.6);g.lineTo(x+w-r()*e,y+h-r()*e);for(let i=5;i>=0;i--)g.lineTo(x+w*i/6+(i?0:e*r()),y+h+(r()-.5)*e*.6);g.closePath();g.fillStyle=q;g.fill();g.clip();
 const n=Math.max(4,h*2.4|0);for(let i=0;i<n;i++){const yy=y+(i+r())*h/n;g.strokeStyle=r()<.62?`rgba(34,16,10,${.14+r()*.28})`:`rgba(255,226,180,${.05+r()*.14})`;g.lineWidth=.16+r()*.34;g.beginPath();g.moveTo(x,yy);const a=(r()-.5)*1.1;g.bezierCurveTo(x+w*.3,yy+a,x+w*.6,yy-a,x+w,yy+(r()-.5)*.8);g.stroke()}
 if(w>14&&r()<.75){const kx=x+w*(.2+r()*.6),ky=y+h*(.35+r()*.3);for(let i=3;i>0;i--){g.fillStyle=`rgba(${40+i*12},${20+i*7},${12+i*4},.6)`;g.beginPath();g.ellipse(kx,ky,i*.62,i*.34,0,0,TAU);g.fill()}}
 g.restore();
 if(pregos)for(const px of[x+1.6,x+w-1.6]){g.fillStyle='rgba(20,12,10,.8)';g.beginPath();g.arc(px,y+h*.45,.42,0,TAU);g.fill();g.fillStyle='rgba(255,235,210,.5)';g.fillRect(px-.2,y+h*.45-.34,.24,.2)}
}
const vara=(g,x0,y0,x1,y1,w,luz,sem,c='#7d6350')=>{const n=6,r=sorte(sem*7+3),p=[];for(let i=0;i<=n;i++){const t=i/n;p.push({x:mistura(x0,x1,t)+(r()-.5)*w*.35,y:mistura(y0,y1,t)+(r()-.5)*w*.2,w:w*(1-.16*t)})}tubo(g,p,{cor:lin(c),luz,tiras:8,ponta:false,variar:.2,sem})};
/* corda torcida entre pontos */
function corda(g,pts,w,luz,c='#c9ab78'){const b=lin(c);for(const[lw,k]of[[w*1.35,.3],[w,.95]]){g.strokeStyle=luzir(b,0,-.3,.9,luz,k);g.lineWidth=lw;g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.stroke()}
 g.strokeStyle='rgba(60,34,18,.55)';g.lineWidth=w*.22;for(let i=0;i<pts.length-1;i++){const[a,c0]=pts[i],[d,e]=pts[i+1],l=Math.hypot(d-a,e-c0),n=Math.max(1,l/(w*.8)|0);for(let j=0;j<n;j++){const t=(j+.5)/n,x=mistura(a,d,t),y=mistura(c0,e,t),an=Math.atan2(e-c0,d-a)+.9;g.beginPath();g.moveTo(x-Math.cos(an)*w*.45,y-Math.sin(an)*w*.45);g.lineTo(x+Math.cos(an)*w*.45,y+Math.sin(an)*w*.45);g.stroke()}}}
const caida=(x0,y0,x1,y1,b,n=14)=>Array.from({length:n+1},(_,i)=>{const t=i/n;return[mistura(x0,x1,t),mistura(y0,y1,t)+b*4*t*(1-t)]});
/* pano de chita: vermelho com flores */
function chita(E,f='#b8322c'){const n=16,c=tela(n*E,n*E),g=pincel(c);g.scale(E,E);g.fillStyle=f;g.fillRect(0,0,n,n);const r=sorte(12);
 const flor=(x,y,s,c1,c2)=>{for(const dx of[-n,0,n])for(const dy of[-n,0,n]){g.save();g.translate(x+dx,y+dy);g.fillStyle='#2f6a43';for(const a of[.6,2.6,4.6]){g.save();g.rotate(a);g.beginPath();g.ellipse(s*1.35,0,s*.6,s*.26,0,0,TAU);g.fill();g.restore()}for(let i=0;i<6;i++){g.save();g.rotate(i/6*TAU);g.fillStyle=c1;g.beginPath();g.ellipse(s*.6,0,s*.52,s*.36,0,0,TAU);g.fill();g.fillStyle=c2;g.beginPath();g.ellipse(s*.4,0,s*.22,s*.1,0,0,TAU);g.fill();g.restore()}g.fillStyle='#f4c542';g.beginPath();g.arc(0,0,s*.28,0,TAU);g.fill();g.restore()}};
 flor(4,4,2.6,'#f6e3cf','#e59aa0');flor(12,12,2.6,'#f3b63f','#d9652c');flor(12.5,4,1.5,'#f2d7d0','#d86a80');flor(4,12.5,1.5,'#f6e3cf','#e59aa0');return c}

/* folheto de cordel com capa em xilogravura */
function folheto(g,x,y,w,h,n,ang=0){
 g.save();g.translate(x,y);g.rotate(ang);g.fillStyle=['#e9dcbc','#e6c9a0','#d9d3b4','#e7b9a4'][n%4];g.fillRect(-w/2,0,w,h);g.strokeStyle='rgba(60,34,20,.5)';g.lineWidth=.18;g.strokeRect(-w/2,0,w,h);
 g.fillStyle='#2a1812';g.fillRect(-w*.36,h*.07,w*.72,h*.07);g.fillRect(-w*.26,h*.17,w*.52,h*.04);
 g.save();g.translate(0,h*.6);const s=w*.3;
 if(n%4===0){g.beginPath();g.arc(0,0,s*.62,0,TAU);g.fill();for(let i=0;i<10;i++){g.save();g.rotate(i/10*TAU);g.beginPath();g.moveTo(s*.72,-s*.13);g.lineTo(s*1.15,0);g.lineTo(s*.72,s*.13);g.fill();g.restore()}}
 else if(n%4===1){g.fillRect(-s*.16,-s,s*.32,s*2);g.fillRect(-s*.8,-s*.6,s*.26,s*.9);g.fillRect(-s*.8,s*.1,s*.8,s*.24);g.fillRect(s*.54,-s*.3,s*.26,s*.8);g.fillRect(0,s*.3,s*.8,s*.24)}
 else if(n%4===2){g.beginPath();g.ellipse(-s*.1,0,s*.7,s*.24,.1,0,TAU);g.fill();g.beginPath();g.arc(s*.7,-s*.12,s*.26,0,TAU);g.fill();g.lineWidth=s*.16;g.strokeStyle='#2a1812';g.beginPath();g.moveTo(-s*.7,0);g.quadraticCurveTo(-s*1.2,-s*.2,-s*.9,-s*.8);g.moveTo(-s*.3,0);g.lineTo(-s*.5,s*.6);g.moveTo(s*.3,0);g.lineTo(s*.5,s*.6);g.stroke()}
 else{g.beginPath();g.moveTo(-s,s*.4);g.quadraticCurveTo(0,-s*1.5,s,s*.4);g.fill();g.fillRect(-s*1.2,s*.35,s*2.4,s*.2)}
 g.restore();g.restore();
}
/* lamparina de lata; a chama é desenhada ao vivo */
function lamparina(alt,luz,E){return pranchaDe(alt*1.2,alt*1.35,E,alt*.6,alt*1.25,g=>{
 const w=alt*.62,h=alt*.62,q=g.createLinearGradient(-w/2,0,w/2,0),b=lin('#a7a29a'),lx=luz.dir[0];
 for(let i=0;i<=8;i++){const s=-1+i/4;q.addColorStop(i/8,luzir(b,s,-.1,Math.sqrt(1-s*s*.98),luz,i%3===1?1.2:.9))}
 g.fillStyle=q;g.fillRect(-w/2,-h,w,h);g.fillStyle='#b9402f';g.fillRect(-w/2,-h*.72,w,h*.42);g.fillStyle='#f0c84a';g.beginPath();g.arc(0,-h*.51,h*.15,0,TAU);g.fill();
 g.fillStyle='rgba(20,10,8,.35)';g.fillRect(-w/2,-h,w*.22,h);g.fillStyle='rgba(255,250,235,.28)';g.fillRect(lx>0?w*.16:-w*.3,-h,w*.12,h);
 g.fillStyle=luzir(b,0,-.9,.4,luz,1.1);g.beginPath();g.ellipse(0,-h,w/2,w*.12,0,0,TAU);g.fill();g.fillStyle=luzir(b,.2,-.3,.8,luz,.7);g.fillRect(-alt*.055,-h-alt*.16,alt*.11,alt*.17);
 g.strokeStyle=luzir(b,0,-.2,.9,luz,.8);g.lineWidth=alt*.05;g.beginPath();g.arc(-w*.62,-h*.5,h*.26,Math.PI*.5,Math.PI*1.5);g.stroke();
 manchar(g,alt*1.2,alt*1.35,-alt*.6,-alt*1.25,{forca:.35,cor:[90,44,20],f:4});
 })}
/* caveira de boi */
function caveira(larg,luz,E){return pranchaDe(larg*2.1,larg*1.62,E,larg*1.05,larg*1.5,g=>{
 const s=larg/40,o=lin('#e6dac0'),ch=lin('#8b7a66');g.scale(s,s);
 for(const l of[-1,1]){const p=[];for(let i=0;i<=12;i++){const t=i/12;p.push({x:l*(9+t*25+Math.sin(t*2.2)*3),y:-34-Math.sin(t*2.4)*5-t*t*9,w:6*(1-t*.86)})}tubo(g,p,{cor:ch,luz,tiras:12,variar:.3,sem:l+4})}
 const pinta=(f,k)=>{g.fillStyle=f;g.fill()};
 const q=g.createLinearGradient(-13,-40,13,0);const E0=luz.dir[0]>0;q.addColorStop(E0?1:0,luzir(o,luz.dir[0]*.8,-.4,.5,luz,1));q.addColorStop(.5,luzir(o,0,-.2,1,luz,.85));q.addColorStop(E0?0:1,luzir(o,-luz.dir[0]*.8,0,.5,luz,.7));
 g.beginPath();g.moveTo(-9,-38);g.quadraticCurveTo(0,-42,9,-38);g.quadraticCurveTo(15,-33,13,-27);g.quadraticCurveTo(9,-22,8.4,-13);g.quadraticCurveTo(8.6,-4,5.6,-1);g.quadraticCurveTo(0,1.5,-5.6,-1);g.quadraticCurveTo(-8.6,-4,-8.4,-13);g.quadraticCurveTo(-9,-22,-13,-27);g.quadraticCurveTo(-15,-33,-9,-38);pinta(q);
 for(const l of[-1,1]){g.fillStyle='#1c100e';g.beginPath();g.ellipse(l*8.6,-27.4,3.4,4.1,l*.4,0,TAU);g.fill();g.strokeStyle=luzir(o,0,-.7,.6,luz,1);g.lineWidth=.9;g.beginPath();g.ellipse(l*8.6,-27.4,3.9,4.6,l*.4,Math.PI*1.05,Math.PI*1.95);g.stroke();g.fillStyle='#24140f';g.beginPath();g.ellipse(l*2.5,-6.6,1.5,4.4,l*.18,0,TAU);g.fill()}
 g.strokeStyle='rgba(70,44,30,.55)';g.lineWidth=.45;g.beginPath();g.moveTo(0,-39);g.bezierCurveTo(1.6,-31,-1.4,-24,.3,-14);g.moveTo(-4,-37);g.lineTo(-5,-31);g.moveTo(5,-20);g.lineTo(3.6,-14);g.stroke();
 for(let i=-4;i<=4;i++){g.fillStyle=luzir(o,i*.12,.1,.9,luz,.9);g.fillRect(i*1.15-.45,-.7,.9,2)}
 g.scale(1/s,1/s);manchar(g,larg*2.1,larg*1.62,-larg*1.05,-larg*1.5,{forca:.4,cor:[92,56,32],f:3});
 })}
/* placa de madeira. seta: 1 direita, -1 esquerda, 'c' para cima, 'b' para baixo */
function placa(luz,E,seta){return pranchaDe(40,40,E,20,37,g=>{
 vara(g,-1,3,.6,-22,3.4,luz,4);comSombra(g,40,40,-20,-37,E,1,1.6,1.6,.5,q=>{tabua(q,-14,-27,28,6.6,luz,3);tabua(q,-13,-20.2,27,6.2,luz,8,{cor:'#7d5a3e'})});
 g.fillStyle='rgba(38,18,12,.82)';for(const[y,l0]of[[-24.6,20],[-22.8,15],[-17.6,18]]){const cima=seta==='c'||seta==='b',l=cima?l0-6:l0,fim=cima?l-12.4:l/2;let x=fim-l;const r=sorte(y*-10|0);while(x<fim){const w=1.2+r()*2.6;g.fillRect(x,y,Math.min(w,fim-x),.85);x+=w+.8}}
 if(seta==='c'){g.fillStyle='rgba(178,50,34,.92)';g.beginPath();g.moveTo(8.6,-26.2);for(const[x,y]of[[12.4,-21.4],[10,-21.4],[10,-15],[7.2,-15],[7.2,-21.4],[4.8,-21.4]])g.lineTo(x,y);g.fill()}
 else if(seta==='b'){g.fillStyle='rgba(178,50,34,.92)';g.beginPath();g.moveTo(8.6,-14.6);for(const[x,y]of[[12.4,-19.4],[10,-19.4],[10,-25.8],[7.2,-25.8],[7.2,-19.4],[4.8,-19.4]])g.lineTo(x,y);g.fill()}
 else if(seta){g.fillStyle='rgba(178,50,34,.9)';g.beginPath();const d=seta;g.moveTo(d*11,-16.9);g.lineTo(d*7.4,-19);g.lineTo(d*7.4,-14.8);g.fill()}
 })}
/* cerca de varas trançadas (faxina) */
function cerca(larg,alt,sem,luz,E){return pranchaDe(larg+8,alt+10,E,larg/2+4,alt+5,g=>{const r=sorte(sem*23);for(let x=-larg/2;x<larg/2;x+=2.1+r()*1.1)vara(g,x,3,x+(r()-.5)*3,-alt*(.72+r()*.3),1.5+r()*.8,luz,x*3+99|0,r()<.5?'#7a6656':'#8d7660');for(const y of[-alt*.24,-alt*.58])vara(g,-larg/2-2,y+r()*2,larg/2+2,y+(r()-.5)*2,1.7,luz,y+88|0,'#6f5a48')})}

/* a casa-pote: um pote gigante com porta, janela e chapéu de palha por tampa */
function casaPote(h,l,estilo,luz,E,{porta=0,janela=-1,sem=2}={}){
 const p=pote(h,l,estilo,luz,E,{sem}),g=pincel(p.c);g.scale(E,E);g.translate(p.x,p.y);
 const arco=(x,y,w,a,f)=>{g.beginPath();g.moveTo(x-w/2,y);g.lineTo(x-w/2,y-a+w/2);g.arc(x,y-a+w/2,w/2,Math.PI,0);g.lineTo(x+w/2,y);g.closePath();g.fillStyle=f;g.fill()};
 const beiral=luzir(lin('#d9b48a'),luz.dir[0]*.4,-.6,.7,luz,.95),px=l*.02+porta;
 arco(px,-1.5,17.5,30,beiral);const q=g.createLinearGradient(0,-30,0,0);q.addColorStop(0,'#2a120c');q.addColorStop(.6,'#5a2a14');q.addColorStop(1,'#8a4a1e');arco(px,-1.5,14,27.5,q);
 const br=g.createRadialGradient(px+2,-12,0,px+2,-12,13);br.addColorStop(0,'rgba(255,190,96,.75)');br.addColorStop(1,'rgba(255,150,60,0)');g.save();g.beginPath();g.rect(px-7,-29,14,27.5);g.clip();g.fillStyle=br;g.fillRect(px-14,-30,28,30);
 // cortina de chita na porta
 g.fillStyle=g.createPattern(chita(4),'repeat');g.save();g.scale(.25,.25);g.beginPath();g.moveTo((px-7)*4,-29*4);g.lineTo((px+7)*4,-29*4);g.lineTo((px+7)*4,-20*4);g.quadraticCurveTo((px-1)*4,-18*4,(px-3.4)*4,-3*4);g.lineTo((px-7)*4,-2*4);g.fill();g.restore();g.restore();
 for(let i=0;i<4;i++){g.strokeStyle='rgba(40,8,8,.35)';g.lineWidth=.5;g.beginPath();g.moveTo(px-6+i*2.2,-29);g.quadraticCurveTo(px-6+i*1.4,-16,px-6.4+i*.8,-4);g.stroke()}
 if(janela>-1){const jx=l*.27,jy=-h*.5;g.fillStyle=beiral;g.beginPath();g.ellipse(jx,jy,5.6,6,0,0,TAU);g.fill();const z=g.createRadialGradient(jx,jy+1,0,jx,jy,5);z.addColorStop(0,'#ffcf72');z.addColorStop(1,'#a4501c');g.fillStyle=z;g.beginPath();g.ellipse(jx,jy,4,4.4,0,0,TAU);g.fill();g.strokeStyle=luzir(lin('#6b4a34'),0,-.3,.9,luz,.8);g.lineWidth=.9;g.beginPath();g.moveTo(jx-4,jy);g.lineTo(jx+4,jy);g.moveTo(jx,jy-4.4);g.lineTo(jx,jy+4.4);g.stroke()}
 return p;
}
/* chapéu de palha gigante: vira telhado */
function chapeuPalha(l,luz,E){const h=l*.34;return pranchaDe(l*1.1,h*1.7,E,l*.55,h*1.35,g=>{
 const b=lin('#d8b66e'),r=sorte(4);
 for(let i=0;i<30;i++){const s=-1+i/14.5,w=l/2;g.strokeStyle=luzir(b,s*.8,-.55,.5,luz,.85+(i&1)*.12);g.lineWidth=l/26;g.beginPath();g.moveTo(s*l*.2,-h*.35);g.quadraticCurveTo(s*l*.34,-h*.18,s*w*.98,h*.08+Math.sqrt(Math.max(0,1-s*s))*h*.13);g.stroke()}
 const q=g.createLinearGradient(-l*.22,0,l*.22,0);for(let i=0;i<=6;i++){const s=-1+i/3;q.addColorStop(i/6,luzir(b,s,-.25,Math.sqrt(1-s*s*.96),luz,1))}
 g.fillStyle=q;g.beginPath();g.moveTo(-l*.215,-h*.22);g.bezierCurveTo(-l*.2,-h*1.05,-l*.12,-h*1.16,-l*.04,-h*1.02);g.quadraticCurveTo(0,-h*.95,l*.04,-h*1.02);g.bezierCurveTo(l*.12,-h*1.16,l*.2,-h*1.05,l*.215,-h*.22);g.quadraticCurveTo(0,-h*.06,-l*.215,-h*.22);g.fill();
 g.strokeStyle='#8e2f28';g.lineWidth=h*.13;g.beginPath();g.moveTo(-l*.21,-h*.3);g.quadraticCurveTo(0,-h*.14,l*.21,-h*.3);g.stroke();
 g.globalCompositeOperation='source-atop';for(let i=0;i<240;i++){const x=(r()-.5)*l,y=-h*1.1+r()*h*1.4;g.strokeStyle=r()<.5?'rgba(94,58,20,.25)':'rgba(255,240,190,.22)';g.lineWidth=.3;g.beginPath();g.moveTo(x,y);g.lineTo(x+(r()<.5?2:-2),y+1.5);g.stroke()}
 })}
/* toldo de pano da banca */
function toldo(g,x0,x1,y,h,luz,sem,cs=['#c33a2e','#f0e2c4']){const n=9;for(let i=0;i<n;i++){const a=mistura(x0,x1,i/n),b=mistura(x0,x1,(i+1)/n),m=(a+b)/2,q=g.createLinearGradient(0,y,0,y+h),c=lin(cs[i&1]);q.addColorStop(0,luzir(c,0,-.9,.4,luz,1));q.addColorStop(.72,luzir(c,(i&1?.2:-.2),-.4,.8,luz,.85));q.addColorStop(1,luzir(c,0,.2,.9,luz,.62));
  g.fillStyle=q;const t=(x0+x1)/2,f=.8;g.beginPath();g.moveTo(mistura(t,a,f),y);g.lineTo(mistura(t,b,f),y);g.lineTo(b,y+h*.72);g.quadraticCurveTo(m,y+h*1.22,a,y+h*.72);g.fill();g.strokeStyle='rgba(50,14,10,.25)';g.lineWidth=.35;g.beginPath();g.moveTo(mistura(t,b,f),y);g.lineTo(b,y+h*.72);g.stroke()}}
/* banca do cordelista */
function banca(luz,E){return pranchaDe(96,70,E,48,64,g=>{
 vara(g,-38,3,-37,-50,3.2,luz,2);vara(g,38,3,37,-50,3.2,luz,6);vara(g,-41,-48,41,-48,2.6,luz,9);
 corda(g,caida(-37,-39,37,-39,2.6),.55,luz);
 comSombra(g,96,70,-48,-64,E,1,2.4,2.6,.55,q=>toldo(q,-46,46,-56,15,luz,1));
 for(const[x,s]of[[30,1],[37,.8]])por(g,pote(12*s+4,11*s,x===30?3:2,luz,E,{sem:x}),x,3);
 // caixa de fósforo virada: o balcão
 comSombra(g,96,70,-48,-64,E,1,1,2,.5,q=>{q.fillStyle=luzir(lin('#c9a46c'),0,-.9,.5,luz,1);q.fillRect(-35,-14.5,27,3);const z=q.createLinearGradient(0,-12,0,2);z.addColorStop(0,luzir(lin('#d8b67c'),0,-.1,1,luz,.95));z.addColorStop(1,luzir(lin('#a57f50'),0,.1,1,luz,.6));q.fillStyle=z;q.fillRect(-34,-12,25,14.5);q.fillStyle='#8f2f28';q.fillRect(-34,-8.6,25,7);q.fillStyle='#f0d9a8';escreve(q,'CORDEL',-21.5,-3.4)});
 for(let i=0;i<5;i++){g.fillStyle=['#e9dcbc','#e6c9a0','#d9d3b4','#e7b9a4','#efe4c8'][i];g.save();g.translate(-27+(i&1)*.6,-14.6-i*.85);g.fillRect(-4,-.8,8.4,.8);g.restore()}
 folheto(g,-14,-21.6,6.4,7.6,0,-.14);
 })}
const varal=[[-28,0],[-17.5,1],[-6.5,2],[5,3],[16.5,0],[27,2]];

/* cacimba: boca de pedra, forquilhas e roldana */
function cacimba(luz,E){return pranchaDe(92,74,E,46,66,g=>{
 vara(g,-31,4,-29,-50,4,luz,11);vara(g,31,4,29,-50,4,luz,14);vara(g,-35,-46.2,35,-46.6,3.6,luz,17);
 for(const l of[-1,1])vara(g,l*29,-34,l*17,-47,2.2,luz,20+l);
 const r=sorte(8),seixo=(l,h,q)=>torno({h,raio:v=>Math.sqrt(Math.max(0,1-(2*v-1)**2))**.8*l/2+.01,cor:o=>{const c=lin(q);o[0]=c[0];o[1]=c[1];o[2]=c[2]},luz,E,relevo:.7,sem:l*7|0});
 for(const f of[0,1])for(let i=0;i<5;i++)for(const l of[-1,1])por(g,seixo(8.5+r()*3,6+r()*2.4,['#a8917f','#8f7b6e','#b39c86','#9c7f6a'][r()*4|0]),l*(28.5+i*5.2+f*2.6),2.6+f*1.4-i*.12);
 g.strokeStyle=luzir(lin('#6a5b50'),0,-.3,.9,luz,.9);g.lineWidth=1.5;g.beginPath();g.arc(0,-43,3.6,0,TAU);g.stroke();g.fillStyle=luzir(lin('#4f4038'),0,0,1,luz,.9);g.beginPath();g.arc(0,-43,1.2,0,TAU);g.fill();
 })}
/* tampa da cacimba: tábuas amarradas, com tranca do lado de baixo */
function tampa(luz,E){return pranchaDe(58,14,E,29,6,g=>{comSombra(g,58,14,-29,-6,E,0,1.4,1.4,.6,q=>{for(let i=0;i<5;i++)tabua(q,-25+i*10,-2.2+(i&1)*.3,9.8,4.4,luz,i+2,{cor:i&1?'#8f6a48':'#7e5b3c'});tabua(q,-22,1.4,44,2.4,luz,31,{cor:'#6b4c34',k:.8})});for(const x of[-14,14])corda(g,[[x,-2.4],[x+.4,3.6]],1.1,luz)})}
/* moldura do santuário, com velas, fitas e ex-votos */
function vela(g,x,y,h,r){const z=g.createLinearGradient(x-1.5,0,x+1.5,0);z.addColorStop(0,'#c9b48c');z.addColorStop(.5,'#fff3d2');z.addColorStop(1,'#b7a078');g.fillStyle=z;g.fillRect(x-1.4,y-h,2.8,h);g.beginPath();g.ellipse(x,y,2.8,.9,0,0,TAU);g.fill();for(let i=0;i<2;i++)g.fillRect(x-1.4+i*1.9,y-h,.9,h*(.3+r()*.4));g.strokeStyle='#2a1a14';g.lineWidth=.35;g.beginPath();g.moveTo(x,y-h);g.lineTo(x+.2,y-h-1.2);g.stroke()}
/* velas de promessa deixadas na pedra: marcam o caminho do santuário. lista: [x, altura] */
function velinhas(luz,E,lista){const L=Math.max(...lista.map(v=>Math.abs(v[0])))+5;return pranchaDe(L*2,18,E,L,15,g=>{const r=sorte(lista.length*31+lista[0][1]*7|0);for(const[x,h]of lista){g.fillStyle=luzir(lin('#d8c49a'),0,-.8,.6,luz,.8);g.beginPath();g.ellipse(x,.3,3.6,1.1,0,0,TAU);g.fill();vela(g,x,0,h,r)}})}
function santuario(luz,E){return pranchaDe(110,92,E,55,86,g=>{
 const pd=lin('#a89788'),r=sorte(21);
 // nicho escavado na pedra
 const q=g.createRadialGradient(0,-30,4,0,-30,34);q.addColorStop(0,'rgba(120,66,26,1)');q.addColorStop(.7,'rgba(46,22,18,1)');q.addColorStop(1,'rgba(24,14,18,1)');
 g.fillStyle=luzir(pd,luz.dir[0]*.3,-.6,.7,luz,1);g.beginPath();g.moveTo(-30,2);g.lineTo(-30,-40);g.arc(0,-40,30,Math.PI,0);g.lineTo(30,2);g.fill();
 for(let i=0;i<15;i++){const a=Math.PI+i/14*Math.PI;g.strokeStyle='rgba(20,12,16,.6)';g.lineWidth=.7;g.beginPath();g.moveTo(Math.cos(a)*24,-40+Math.sin(a)*24);g.lineTo(Math.cos(a)*30,-40+Math.sin(a)*30);g.stroke();if(i<5)for(const l of[-1,1]){g.beginPath();g.moveTo(l*24,-34+i*8);g.lineTo(l*30,-34+i*8);g.stroke()}}
 manchar(g,110,92,-55,-86,{forca:.4,cor:[30,22,24],f:3});
 g.fillStyle=q;g.beginPath();g.moveTo(-24,0);g.lineTo(-24,-40);g.arc(0,-40,24,Math.PI,0);g.lineTo(24,0);g.fill();
 // prateleira
 comSombra(g,110,92,-55,-86,E,0,1.6,2,.6,z=>{z.fillStyle=luzir(pd,0,-.9,.5,luz,1.1);z.fillRect(-13,-15,26,3);z.fillStyle=luzir(pd,0,0,1,luz,.75);z.fillRect(-11,-12,22,14)});
 // ex-votos de madeira pendurados
 const md=lin('#b98a5a');const pend=(x,y,f)=>{g.strokeStyle='rgba(220,190,140,.7)';g.lineWidth=.3;g.beginPath();g.moveTo(x,-62+Math.abs(x)*.5);g.lineTo(x,y);g.stroke();g.save();g.translate(x,y);g.fillStyle=luzir(md,luz.dir[0]*.4,-.3,.8,luz,1.1);f();g.restore()};
 pend(-17,-40,()=>{g.beginPath();g.ellipse(0,4,3,4,0,0,TAU);g.fill();g.fillStyle='#3a1c12';g.fillRect(-1.5,3,.9,.7);g.fillRect(.7,3,.9,.7);g.fillRect(-1,6,2,.5)});
 pend(17,-42,()=>{g.beginPath();g.moveTo(-1.5,0);g.lineTo(1.5,0);g.lineTo(1.4,7);g.lineTo(4,9);g.lineTo(-1.4,9);g.fill()});
 pend(-9,-51,()=>{g.beginPath();g.moveTo(0,6.4);g.bezierCurveTo(-5,2.4,-3,-1.4,0,1.2);g.bezierCurveTo(3,-1.4,5,2.4,0,6.4);g.fill()});
 pend(9.6,-52,()=>{g.beginPath();g.moveTo(-3.4,2);g.quadraticCurveTo(1,-1.4,4.6,2.6);g.quadraticCurveTo(1,5.4,-3.4,2);g.fill();g.fillStyle='#3a1c12';g.fillRect(2.4,1.8,.8,.7)});
 // velas
 for(const[x,y,h]of VELAS)vela(g,x,y,h,r);
 // fitas coloridas
 const fs=['#d3402e','#f0b83c','#3f8f5a','#3a6fb0','#e9e2d2','#c85a92'];for(let i=0;i<16;i++){const x=-32+i*4.2,l=9+r()*13;g.strokeStyle=luzir(lin(fs[i%6]),r()-.5,-.2,.8,luz,1.1);g.lineWidth=1;g.beginPath();const y=-70+Math.abs(i-7.5)*1.4;g.moveTo(x,y);g.bezierCurveTo(x+(r()-.5)*5,y+l*.4,x+(r()-.5)*5,y+l*.7,x+(r()-.5)*4,y+l);g.stroke()}
 corda(g,caida(-33,-60,32,-60,-10),.8,luz);
 })}
const VELAS=[[-20,0,9],[-16.4,0,5.6],[19.6,0,8],[16,0,4.4],[-9.8,-15,5.4],[10,-15,6.6]];
/* portão da feira de barro, aberto: de lá vem luz de lamparina */
function portaoFeira(luz,E){return pranchaDe(120,150,E,60,144,g=>{
 const b=lin('#b06a44'),q=g.createLinearGradient(-50,0,50,0);q.addColorStop(0,luzir(b,-.7,-.1,.7,luz,.85));q.addColorStop(.5,luzir(b,0,-.1,1,luz,.95));q.addColorStop(1,luzir(b,.7,-.2,.7,luz,1));
 g.fillStyle=q;g.beginPath();g.moveTo(-46,3);g.lineTo(-46,-70);g.quadraticCurveTo(-44,-124,0,-128);g.quadraticCurveTo(44,-124,46,-70);g.lineTo(46,3);g.lineTo(26,3);g.lineTo(26,-62);g.quadraticCurveTo(24,-92,0,-94);g.quadraticCurveTo(-24,-92,-26,-62);g.lineTo(-26,3);g.fill();
 {const z=g.createRadialGradient(6,-14,4,2,-34,62);z.addColorStop(0,'#ffd08a');z.addColorStop(.35,'#c9743a');z.addColorStop(.75,'#5a2a1c');z.addColorStop(1,'#2a1210');g.fillStyle=z}g.beginPath();g.moveTo(-26,3);g.lineTo(-26,-62);g.quadraticCurveTo(-24,-92,0,-94);g.quadraticCurveTo(24,-92,26,-62);g.lineTo(26,3);g.fill();
 // relevo de tijolinho e tauá
 g.strokeStyle='rgba(60,24,14,.4)';g.lineWidth=.6;for(let i=0;i<11;i++){const a=Math.PI+(i+.5)/11*Math.PI;g.beginPath();g.moveTo(Math.cos(a)*27,-64+Math.sin(a)*31);g.lineTo(Math.cos(a)*45,-68+Math.sin(a)*59);g.stroke()}
 g.fillStyle=luzir(lin('#f0dcc0'),0,-.2,.9,luz,.9);for(let i=0;i<9;i++){const a=Math.PI+(i+1)/10*Math.PI;g.beginPath();g.arc(Math.cos(a)*36,-66+Math.sin(a)*45,1.7,0,TAU);g.fill()}
 for(const l of[-1,1])for(let i=0;i<5;i++){g.beginPath();g.moveTo(l*36-6,-10-i*11);g.lineTo(l*36,-15-i*11);g.lineTo(l*36+6,-10-i*11);g.lineWidth=1.3;g.strokeStyle=g.fillStyle;g.stroke()}
 manchar(g,120,150,-60,-144,{forca:.32,f:2.4,cor:[50,22,14]});
 // cortina de fitas na beira de cima e a tabuleta com o nome
 const fs=['#d3402e','#f0b83c','#3f8f5a','#3a6fb0','#e9e2d2'];for(let i=0;i<17;i++){const x=-24+i*3,y=-92+Math.pow(Math.abs(x)/26,2.4)*26,l=12+(i*7%5)*2.4;g.strokeStyle=luzir(lin(fs[i%5]),(i%3-1)*.4,-.2,.8,luz,1.05);g.lineWidth=2.1;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+(i&1?1:-1),y+l*.5,x+(i%3-1)*.8,y+l);g.stroke()}
 comSombra(g,120,150,-60,-144,E,0,1.4,2,.5,z=>{tabua(z,-34,-113,68,13,luz,40,{cor:'#a4794f',pregos:true})});escreve(g,'FEIRA DE BARRO',0,-104);
 comSombra(g,120,150,-60,-144,E,0,1.6,2,.5,z=>tabua(z,-30,-131,60,6,luz,31,{pregos:true}));
 })}
/* prateleira de feira com potes: dá para subir */
function estante(l,h,luz,E){return pranchaDe(l+16,h+34,E,l/2+8,h+4,g=>{vara(g,-l/2+3,3,-l/2+4,-h+3,3,luz,5);vara(g,l/2-3,3,l/2-4,-h+3,3,luz,7);
 tabua(g,-l/2-1,-h*.48,l+2,3,luz,9);for(const[x,s,e,p]of[[-l*.3,13,1,'pote'],[l*.02,15,3,'moringa'],[l*.31,12,2,'panela']])por(g,pote(s,s*(p==='moringa'?.8:1),e,luz,E,{perfil:p,sem:s}),x,-h*.48);
 for(const[x,s,e,p]of[[-l*.24,17,2,'moringa'],[l*.18,16,1,'pote']])por(g,pote(s,s*(p==='moringa'?.8:1),e,luz,E,{perfil:p,sem:s+3}),x,3);
 comSombra(g,l+16,h+34,-l/2-8,-h-30,E,0,1.5,1.6,.55,q=>tabua(q,-l/2-2,-h,l+4,4.2,luz,3))})}

/* uma mão aberta: palma, quatro dedos e o polegar */
function formaDeMao(g){g.beginPath();g.moveTo(-2,5.6);g.bezierCurveTo(-3.5,3,-3.6,-.6,-2.9,-2.4);g.quadraticCurveTo(0,-3.6,2.9,-2.4);g.bezierCurveTo(3.5,-.4,3,3,2,5.6);g.closePath();g.fill();g.lineCap='round';for(const[x,y,a,l,w]of[[-2.25,-2,-.25,5.2,1.6],[-.78,-2.6,-.08,6.6,1.7],[.8,-2.6,.08,6.2,1.7],[2.25,-2,.25,4.5,1.5],[-2.3,1.8,-1.05,5.6,1.8]]){g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.sin(a)*l,y-Math.cos(a)*l);g.stroke()}}
/* tempo comendo a tinta */
function gastaTinta(g,E,sem){g.setTransform(1,0,0,1,0,0);const c=g.canvas,im=g.getImageData(0,0,c.width,c.height),p=im.data;for(let y=0,k=0;y<c.height;y++)for(let x=0;x<c.width;x++,k+=4)if(p[k+3]){const u=x/E,v=y/E,n=liso(R.medio,u*4+sem*70,v*4)*.55+liso(R.fino,u*3.4,v*3.4)*.45;p[k+3]*=suave(.24,.5,n)*.9}g.putImageData(im,0,0)}
/* a marca de uma pessoa: mão molhada na tinta, ou tinta soprada em volta da mão */
function maoNaPedra(s,E,sem){return pranchaDe(30*s,30*s,E,15*s,17*s,g=>{const r=sorte(sem*97+5),soprada=r()<.45,c=['#8e2f1c','#a4471f','#7a2418','#c0702a','#5a2a1c'][r()*5|0];g.scale(r()<.5?-s:s,s);g.fillStyle=g.strokeStyle=c;
 if(!soprada)formaDeMao(g);else{const q=g.createRadialGradient(0,-1.4,3,0,-1.4,12.5),k=rgb(c);q.addColorStop(0,cor(k,.95));q.addColorStop(.62,cor(k,.8));q.addColorStop(1,cor(k,0));g.fillStyle=q;g.beginPath();g.arc(0,-1.4,13,0,TAU);g.fill();g.fillStyle=c;for(let i=0;i<150;i++){const a=r()*TAU,d=6+r()*8;g.globalAlpha=.25+r()*.5;g.beginPath();g.arc(Math.cos(a)*d,-1.4+Math.sin(a)*d,.2+r()*.4,0,TAU);g.fill()}g.globalAlpha=1;g.globalCompositeOperation='destination-out';formaDeMao(g);g.globalCompositeOperation='source-over'}
 gastaTinta(g,E,sem)})}
/* pinturas na pedra: a lenda da cauda, em ocre */
function pinturaRupestre(tipo,s,E){
 const W=(tipo===6?98:74)*s,H=56*s;return pranchaDe(W,H,E,W/2,H/2,g=>{
  g.scale(s,s);g.fillStyle=g.strokeStyle='#8e2f1c';
  const lagarto=(x,y,k,gira,cauda=true,c)=>{g.save();g.translate(x,y);g.rotate(gira);g.scale(k,k);if(c)g.fillStyle=g.strokeStyle=c;g.beginPath();g.ellipse(0,0,7,2.6,0,0,TAU);g.fill();g.beginPath();g.ellipse(9,0,3.2,2.1,0,0,TAU);g.fill();g.lineWidth=1.3;for(const[a,b,d]of[[4,-1,-5],[4,1,5],[-4,-1,-5],[-4,1,5]]){g.beginPath();g.moveTo(a,b);g.lineTo(a+2,d);g.lineTo(a+4,d+(d<0?-2:2));g.stroke()}if(cauda){g.lineWidth=1.8;g.beginPath();g.moveTo(-6,0);g.bezierCurveTo(-12,-4,-15,5,-22,0);g.stroke()}g.restore()};
  if(tipo===0){for(let i=0;i<14;i++){const a=i/14*TAU;g.lineWidth=1.8;g.beginPath();g.moveTo(-22+Math.cos(a)*8,-12+Math.sin(a)*8);g.lineTo(-22+Math.cos(a)*(i&1?13:11),-12+Math.sin(a)*(i&1?13:11));g.stroke()}g.beginPath();g.arc(-22,-12,6,0,TAU);g.fill();lagarto(10,8,1.25,-.12);lagarto(-14,18,.7,.2)}
  else if(tipo===1){g.lineWidth=2.4;g.beginPath();g.moveTo(-26,-20);g.quadraticCurveTo(-6,-6,2,-14);g.quadraticCurveTo(10,-6,30,-20);g.quadraticCurveTo(14,-12,6,-2);g.lineTo(2,2);g.lineTo(-3,-3);g.quadraticCurveTo(-10,-12,-26,-20);g.fill();g.beginPath();g.moveTo(2,1);g.lineTo(5,8);g.lineTo(-1,5);g.fill();lagarto(0,17,1.1,.05,false);g.lineWidth=2;g.beginPath();g.moveTo(-16,16);g.bezierCurveTo(-21,12,-24,21,-31,17);g.stroke()}
  else if(tipo===2){lagarto(14,4,1.2,-.1,false);g.lineWidth=2.6;g.beginPath();g.moveTo(-10,10);g.bezierCurveTo(-16,2,-22,16,-31,8);g.stroke();for(let i=0;i<9;i++){g.beginPath();g.arc(-20+Math.cos(i*2.4)*(7+i%3*4),-4+Math.sin(i*2.4)*7,1.2,0,TAU);g.fill()}}
  else if(tipo===3){for(let i=0;i<6;i++)lagarto(-26+i*10.5,8+(i&1)*5,.52+(i===5?.25:0),-1.5,true,i===5?'#c0702a':null);g.lineWidth=1.6;for(let i=0;i<3;i++){g.beginPath();g.arc(0,-13,5+i*4.4,Math.PI*1.08,Math.PI*1.92);g.stroke()}}
  else if(tipo===5){ // o sol de riscos onde a onça mora: o meio fica vazio, à espera dela
   for(let i=0;i<46;i++){const a=i/46*TAU,x=Math.cos(a)*30.5,y=Math.sin(a)*20.5,k=i&1?1.15:1.075;g.lineCap='round';g.lineWidth=i&1?.62:.9;g.beginPath();g.moveTo(x,y);g.lineTo(x*k,y*k);g.stroke()}
   for(let i=0;i<23;i++){const a=(i*2+2)/46*TAU;g.beginPath();g.arc(Math.cos(a)*35.2,Math.sin(a)*24.6,.56,0,TAU);g.fill()}
   lagarto(-24,25.6,.3,3.3);lagarto(25,25.8,.3,-.15)}
  else if(tipo===6){ // a primeira de todas, com a tinta ainda fresca: o caminhão indo embora e a cauda enorme olhando
   const o='#a8381c',v='#d07a2a',f=[];g.fillStyle=g.strokeStyle=o;g.lineCap='round';
   for(let i=0;i<=120;i++){const u=i/120,a=2.5+u*7.4,R=2.6+(1-u)*13.4;f.push([-19+Math.cos(a)*R*1.08+(1-u)**3*-7,1.5+Math.sin(a)*R*.92+(1-u)**3*8,.8+(1-u)*3.5])}
   f.forEach(([x,y,q],i)=>{if(i%12>9)return;g.beginPath();g.arc(x,y,q,0,TAU);g.fill()});
   g.fillStyle=v;f.forEach(([x,y,q],i)=>{if(i%12!==5)return;g.beginPath();g.arc(x,y,q*.42,0,TAU);g.fill()});
   // o olho no meio da volta
   g.fillStyle='#f0dcb4';g.beginPath();g.ellipse(-19,1.6,3.1,2.2,0,0,TAU);g.fill();g.fillStyle='#3a100a';g.beginPath();g.arc(-17.9,1.6,1.15,0,TAU);g.fill();
   g.strokeStyle='#5a7a78';g.lineWidth=1.1;for(let k=0;k<3;k++){g.beginPath();for(let x=-36;x<=-3-k*3;x+=1){const y=18.4+k*3+Math.sin(x*.9+k)*.8;x===-36?g.moveTo(x,y):g.lineTo(x,y)}g.stroke()}
   g.strokeStyle=o;g.lineWidth=1;for(let i=0;i<9;i++){g.beginPath();g.moveTo(1+i*4,13.6);g.lineTo(3.2+i*4,13.6);g.stroke()}
   g.fillStyle=v;g.fillRect(6,2.6,16.4,6.4);g.beginPath();g.moveTo(23,9);g.lineTo(23,.6);g.lineTo(27.6,.6);g.lineTo(30.6,4.6);g.lineTo(30.6,9);g.closePath();g.fill();g.fillStyle='#f0dcb4';g.fillRect(24.6,2,2.6,2.6);
   g.lineWidth=1.5;g.strokeStyle=o;for(const x of[10,26.6]){g.beginPath();g.arc(x,10.2,2.5,0,TAU);g.stroke()}
   lagarto(13,-.4,.6,-.05,false,o);g.lineWidth=.7;for(let i=0;i<4;i++){g.beginPath();g.moveTo(2.6-i*2.4,8+(i%2)*2);g.lineTo(.8-i*2.4,8+(i%2)*2);g.stroke()}
   // tinta escorrendo
   g.lineWidth=.8;for(const[x,y,q]of[[-33,10,5],[-8,8,4],[-22,15,3]]){g.beginPath();g.moveTo(x,y);g.lineTo(x,y+q);g.stroke();g.fillStyle=o;g.beginPath();g.arc(x,y+q,.8,0,TAU);g.fill()}}
  else for(let i=0;i<5;i++){g.save();g.translate(-25+i*12.4,2+(i%2)*9);g.rotate((i-2)*.13);g.scale(i%3?1:-1,1);formaDeMao(g);g.restore()}
  if(tipo!==6)gastaTinta(g,E,tipo);
 });
}
/* fogaréu: panela de barro com fogo dentro, pendurada no teto por cordas */
function fogareu(luz,E,alto){return pranchaDe(36,alto+16,E,18,alto+4,g=>{for(const l of[-10,10])corda(g,[[l,-4],[l*.14,-alto*.58],[0,-alto]],.95,luz);por(g,pote(11,24,3,luz,E,{perfil:'panela',sem:5}),0,6)})}
/* ilumina uma vela, lamparina ou tocha: chama viva */
function chama(g,x,y,s,t,sem=0,dia=0){
 const b=Math.sin(t*.21+sem*2.1)*.5+Math.sin(t*.37+sem)*.3,h=s*(1+.14*Math.sin(t*.29+sem*3));g.save();g.translate(x,y);g.globalCompositeOperation='lighter';
 const q=g.createRadialGradient(0,-h*.4,0,0,-h*.4,s*2.4);q.addColorStop(0,`rgba(255,170,70,${dia?.2:.5})`);q.addColorStop(1,'rgba(255,120,30,0)');g.fillStyle=q;g.fillRect(-s*2.4,-h*.4-s*2.4,s*4.8,s*4.8);g.globalCompositeOperation='source-over';
 for(const[k,c]of[[1,'#ff8a24'],[.66,'#ffcf4a'],[.34,'#fff6d4']]){g.fillStyle=c;g.beginPath();g.moveTo(b*s*.28*k,-h*k);g.bezierCurveTo(s*.42*k,-h*.42*k,s*.36*k,0,0,0);g.bezierCurveTo(-s*.36*k,0,-s*.42*k,-h*.42*k,b*s*.28*k,-h*k);g.fill()}g.restore();
}
