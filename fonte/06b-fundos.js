/* ---------- céus e fundos das regiões novas ---------- */
Object.assign(CEU,{
 branca:{alto:[.24,.42,.7],meio:[.78,.86,.88],baixo:[1.5,1.36,1.06],luzCor:[2.3,2.05,1.6],lx:.64,ly:.2,nuvem:[1.9,1.84,1.74],sombra:[.62,.66,.74],cob:.57,disco:8},
 vazante:{alto:[.05,.17,.25],meio:[.3,.48,.46],baixo:[1.3,.98,.48],luzCor:[2.5,1.6,.66],lx:.3,ly:.62,nuvem:[1.35,1.1,.76],sombra:[.18,.29,.33],cob:.5,disco:10},
 noite:{alto:[.022,.01,.055],meio:[.12,.05,.18],baixo:[.5,.2,.3],luzCor:[.62,.42,.34],lx:.3,ly:.3,nuvem:[.46,.27,.44],sombra:[.05,.02,.085],cob:.52,disco:0,estrelas:1,raio:27,lua:[250,226,178]},
 mata:{alto:[.07,.17,.12],meio:[.2,.38,.24],baixo:[.46,.66,.4],luzCor:[1.0,1.35,.72],lx:.6,ly:.16,nuvem:[.6,.8,.54],sombra:[.16,.3,.2],cob:.44,disco:.1}
});
Object.assign(ARES,{branca:[[.9,.9,.84],[1.0,.9,.7]],vazante:[[.44,.56,.5],[.72,.62,.36]],noite:[[.14,.065,.18],[.1,.04,.11]],mata:[[.26,.44,.3],[.12,.25,.16]],ocre:[[.07,.036,.02],[.07,.036,.02]],azul:[[.008,.045,.07],[.01,.055,.085]],barragem:[[.02,.038,.045],[.02,.038,.045]],casarao:[[.05,.03,.05],[.05,.03,.05]]});
const deAr=c=>[paraTela(c[0]),paraTela(c[1]),paraTela(c[2])];
/* cor chapada empurrada para longe pelo ar do clima */
const nevoada=(cl,h,t,i=0,a=1)=>cor(entre(rgb(h),deAr(ARES[cl][i]),t),a);
/* árvore rala desenhada a traço: barata, dá para fazer uma mata inteira no fundo */
function galhada(g,x,y,alt,sem,c,{esp=1,abre=.6,folha=null,densa=.5,torta=.32,n=3}={}){
 const r=sorte(sem*97+13);g.strokeStyle=c;g.lineCap='round';
 const ramo=(x,y,a,l,w,k)=>{const q=5;let px=x,py=y;for(let i=0;i<q;i++){a+=(r()-.5)*torta;const nx=px+Math.cos(a)*l/q,ny=py+Math.sin(a)*l/q;g.lineWidth=Math.max(.32,w*(1-i/q*.5));g.beginPath();g.moveTo(px,py);g.lineTo(nx,ny);g.stroke();px=nx;py=ny;if(k>0&&i>0&&r()<.66)ramo(px,py,a+(r()<.5?-1:1)*(.35+r()*abre),l*(.46+r()*.26),w*.55,k-1)}
  if(folha&&k<=1){g.fillStyle=folha;for(let i=0;i<densa*9;i++){g.beginPath();g.ellipse(px+(r()-.5)*10,py+(r()-.5)*7,1.1+r()*1.5,.7+r()*.8,r()*3,0,TAU);g.fill()}}};
 ramo(x,y+2,-Math.PI/2+(r()-.5)*.24,alt*.92,alt*.06*esp,n);
}
/* faixa de chão do fundo: um morrinho preenchido */
function chaoFundo(g,w,h,pf,c0,c1){const y0=Math.min(...Array.from({length:9},(_,i)=>pf(i*w/8))),q=g.createLinearGradient(0,y0,0,h);q.addColorStop(0,c0);q.addColorStop(1,c1);g.fillStyle=q;g.beginPath();g.moveTo(0,h);for(let x=0;x<=w;x+=3)g.lineTo(x,pf(x));g.lineTo(w,h);g.fill()}
const camada=(w,h,E,f)=>{const c=tela(w*E,h*E),g=pincel(c);g.scale(E,E);g.lineCap=g.lineJoin='round';f(g);return c};
/* moita de cana: folhas compridas que se dobram */
function canas(g,x,y,alt,n,sem,cs,larg=1){const r=sorte(sem*31+7);g.lineCap='round';for(let i=0;i<n;i++){const a=x+(r()-.5)*n*2.6,l=alt*(.7+r()*.4),c=cs[r()*cs.length|0];g.strokeStyle=c;g.lineWidth=1.5*larg;g.beginPath();g.moveTo(a,y);g.lineTo(a+(r()-.5)*4,y-l*.8);g.stroke();for(let k=0;k<5;k++){const u=.3+k*.15,s=r()<.5?-1:1,d=10+r()*13;g.lineWidth=1.1*larg;g.beginPath();g.moveTo(a,y-l*u);g.quadraticCurveTo(a+s*d*.5,y-l*u-12,a+s*d,y-l*u-2+r()*6);g.stroke()}}}
/* tronco de mata fechada, com sapopema no pé e cipó pendurado */
function troncoMata(g,x,h,l,c,claro,sem,cipo){const r=sorte(sem*53+3),b=h+4,q=g.createLinearGradient(x-l/2,0,x+l/2,0);q.addColorStop(0,c);q.addColorStop(.62,claro);q.addColorStop(1,c);g.fillStyle=q;g.beginPath();g.moveTo(x-l*.42,-4);g.bezierCurveTo(x-l*.36,h*.4,x-l*.44,h*.74,x-l*(1+r()*.5),b);g.lineTo(x+l*(1+r()*.5),b);g.bezierCurveTo(x+l*.44,h*.74,x+l*.36,h*.4,x+l*.42,-4);g.fill();
 g.strokeStyle=c;g.lineWidth=.7;for(let i=0;i<4;i++){const u=x+(r()-.5)*l*.6;g.beginPath();g.moveTo(u,0);g.bezierCurveTo(u+3,h*.3,u-3,h*.6,u+(r()-.5)*l,b);g.stroke()}
 if(cipo){g.strokeStyle=cipo;for(let i=0;i<3;i++){const u=x+(r()-.5)*l*3.4,d=30+r()*70;g.lineWidth=.8+r();g.beginPath();g.moveTo(u,-4);g.quadraticCurveTo(u+(r()-.5)*30,h*.3+d,u+(r()-.5)*50,h*(.2+r()*.3));g.stroke()}}}
/* copa de árvore: tufos de folhinha, do escuro (atrás) para o claro (na ponta) */
function folhagem(g,w,h,passo,cs,r){g.fillStyle=cs[0];g.fillRect(0,-2,w,h*.18);
 const tufo=(x,y,q,n,k)=>{for(let i=0;i<n;i++){const u=i/n*k,a=r()*TAU,d=q*Math.sqrt(r()),s=1.5+q*.085*(1+r());g.fillStyle=cs[Math.min(cs.length-1,u*cs.length+r()*.8|0)];g.beginPath();g.ellipse(x+Math.cos(a)*d,y+Math.sin(a)*d*.62-u*q*.22,s*1.5,s*.62,a,0,TAU);g.fill()}};
 // forro de folha escura, para o alto não ficar chapado
 for(let y=0;y<h*.2;y+=passo*.7)for(let x=-10+r()*passo;x<w+10;x+=passo*1.1)tufo(x+(r()-.5)*passo,y+(r()-.5)*passo*.5,passo*(.7+r()*.5),16,.5);
 for(let x=-10;x<w+10;x+=passo*(.5+r()*.7)){const q=passo*(.8+r()*.9),y=h*(r()**1.4)-q*.3,n=Math.min(90,16+q*2.4|0);tufo(x,y,q,n,1)}}
/* os fundos que são só céu e coisa ao longe. "med" dá o tamanho de cada camada, "junta" guarda */
const FUNDO={
 async branca({sala,E,luz,junta,med}){
  const S=sala.x*3+sala.y,r=sorte(S+1),q=Math.min(E,2);
  {const[w,h]=med(.04,.08);junta(await pintaCeu('branca',w,h,q),.04,.08)}
  {const[w,h]=med(.1,.16);junta(await serra({w,h,E:q,perfil:mesas(S+3,w,3,30,60,h*.76),luz,esc:3.2,ar:[.66,.94],arCor:ARES.branca[0],relevo:.7,mat:'seca'}),.1,.16)}
  {const[w,h]=med(.22,.26),pf=morros(S+1,h*.88,20,.8);junta(camada(w,h,E,g=>{for(let i=0;i<w/11;i++){const x=r()*w;galhada(g,x,pf(x),42+r()*40,i+S,nevoada('branca',i%3?'#f3ebdf':'#cfc2b0',.42),{esp:.8,n:2})}chaoFundo(g,w,h,pf,nevoada('branca','#dcc7a0',.5),nevoada('branca','#c9ad82',.3));for(let i=0;i<w/9;i++){const x=r()*w;g.fillStyle=nevoada('branca','#b3a27c',.4);g.beginPath();g.ellipse(x,pf(x)+4+r()*16,5+r()*8,2+r()*3,0,0,TAU);g.fill()}}),.22,.26)}
  {const[w,h]=med(.42,.46),pf=morros(S+9,h*.96,16,.9);junta(camada(w,h,E,g=>{const op={ar:.46,arCor:ARES.branca[1]};
   for(let i=0;i<w/38;i++){const x=(i+r())*38;galhada(g,x,pf(x),70+r()*52,i*3+S,nevoada('branca',i%4?'#efe6d8':'#a99a86',.14,1),{esp:1,n:3,abre:.7})}
   for(let i=0;i<Math.max(1,w/300);i++){const x=(i+.2+r()*.6)*300;por(g,mandacaru(72+r()*26,i+3,luz,E),x,pf(x)+4,op);por(g,cupinzeiro(40+r()*22,i+2,luz,E),x+90+r()*40,pf(x+110)+4,op)}
   chaoFundo(g,w,h,pf,nevoada('branca','#d9c096',.18),nevoada('branca','#a98a5e',.1));for(let i=0;i<w/16;i++){const x=r()*w,s=12+r()*18;por(g,moita(s,s*.5,i%6,luz,E,{seca:.8,cores:['#c9b98e','#b7a374','#a39067']}),x,pf(x)+3+r()*5,op)}}),.42,.46)}
 },
 async vazante({sala,E,luz,junta,med}){
  const S=sala.x*3+sala.y,r=sorte(S+1),q=Math.min(E,2);
  {const[w,h]=med(.04,.08);junta(await pintaCeu('vazante',w,h,q),.04,.08)}
  {const[w,h]=med(.1,.16),ag=h*.74,c=await serra({w,h,E:q,perfil:mesas(S+5,w,4,22,48,ag),luz,esc:3.2,ar:[.55,.86],arCor:ARES.vazante[0],relevo:.7,mat:'seca'}),g=pincel(c);g.scale(q,q);
   // o que sobrou do açude: um espelho comprido
   const z=g.createLinearGradient(0,ag,0,h);z.addColorStop(0,'#d9c287');z.addColorStop(.25,'#7fa494');z.addColorStop(1,'#2f5f66');g.fillStyle=z;g.fillRect(0,ag,w,h-ag);for(let i=0;i<150;i++){const y=ag+r()**1.7*(h-ag),l=8+r()*36;g.fillStyle=r()<.5?'rgba(255,236,178,.3)':'rgba(20,60,70,.24)';g.fillRect(r()*w,y,l*(.4+(y-ag)/(h-ag)),.5+(y-ag)/(h-ag))}junta(c,.1,.16)}
  {const[w,h]=med(.22,.26),b=h*.86;junta(camada(w,h,E,g=>{
   // a parede da barragem, com os arcos por onde a água não passa mais
   const x0=w*(.42+r()*.2),x1=w*1.1,a=78,cz=nevoada('vazante','#8f918a',.42),es=nevoada('vazante','#3f4d50',.42);g.fillStyle=cz;g.fillRect(x0,b-a,x1-x0,a+30);g.fillStyle=es;for(let x=x0+16;x<x1;x+=40){g.beginPath();g.moveTo(x,b+20);g.lineTo(x,b-a+34);g.arc(x+12,b-a+34,12,Math.PI,0);g.lineTo(x+24,b+20);g.fill()}g.fillStyle=nevoada('vazante','#c9c6b4',.36);g.fillRect(x0-6,b-a-7,x1-x0,8);for(let x=x0;x<x1;x+=11)g.fillRect(x,b-a-14,2,8);
   for(let i=0;i<w/46;i++){const x=r()*w*.95;galhada(g,x,b+3,40+r()*34,i+S,nevoada('vazante','#4a4438',.34),{n:2,esp:.9})}
   const pf=morros(S+1,b+8,10,.9);chaoFundo(g,w,h,pf,nevoada('vazante','#8a7f66',.4),nevoada('vazante','#5b5548',.24))}),.22,.26)}
  {const[w,h]=med(.42,.46),pf=morros(S+9,h*.95,12,.9);junta(camada(w,h,E,g=>{const op={ar:.24,arCor:ARES.vazante[1]};
   for(let i=0;i<w/30;i++){const x=(i+r())*30;if(r()<.72)canas(g,x,pf(x)+4,34+r()*24,5,i+S,[nevoada('vazante','#6f7a42',.24),nevoada('vazante','#8d8c50',.24),nevoada('vazante','#4f5f38',.24)],.8)}
   for(let i=0;i<Math.max(1,w/260);i++){const x=(i+.2+r()*.5)*260;por(g,canoa(64,luz,E),x,pf(x)+3,{...op,gira:(r()-.5)*.24});galhada(g,x+120,pf(x+120)+3,84+r()*30,i+S+40,nevoada('vazante','#574c3e',.2),{n:3,esp:1})}
   chaoFundo(g,w,h,pf,nevoada('vazante','#857a62',.16),nevoada('vazante','#4a4338',.1))}),.42,.46)}
 },
 async noite({sala,E,luz,junta,med}){
  const S=sala.x*3+sala.y,r=sorte(S+1),q=Math.min(E,2);
  {const[w,h]=med(.04,.08);junta(await pintaCeu('noite',w,h,q),.04,.08)}
  {const[w,h]=med(.12,.16),pf=morros(S+1,h*.84,26,.7);junta(camada(w,h,E,g=>{const c=nevoada('noite','#1c0f26',.42);
   // o engenho ao longe: chaminé, telhados e janela acesa
   const x=w*(.52+r()*.2),y=pf(x)+6;g.fillStyle=c;g.fillRect(x-46,y-34,92,40);g.beginPath();g.moveTo(x-54,y-33);g.lineTo(x-30,y-54);g.lineTo(x+30,y-54);g.lineTo(x+54,y-33);g.fill();g.beginPath();g.moveTo(x+62,y+4);g.lineTo(x+66,y-96);g.lineTo(x+76,y-96);g.lineTo(x+80,y+4);g.fill();g.fillRect(x+63,y-101,16,7);
   g.fillStyle='#ffb65a';for(let i=0;i<6;i++)if(r()<.7){g.globalAlpha=.55+r()*.4;g.fillRect(x-38+i*13,y-24,5,8)}g.globalAlpha=1;
   for(let i=0;i<9;i++){const u=i/8;g.fillStyle=`rgba(150,110,160,${.16*(1-u)})`;g.beginPath();g.ellipse(x+71+u*u*70,y-104-u*46,6+u*22,5+u*11,0,0,TAU);g.fill()}
   chaoFundo(g,w,h,pf,nevoada('noite','#2a1836',.36),nevoada('noite','#150a1e',.2));for(let i=0;i<w/14;i++){const x=r()*w;galhada(g,x,pf(x)+3,16+r()*20,i+S,c,{n:1})}}),.12,.16)}
  {const[w,h]=med(.24,.28),pf=morros(S+3,h*.93,12,.9);junta(camada(w,h,E,g=>{for(let i=0;i<w/13;i++)canas(g,i*13+r()*8,pf(i*13)+6,40+r()*20,5,i+S,['#4a3a5c','#3a2b4c','#5e4a66'].map(c=>nevoada('noite',c,.3)));chaoFundo(g,w,h,pf,nevoada('noite','#2d1c36',.2),nevoada('noite','#120819',.1))}),.24,.28)}
  {const[w,h]=med(.44,.48),pf=morros(S+9,h*.97,12,.9);junta(camada(w,h,E,g=>{for(let i=0;i<Math.max(2,w/190);i++){const x=(i+.1+r()*.7)*190;galhada(g,x,pf(x)+4,100+r()*46,i+S+9,nevoada('noite','#1b1022',.08),{n:3,esp:1.3,abre:.8})}
   for(let i=0;i<w/17;i++)if(r()<.7)canas(g,i*17+r()*9,pf(i*17)+5,44+r()*22,4,i+S+50,['#5a4a5e','#40304c','#6b5a60'].map(c=>nevoada('noite',c,.12)));chaoFundo(g,w,h,pf,nevoada('noite','#271730',.08),nevoada('noite','#0f0716',.04))}),.44,.48)}
 },
 async mata({sala,E,luz,junta,med}){
  const S=sala.x*3+sala.y,r=sorte(S+1),q=Math.min(E,2);
  {const[w,h]=med(.04,.08);junta(await pintaCeu('mata',w,h,q),.04,.08)}
  const ve=(fx,fy,t,n,l0,l1,fim)=>{const[w,h]=med(fx,fy);junta(camada(w,h,E,g=>{
   for(let i=0;i<w/n;i++){const x=(i+r()*.8)*n;troncoMata(g,x,h,l0+r()*(l1-l0),nevoada('mata','#2f3a2a',t),nevoada('mata','#6a7350',t),i+S,nevoada('mata','#3f5a34',t))}
   // copa em cima e névoa embaixo
   folhagem(g,w,h*(.2+(1-t)*.12),Math.min(n/4.2,20),['#2c4a26','#3f6a30','#5c8a3c','#7fa84c'].map(c=>nevoada('mata',c,t)),i0=>r());
   const pf=morros(S+fx*90,h*.93,14,1);for(let i=0;i<w/9;i++){const x=r()*w;g.strokeStyle=nevoada('mata',i%2?'#5f8f3f':'#3f6f35',t);g.lineWidth=1.1;for(let k=0;k<6;k++){const a=-Math.PI/2+(k-2.5)*.42,d=10+r()*11;g.beginPath();g.moveTo(x,pf(x)+3);g.quadraticCurveTo(x+Math.cos(a)*d*.6,pf(x)-d*.9,x+Math.cos(a)*d*1.3,pf(x)-d*.3);g.stroke()}}
   chaoFundo(g,w,h,pf,nevoada('mata','#4d6a34',t),nevoada('mata','#26361f',t*.7));
   if(fim){g.globalCompositeOperation='lighter';for(let i=0;i<w/150;i++){const x=(i+r()*.7)*150,z=g.createLinearGradient(x,0,x-60,h);z.addColorStop(0,`rgba(190,230,150,${.16*t+.03})`);z.addColorStop(1,'rgba(190,230,150,0)');g.fillStyle=z;g.beginPath();g.moveTo(x,0);g.lineTo(x+24+r()*30,0);g.lineTo(x-50,h);g.lineTo(x-120,h);g.fill()}g.globalCompositeOperation='source-over';const z=g.createLinearGradient(0,h*.45,0,h);z.addColorStop(0,nevoada('mata','#cfe6c0',.8,0,0));z.addColorStop(1,nevoada('mata','#cfe6c0',.8,0,fim));g.fillStyle=z;g.fillRect(0,0,w,h)}}),fx,fy)};
  ve(.12,.16,.8,38,5,11,.6);ve(.26,.3,.52,74,11,21,.4);ve(.46,.5,.24,150,20,38,.16);
 },
 async casarao({sala,E,junta,med}){
  const S=sala.x*3+sala.y,r=sorte(S+1);
  {const[w,h]=med(.6,.6),c=tela(w*E,h*E);await pintaMassa(c,PLANO,{mat:'tijolo',luz:LUZ.fundoCasarao,ux:S*3,uy:S,E,esc:.72,inteiro:true,claro:1.05,relevo:.8,fundo:[900,1000]});
   {const m=desfocar(c,1),q=pincel(c);q.globalAlpha=.5;q.drawImage(m,0,0)}const g=pincel(c);g.scale(E,E);
   // forro de madeira até meia altura e janelas por onde entra a lua
   for(let y=h-54;y>0;y-=150){for(let x=20+r()*30;x<w-30;x+=96+r()*46){const l=26,a=52,yy=y-a-22;if(yy<14)continue;if(r()<.7){const z=g.createLinearGradient(0,yy,0,yy+a);z.addColorStop(0,'#6b5a9a');z.addColorStop(1,'#a07a9a');g.fillStyle='#1c1016';g.fillRect(x-3,yy-3,l+6,a+6);g.fillStyle=z;g.fillRect(x,yy,l,a);g.fillStyle='#1c1016';g.fillRect(x+l/2-1,yy,2,a);for(const q of[.34,.67])g.fillRect(x,yy+a*q,l,1.8);if(r()<.5){g.beginPath();g.moveTo(x+2,yy+2);g.lineTo(x+11,yy+7);g.lineTo(x+5,yy+15);g.fill()}
     g.save();g.globalCompositeOperation='lighter';const f=g.createLinearGradient(x,yy,x-60,yy+150);f.addColorStop(0,'rgba(150,130,220,.2)');f.addColorStop(1,'rgba(150,130,220,0)');g.fillStyle=f;g.beginPath();g.moveTo(x,yy);g.lineTo(x+l,yy);g.lineTo(x+l-54,yy+170);g.lineTo(x-86,yy+170);g.fill();g.restore()}
     else{g.fillStyle='#24140f';g.fillRect(x,yy+6,24,30);g.fillStyle='#7a5a34';g.fillRect(x+1.6,yy+7.6,20.8,26.8);g.fillStyle='#3a2a2c';g.fillRect(x+4,yy+10,16,22);g.fillStyle='#8d7a72';g.beginPath();g.ellipse(x+12,yy+19,4,5,0,0,TAU);g.fill();g.fillRect(x+6,yy+25,12,7)}}}
   g.fillStyle='rgba(20,9,20,.7)';g.fillRect(0,0,w,h);junta(c,.6,.6)}
  {const[w,h]=med(.8,.8);junta(desfocar(camada(w,h,Math.min(E,2),g=>{for(let x=30+r()*60;x<w;x+=150+r()*70){const q=g.createLinearGradient(x-7,0,x+7,0);q.addColorStop(0,'#150b10');q.addColorStop(.6,'#3a2424');q.addColorStop(1,'#150b10');g.fillStyle=q;g.fillRect(x-6,0,12,h);g.fillRect(x-11,0,22,9);if(r()<.6){g.fillStyle='#4a1720';g.beginPath();g.moveTo(x+6,0);g.bezierCurveTo(x+50,20,x+20,h*.2,x+10,h*.42);g.lineTo(x+6,h*.42);g.fill()}}g.fillStyle='#1c1013';for(let y=8;y<h;y+=190)g.fillRect(0,y,w,8)}),1),.8,.8)}
 }
};
/* fundos fechados: parede de pedra no escuro e colunas no meio do caminho */
const CAVERNA={
 gruta:{mat:'calcario',luz:'fundo',col:'escorrido',sombra:'4,9,13',veu:'rgba(9,24,34,.2)'},
 ocre:{mat:'arenito',luz:'fundoOcre',col:'arenito',sombra:'14,6,4',veu:'rgba(24,11,8,.46)',enfeita(g,w,h,sala,E){const r=sorte(sala.x+sala.w);for(let i=0;i<w/120;i++){const x=(i+.2+r()*.6)*120,y=h*(.3+r()*.45),q=pinturaRupestre([0,1,2,3,4][r()*5|0],.6+r()*.5,E);g.globalAlpha=.5;por(g,q,x,y,{alfa:.5});g.globalAlpha=1}}},
 azul:{mat:'lavada',luz:'fundoAzul',col:'lavada',sombra:'1,10,18',veu:'rgba(2,24,38,.3)',enfeita(g,w,h,sala){const r=sorte(sala.x+sala.w*3);g.globalCompositeOperation='lighter';
  // caudas largadas, presas na parede, com luz própria
  for(let i=0;i<w*h/1500;i++){const x=r()*w,y=r()*h,s=6+r()*13,a=r()*TAU,c=r()<.8?[50,190,210]:[240,190,110];const z=g.createRadialGradient(x,y,0,x,y,s*1.5);z.addColorStop(0,cor(c,.2));z.addColorStop(1,cor(c,0));g.fillStyle=z;g.fillRect(x-s*1.5,y-s*1.5,s*3,s*3);g.strokeStyle=cor(c,.15);g.lineWidth=2.2;g.lineCap='round';g.beginPath();g.moveTo(x-Math.cos(a)*s*.6,y-Math.sin(a)*s*.6);g.quadraticCurveTo(x+Math.sin(a)*s*.5,y-Math.cos(a)*s*.5,x+Math.cos(a)*s*.6,y+Math.sin(a)*s*.6);g.stroke()}g.globalCompositeOperation='source-over'}},
 barragem:{mat:'cimento',luz:'fundoBarragem',col:'cimento',sombra:'3,8,10',veu:'rgba(6,18,22,.22)',enfeita(g,w,h,sala){const r=sorte(sala.x+sala.w*5);
  for(let x=40+r()*40;x<w;x+=120+r()*60){const l=54,y=h*.92;const z=g.createLinearGradient(0,y-120,0,y);z.addColorStop(0,'#04090b');z.addColorStop(1,'#0c1a1e');g.fillStyle=z;g.beginPath();g.moveTo(x,y);g.lineTo(x,y-90);g.arc(x+l/2,y-90,l/2,Math.PI,0);g.lineTo(x+l,y);g.fill();g.strokeStyle='rgba(150,170,164,.2)';g.lineWidth=3;g.stroke()}
  for(let i=0;i<3;i++){const y=h*(.12+i*.2)+r()*14;for(const[c,l]of[['#0c1416',8],['#4a5a58',6],['#7c8c84',2]]){g.strokeStyle=c;g.lineWidth=l;g.beginPath();g.moveTo(-4,y);g.lineTo(w+4,y);g.stroke()}for(let x=r()*60;x<w;x+=90+r()*70){g.fillStyle='#2c3836';g.fillRect(x,y-6,9,12);g.fillStyle='#6a7a74';g.fillRect(x+1.4,y-6,2,12)}}}}
};
