/* ---------- efeitos: luz, poeira, brasa, rede, bandeirinha, água ---------- */
const MOLE=matchMedia('(prefers-reduced-motion:reduce)').matches; // quem pediu menos movimento
const halos={};
/* bolinha de luz macia, da cor que for */
const halo=c=>halos[c]||(halos[c]=(()=>{const t=tela(128,128),g=pincel(t),q=g.createRadialGradient(64,64,0,64,64,64),k=rgb(c);for(const[o,a]of[[0,1],[.16,.66],[.4,.25],[.7,.07],[1,0]])q.addColorStop(o,cor(k,a));g.fillStyle=q;g.fillRect(0,0,128,128);return t})());
const clareia=(g,c,x,y,r,a)=>{g.globalAlpha=a;g.drawImage(halo(c),x-r,y-r,r*2,r*2);g.globalAlpha=1};
const rufos={};
/* tufo de poeira: uma nuvenzinha irregular */
const rufo=c=>rufos[c]||(rufos[c]=(()=>{const n=48,t=tela(n,n),g=pincel(t),i=g.createImageData(n,n),k=rgb(c);for(let y=0,p=0;y<n;y++)for(let x=0;x<n;x++,p+=4){const u=(x-23.5)/23,v=(y-23.5)/23,d=Math.hypot(u,v),z=liso(R.medio,x*3+40,y*3)*.6+liso(R.fino,x*2,y*2)*.4;i.data[p]=k[0];i.data[p+1]=k[1];i.data[p+2]=k[2];i.data[p+3]=255*suave(1,.35,d+(z-.5)*.9)*.8}g.putImageData(i,0,0);return t})());

let faiscas=[];
/* o estalo do golpe que pegou: uma estrela que abre e some num piscar */
function estalo(x,y,s=1,c='#fff6d8',a=0){faiscas.push({k:'i',x,y,vx:0,vy:0,g:0,t:0,max:9,s,c,a:a+acaso(-.3,.3)})}
const acaso=(a,b)=>a+Math.random()*(b-a);
function faisca(x,y,n,cores,v=2){for(let i=0;i<n;i++){const a=acaso(0,TAU),s=acaso(.35,1.1)*v;faiscas.push({k:'f',x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-.7,g:.09,t:0,max:acaso(14,32),c:cores[i%cores.length],s:acaso(.6,1.3)})}}
function brasa(x,y,vx,vy){faiscas.push({k:'b',x,y,vx,vy,g:-.012,t:0,max:acaso(24,48),c:Math.random()<.5?'#ffb03a':'#ff7a24',s:acaso(1.4,2.6)})}
function poeira(x,y,n,dir){for(let i=0;i<n;i++)faiscas.push({k:'p',x:x+acaso(-4,4),y:y-1,vx:acaso(-.45,.45)+dir*.5,vy:-acaso(0,.45),g:-.004,t:0,max:acaso(18,38),s:acaso(3,7),c:''})}
/* lascas de tinta de terra que se soltam da onça */
function cascas(x,y,n,v){for(let i=0;i<n;i++)faiscas.push({k:'c',x:x+acaso(-6,6),y:y+acaso(-5,5),vx:acaso(-1,1)*v,vy:acaso(-1.3,.3)*v,g:.07,t:0,max:acaso(26,60),s:acaso(.5,1.25),c:['#8e2f1c','#c9722a','#e8b35a','#f3e6cc','#6d2114'][Math.random()*5|0]})}
/* cacos de barro, penas de carcará e pingos (de água ou de veneno) */
const PEDRINHAS=['#8d8078','#6f645c','#b9aa98','#a1948a'];
function cacos(x,y,n,v,cores=['#c0703e','#d98a55','#8f4a28','#f0dcc0','#b5623a']){for(let i=0;i<n;i++)faiscas.push({k:'k',x:x+acaso(-4,4),y:y+acaso(-4,4),vx:acaso(-1,1)*v,vy:acaso(-1.5,.1)*v,g:.17,t:0,max:acaso(26,54),s:acaso(1,2.7),c:cores[Math.random()*cores.length|0]})}
function plumas(x,y,n,v){for(let i=0;i<n;i++)faiscas.push({k:'u',x:x+acaso(-7,7),y:y+acaso(-5,5),vx:acaso(-1,1)*v,vy:acaso(-1.2,.3)*v,g:.035,t:0,max:acaso(50,100),s:acaso(1.4,2.7),c:['#f4e8cb','#573725','#85583a','#f4e8cb'][Math.random()*4|0]})}
function respinga(x,y,n,c='#c4ecec'){for(let i=0;i<n;i++)faiscas.push({k:'d',x:x+acaso(-5,5),y:y-1,vx:acaso(-.95,.95),vy:-acaso(.7,2.5),g:.15,t:0,max:acaso(16,34),s:acaso(.6,1.5),c})}
function andaFaiscas(){for(const q of faiscas){q.t++;q.x+=q.vx;q.y+=q.vy;q.vy+=q.g;if(q.k==='p')q.vx*=.93;if(q.k==='c')q.vx*=.97;if(q.k==='u'){q.vx=q.vx*.94+Math.sin(q.t*.09+q.s*5)*.05;q.vy=Math.min(q.vy,.62)}if(q.k==='l'){q.vx+=Math.sin(q.t*.06+q.s*9)*.02;q.vy=Math.min(q.vy,.5)}}faiscas=faiscas.filter(q=>q.t<q.max);if(faiscas.length>420)faiscas.splice(0,faiscas.length-420)}
const COR_PO={dourada:'#d8b083',poente:'#c99a86',luar:'#8f9ab8',gruta:'#9aa39a',forno:'#c98f62',aurora:'#d2b8a6',branca:'#e6d6b4',vazante:'#c8b88c',noite:'#9a86a8',mata:'#a8b890',inverno:'#b8b08a',subida:'#cdb6a4',encanto:'#6f9a88',ocre:'#b88a62',azul:'#8fc0c8',barragem:'#9aa6a4',casarao:'#b09a98'};
function andaClima(){
 if(MOLE||!cur)return;const c=cur.clima;
 if(c==='dourada'&&quadro%34===0)faiscas.push({k:'l',x:camX+acaso(0,VW),y:camY-6,vx:acaso(-.7,-.2),vy:.3,g:.004,t:0,max:520,s:acaso(.8,1.3),c:['#a8a04a','#c9a44e','#8f9f4c'][quadro/34%3|0]});
 // na olaria sobem fagulhas do forno; no ninho, penas soltas passam no vento
 if(c==='forno'&&quadro%9===0)brasa(camX+acaso(0,VW),camY+acaso(VH*.4,VH),acaso(-.2,.3),-acaso(.4,1));
 if(c==='aurora'&&quadro%40===0)faiscas.push({k:'u',x:camX-6,y:camY+acaso(0,VH*.7),vx:acaso(1.4,2.4),vy:0,g:.004,t:0,max:400,s:acaso(1.2,2),c:quadro%80?'#f4e8cb':'#85583a',vento:1});
 // caatinga: poeira rasteira; vazante: painas; brejo: folha verde; noite: cinza e palha; casarão: pó dourado e cupim de asa
 if(c==='branca'&&quadro%16===0)faiscas.push({k:'p',x:camX+(quadro%32?-8:VW+8),y:camY+acaso(VH*.5,VH),vx:quadro%32?acaso(.9,1.8):-acaso(.2,.6),vy:-.05,g:0,t:0,max:150,s:acaso(5,13),c:'',vento:1});
 if(c==='vazante'&&quadro%30===0)faiscas.push({k:'u',x:camX-6,y:camY+acaso(0,VH*.8),vx:acaso(.5,1.1),vy:acaso(-.1,.1),g:.002,t:0,max:520,s:acaso(.7,1.2),c:'#fff6dc',vento:1});
 if(c==='mata'&&quadro%26===0)faiscas.push({k:'l',x:camX+acaso(0,VW+40),y:camY-6,vx:acaso(-.5,.1),vy:.3,g:.004,t:0,max:560,s:acaso(.9,1.6),c:['#8cc060','#5f9a4a','#c8d870'][quadro/26%3|0]});
 if((c==='inverno'||c==='subida'&&camY<cur.y*T+12*T)&&quadro%38===0)faiscas.push({k:'l',x:camX+acaso(0,VW+40),y:camY-6,vx:acaso(-.7,-.1),vy:.35,g:.005,t:0,max:480,s:acaso(.8,1.4),c:['#f7c51c','#e87ab0','#8cc060','#f7d85c'][quadro/38%4|0]});
 {const f=quantoChove();if(f>.2&&quadro%(f>.6?2:4)===0)chuvaNoChao(f)}
 if(c==='noite'&&quadro%22===0)faiscas.push({k:'l',x:camX+VW+6,y:camY+acaso(0,VH*.8),vx:-acaso(.4,1.1),vy:.1,g:.001,t:0,max:460,s:acaso(.4,.8),c:quadro%44?'#4a3a52':'#8a7a92'});
 if((c==='azul'||c==='barragem'||c==='ocre'&&quadro%3===0)&&quadro%54===0||c==='gruta'&&quadro%46===0){const x=camX+acaso(0,VW),j=Math.floor(camY/T)+1,i=Math.floor(x/T);let y=0;for(let k=j;k<j+9;k++)if(bloco(i,k)==='#'&&bloco(i,k+1)==='.'){y=(k+1)*T;break}if(y)faiscas.push({k:'g',x,y:y+4,vx:0,vy:0,g:.12,t:0,max:60,s:1,c:'#bfe3e6'})}
}
function desenhaFaiscas(g){
 for(const q of faiscas){
  const v=1-q.t/q.max;
  if(q.k==='p'){const s=q.s*(1+(1-v)*1.1);g.globalAlpha=v*.55;g.drawImage(rufo(COR_PO[cur.clima]),q.x-s,q.y-s*.8,s*2,s*1.5)}
  else if(q.k==='b'){g.globalCompositeOperation='lighter';clareia(g,q.c,q.x,q.y,q.s*2.6*v+.6,.8*v);g.globalCompositeOperation='source-over';g.globalAlpha=v;g.fillStyle='#fff0c0';g.beginPath();g.arc(q.x,q.y,q.s*.3*v+.12,0,TAU);g.fill()}
  else if(q.k==='l'||q.k==='c'){g.globalAlpha=Math.min(1,v*5,q.t/20);g.save();g.translate(q.x,q.y);g.rotate(q.t*.05+q.s*7);g.scale(1,.35+.6*Math.abs(Math.sin(q.t*.07)));g.fillStyle=q.c;g.beginPath();g.ellipse(0,0,q.s*1.7,q.s*.8,0,0,TAU);g.fill();g.restore()}
  else if(q.k==='k'){g.globalAlpha=Math.min(1,v*4);g.save();g.translate(q.x,q.y);g.rotate(q.t*.17*(q.vx<0?-1:1)+q.s*9);const s=q.s;g.beginPath();g.moveTo(-s,-s*.5);g.lineTo(s*.3,-s);g.lineTo(s*1.1,s*.2);g.lineTo(-s*.2,s*.9);g.closePath();g.lineJoin='round';g.lineWidth=.9;g.strokeStyle='#1b0f10';g.stroke();g.fillStyle=q.c;g.fill();g.restore()}
  else if(q.k==='u'){g.globalAlpha=Math.min(1,v*3);g.save();g.translate(q.x,q.y);g.rotate(Math.sin(q.t*.08+q.s*7)*1.1+q.s*2);const s=q.s;g.beginPath();g.ellipse(0,0,s*2,s*.62,0,0,TAU);g.lineWidth=.7;g.strokeStyle='#1b0f10';g.stroke();g.fillStyle=q.c;g.fill();g.fillStyle='rgba(36,21,17,.75)';g.beginPath();g.ellipse(s*1.45,0,s*.5,s*.4,0,0,TAU);g.fill();g.restore()}
  else if(q.k==='d'){g.globalAlpha=Math.min(1,v*2);g.fillStyle=q.c;g.beginPath();g.ellipse(q.x,q.y,q.s*.62,q.s*(.62+Math.min(.7,Math.abs(q.vy)*.24)),0,0,TAU);g.fill()}
  else if(q.k==='o'){g.globalAlpha=Math.min(1,v*3)*.8;g.strokeStyle='#d8f4f4';g.lineWidth=.55;g.beginPath();g.arc(q.x+Math.sin(q.t*.14+q.s*9)*1.6,q.y,q.s*1.5,0,TAU);g.stroke();g.fillStyle='rgba(255,255,255,.7)';g.beginPath();g.arc(q.x-q.s*.5+Math.sin(q.t*.14+q.s*9)*1.6,q.y-q.s*.5,q.s*.35,0,TAU);g.fill()}
  else if(q.k==='i'){const u=q.t/q.max,s=q.s*(9+20*Math.sqrt(u)),w=(1-u)*3.4*q.s;g.globalCompositeOperation='lighter';clareia(g,q.c,q.x,q.y,s*1.1,.55*v);g.globalCompositeOperation='source-over';g.save();g.translate(q.x,q.y);g.rotate(q.a);g.globalAlpha=Math.min(1,v*1.6);g.fillStyle=q.c;for(const[b,l]of[[0,1],[Math.PI/2,.5],[.7,.62],[-.75,.56]]){g.save();g.rotate(b);g.beginPath();g.moveTo(-s*l,0);g.quadraticCurveTo(0,-w*.5,s*l,0);g.quadraticCurveTo(0,w*.5,-s*l,0);g.fill();g.restore()}g.restore()}
  else if(q.k==='g'){g.globalAlpha=.8;g.strokeStyle=q.c;g.lineWidth=.6;g.beginPath();g.moveTo(q.x,q.y-1-q.vy);g.lineTo(q.x,q.y);g.stroke();if(q.y>chaoEm(q.x,q.y)||firme(Math.floor(q.x/T),Math.floor(q.y/T))){q.t=q.max}}
  else{g.globalAlpha=Math.min(1,v*1.6);g.strokeStyle=q.c;g.lineWidth=q.s*(.35+.65*v);g.lineCap='round';g.beginPath();g.moveTo(q.x-q.vx*1.6,q.y-q.vy*1.6);g.lineTo(q.x,q.y);g.stroke()}
 }
 g.globalAlpha=1;
}
/* poeirinha suspensa: a posição sai do relógio, não precisa guardar nada */
function poeirinhas(g,n,cx,cy,c,a,vaga){
 g.globalCompositeOperation='lighter';
 for(let i=0;i<n;i++){const s=(i*.6180339)%1,q=(i*.7548776)%1,d=.7+q*.7,w=VW+30,h=VH+30,t=MOLE?0:quadro;
  const x=(((s*w*3+t*(.05+q*.1)-cx*d)%w)+w)%w-15,y=(((q*h*3-t*(.03+s*.07)+Math.sin(t*.01+i)*6-cy*d)%h)+h)%h-15,p=vaga?Math.max(0,Math.sin(t*.03+i*2.3))**2:.5+.5*Math.sin(t*.02+i*1.7);
  clareia(g,c,x,y,(vaga?4.4:1.1+s*1.4),a*p)}
 g.globalCompositeOperation='source-over';
}
/* o risco do golpe: lua crescente de luz */
function meiaLua(g,R0,larg,a0,a1,cs,alfa){
 const n=24;for(const[k,c,al]of cs){g.globalAlpha=alfa*al;g.fillStyle=c;g.beginPath();
  for(let i=0;i<=n;i++){const a=mistura(a0,a1,i/n);g.lineTo(Math.cos(a)*R0,Math.sin(a)*R0)}
  for(let i=n;i>=0;i--){const u=i/n,a=mistura(a0,a1,u),w=larg*k*Math.sin(Math.PI*Math.min(1,u**1.35))**.75;g.lineTo(Math.cos(a)*(R0-w),Math.sin(a)*(R0-w))}
  g.closePath();g.fill()}
 g.globalAlpha=1;
}
const RISCO={fosforo:[[1,'#ff7a24',.55],[.74,'#ffc24a',.8],[.44,'#fffbe8',1]],picole:[[1,'#d93a6c',.5],[.76,'#f7a9bd',.75],[.44,'#fff6ee',1]],espinho:[[1,'#6f9a50',.5],[.7,'#cfe3a8',.8],[.4,'#fffdf0',1]],aceso:[[1.5,'#d8281a',.5],[1.2,'#ff7a24',.75],[.84,'#ffc24a',.9],[.46,'#fffbe8',1]]};
function riscoVivo(g,x,y,face,dir,ladoB,k,qual,fogo,estica=1){
 if(k>.72)return;const a=ARMAS[qual],R0=(a.alcance+7)*estica;
 // a riscada: uma lua grande e deitada, com outra correndo atrás
 if(dir==='r'){const s=suave(0,.2,k),q=suave(.1,.66,k),al=1-suave(.36,.72,k);g.save();g.translate(x-face*4,y+1);g.scale(face,1);g.scale(1.3,.62);for(const[r,w,d]of[[46*estica,19,0],[36*estica,11,.12]])meiaLua(g,r,w,mistura(-2,.5,Math.max(0,q-d)),mistura(-1.7,1.6,s),RISCO.aceso,al);g.restore();return}
 g.save();g.translate(x,y);g.scale(face,1);if(dir==='u')g.rotate(-Math.PI/2);if(dir==='d')g.rotate(Math.PI/2);if(ladoB)g.scale(1,-1);
 const alfa=1-suave(.34,.7,k);
 if(qual==='espinho'){const s=suave(0,.22,k),L=mistura(8,R0+9,s),w=4.4*(1-suave(.2,.7,k)*.8);for(const[z,c,al]of fogo?RISCO.aceso:RISCO.espinho){g.globalAlpha=alfa*al;g.fillStyle=c;g.beginPath();g.moveTo(2,0);g.quadraticCurveTo(L*.62,-w*z,L,0);g.quadraticCurveTo(L*.62,w*z,2,0);g.fill()}g.globalAlpha=1}
 else{g.scale(1.06,dir==='s'?.8:.92);const s=suave(0,.3,k),q=suave(.12,.7,k);meiaLua(g,R0,qual==='picole'?11:8.4,mistura(-1.75,.1,q),mistura(-1.5,1.22,s),fogo?RISCO.aceso:RISCO[qual],alfa)}
 g.restore();
}

/* a rede de dormir. parte 0 = atrás de quem deita, 1 = frente */
const PANO=['#c4392b','#ecb93f','#c4392b','#2f7d57','#f1e2c0','#2f5f9a','#ecb93f'];
let panoLuz={};
function redeViva(g,x,y,t,peso,parte){
 const cl=cur?cur.clima:'dourada',luz=LUZ[cl],cs=panoLuz[cl]||(panoLuz[cl]=[0,1].map(q=>PANO.map((h,i)=>luzir(lin(h),luz.dir[0]*.3,q?mistura(-.55,.6,i/6):.5,.75,luz,q?.92:.5))));
 const N=26,u0=.15,u1=.85,sag=17+peso*4+Math.sin(t*.04)*.3,ba=MOLE?0:Math.sin(t*.028)*1.4,pt=u=>{const k=4*u*(1-u);return[x+mistura(-27,27,u)+ba*k,y-34+sag*k]},w=u=>Math.sin(Math.PI*trava((u-u0)/(u1-u0),0,1))**.55;
 const faixa=(a,b,c)=>{g.fillStyle=c;g.beginPath();for(let i=0;i<=N;i++){const u=mistura(u0,u1,i/N),q=pt(u);g.lineTo(q[0],q[1]+a*w(u))}for(let i=N;i>=0;i--){const u=mistura(u0,u1,i/N),q=pt(u);g.lineTo(q[0],q[1]+b*w(u))}g.fill()};
 g.lineCap='round';
 if(!parte){
  g.strokeStyle=luzir(lin('#d9c69a'),0,-.3,.9,luz,.9);g.lineWidth=.42;
  for(const l of[0,1]){const A=pt(l),Z=pt(l?u1-.05:u0+.05);for(let i=-2;i<=2;i++){g.beginPath();g.moveTo(A[0],A[1]);g.quadraticCurveTo((A[0]+Z[0])/2,(A[1]+Z[1])/2+i*.5,Z[0],Z[1]+i*1.2);g.stroke()}}
  for(let i=0;i<7;i++)faixa(-7.4-peso*2+i*.9,-6.4-peso*2+i*.9,cs[0][i]);return;
 }
 const a0=-3.4-peso*1.6,a1=5;g.strokeStyle='rgba(24,10,10,.5)';g.lineWidth=.9;g.beginPath();for(let i=0;i<=N;i++){const u=mistura(u0,u1,i/N),q=pt(u);g.lineTo(q[0],q[1]+a1*w(u)+.2)}g.stroke();
 for(let i=0;i<7;i++)faixa(mistura(a0,a1,i/7),mistura(a0,a1,(i+1)/7)+.12,cs[1][i]);
 // varanda de crochê
 g.strokeStyle=luzir(lin('#f6ecd2'),0,-.3,.9,luz,1.02);g.lineWidth=.55;const M=15;
 for(let i=0;i<M;i++){const a=mistura(u0+.05,u1-.05,i/M),b=mistura(u0+.05,u1-.05,(i+1)/M),A=pt(a),B=pt(b),ya=A[1]+a0*w(a),yb=B[1]+a0*w(b),h=3.6*w((a+b)/2),v=MOLE?0:Math.sin(t*.05+i*.7)*.5;g.beginPath();g.moveTo(A[0],ya);g.quadraticCurveTo((A[0]+B[0])/2+v,(ya+yb)/2+h*1.7,B[0],yb);g.stroke();g.beginPath();g.moveTo((A[0]+B[0])/2,(ya+yb)/2);g.lineTo((A[0]+B[0])/2+v,(ya+yb)/2+h*1.35);g.stroke()}
}
/* as seis cores de pano de festa, em três luzes cada */
const coresDePano=luz=>panoLuz['b'+luz.sol[0]]||(panoLuz['b'+luz.sol[0]]=['#d3402e','#f0b83c','#3f8f5a','#3a6fb0','#f1e2c0','#c85a92'].map(h=>[-.6,0,.6].map(q=>luzir(lin(h),q,-.15,.8,luz,.95))));
/* corda comprida cheia de fitas de promessa, balançando com o vento */
function cordaDeFitas(g,x,y,l,sem,t,luz){
 const cs=coresDePano(luz),n=Math.round(l/4.6),v=MOLE?0:t,pt=u=>[x+Math.sin(Math.sin(v*.021+sem)*.09*(.4+u)+Math.sin(v*.034-u*3.4+sem)*.05*u)*u*l,y+u*l];
 g.lineCap='round';g.strokeStyle=luzir(lin('#d9c69a'),0,-.2,.9,luz,.8);g.lineWidth=.8;g.beginPath();for(let i=0;i<=12;i++)g.lineTo(...pt(i/12));g.stroke();
 for(let i=0;i<n;i++){const u=(i+.6)/n,[a,b]=pt(u);for(const s of[-1,1]){const k=i*2+(s>0?1:0),c=8+((k*7+sem*10|0)%5)*1.5,f=MOLE?0:Math.sin(v*.055+k*1.3+sem)*1.5+Math.sin(v*.021+k)*1.1;g.strokeStyle=cs[(k*5+(sem*3|0))%6][f*s>.6?2:f*s<-.6?0:1];g.lineWidth=1.45;g.beginPath();g.moveTo(a,b);g.bezierCurveTo(a+s*2.6,b+.6,a+s*3+f*.6,b+c*.5,a+s*2.6+f,b+c);g.stroke()}}
}
/* bandeirinhas de São João */
function bandeirinhas(g,x0,y0,x1,y1,barriga,t,luz){
 const n=Math.max(4,Math.hypot(x1-x0,y1-y0)/8|0),pt=u=>[mistura(x0,x1,u),mistura(y0,y1,u)+barriga*4*u*(1-u)+(MOLE?0:Math.sin(t*.03+u*7+x0)*.5)];
 g.strokeStyle=luzir(lin('#d9c69a'),0,-.2,.9,luz,.8);g.lineWidth=.4;g.beginPath();for(let i=0;i<=24;i++)g.lineTo(...pt(i/24));g.stroke();
 const cs=coresDePano(luz);
 for(let i=0;i<n;i++){const u=(i+.5)/n,[a,b]=pt(u),v=MOLE?.2:Math.sin(t*.06+i*.9+x0)*.5+Math.sin(t*.023+i*.3)*.4;g.fillStyle=cs[i%6][v<-.3?0:v>.3?2:1];g.beginPath();g.moveTo(a-2.7,b);g.lineTo(a+2.7,b);g.lineTo(a+2.7+v*1.4,b+7);g.lineTo(a+v*1.6,b+4.7);g.lineTo(a-2.7+v*1.4,b+7);g.fill()}
}
function feixeVivo(g,f,t,a){g.save();g.translate(f.x,f.y);g.rotate(f.a-Math.PI/2);g.globalAlpha=Math.min(1,a*f.f)*(MOLE?1:.86+.14*Math.sin(t*.013+f.x));g.drawImage(f.c,-f.w,0,f.w*2,f.l);g.restore();g.globalAlpha=1}
/* água: reflexo tremido, brilho e sombra de fundo (em pontos da tela). flui = rio, com a correnteza riscando */
/* o reflexo copia o que já está na tela. A foto é uma só por quadro: copiar a própria tela a cada linha pesa demais */
let espelho=null,espelhoNovo=false;
function tiraEspelho(g){const c=g.canvas;if(!espelho||espelho.width!==c.width||espelho.height!==c.height){espelho=tela(c.width,c.height);espelhoNovo=false}if(!espelhoNovo){const q=espelho.getContext('2d');q.globalCompositeOperation='copy';q.drawImage(c,0,0);espelhoNovo=true}return espelho}
function aguaViva(g,{x0,x1,y,flui},lx,ly,t){
 const X=Math.round((x0-lx)*E),W=Math.round((x1-x0)*E),Y=Math.round((y-ly)*E),n=11;if(X>VW*E||X+W<0||Y>VH*E)return;const foto=tiraEspelho(g);
 g.save();g.beginPath();g.moveTo(X,Y);g.lineTo(X+W,Y);for(let x=x1;x>x0-4;x-=4){const u=Math.max(x,x0);g.lineTo((u-lx)*E,Math.min(16,cur.chao[u|0]-y+1)*E+Y)}g.clip(); // a água termina onde o chão começa
 for(let i=0;i<n;i++){const dx=MOLE?0:Math.sin(t*.05+i*.8)*(.2+i*.09)*E,h=E;g.globalAlpha=.62-.03*i;if(Y-(i+1)*E>0)g.drawImage(foto,X,Y-(i+1)*E,W,h,X+dx,Y+i*E,W,h)}
 g.globalAlpha=1;const q=g.createLinearGradient(0,Y,0,Y+12*E);q.addColorStop(0,'rgba(36,92,92,.42)');q.addColorStop(1,'rgba(6,24,30,.72)');g.fillStyle=q;g.fillRect(X,Y,W,16*E);
 g.strokeStyle='rgba(214,246,236,.55)';g.lineWidth=E*.4;g.beginPath();for(let i=0;i<=30;i++)g.lineTo(X+W*i/30,Y+E*.3+(MOLE?0:Math.sin(t*.06+i*.7)*E*.25));g.stroke();
 g.strokeStyle='rgba(190,236,226,.28)';for(let i=0,m=flui?26:6;i<m;i++){const u=((i*.37+t*(flui&&!MOLE?.0022+(i%5)*.0004:.0006))%1)*W,l=(8+i%6*3)*E*.5;g.beginPath();g.moveTo(X+u,Y+(2+i%6*1.3)*E);g.lineTo(X+u+l,Y+(2+i%6*1.3)*E);g.stroke()}
 g.restore();
}

/* banho de cor: o calango e os bichos pegam a luz de cada lugar */
const BANHO={dourada:[1,.94,.84],poente:[1,.85,.78],luar:[.68,.78,1],gruta:[.9,.96,.98],forno:[1,.9,.78],aurora:[1,.92,.93],branca:[1,.97,.9],vazante:[1,.95,.82],noite:[.84,.78,.98],mata:[.92,1,.87],inverno:[.98,1,.93],subida:[1,.95,.93],encanto:[.72,.94,.9],ocre:[1,.9,.79],azul:[.76,.95,1],barragem:[.9,.97,.97],casarao:[.98,.88,.92]};
function trocaClima(c){
 if(c===climaAtual)return;climaAtual=c;const k=BANHO[c];corDoBanho=`rgb(${k.map(v=>v*255|0).join()})`;const m=v=>v.map((x,i)=>x*k[i]**2.2),lz={dir:LB.dir,sol:m(LB.sol),ceu:m(LB.ceu),rebote:m(LB.rebote)};
 CAL.caudaT=tabelaTubo(COR_CAUDA,7,lz,.25);BI.caudaOncaT=tabelaTubo(COR_ONCA,7,lz);BI.caudaBoiT=tabelaTubo(COR_RABO_BOI,7,lz);BI.tuboCobraT=tabelaTubo(COR_COBRA,7,lz,.16);BI.tuboCobraT.escamas=true;CAL.tocoT=tabelaTubo(['#b98a50','#c98a6a','#e8a07a'],7,lz);
}
