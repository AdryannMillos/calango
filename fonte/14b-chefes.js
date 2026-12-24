/* ---------- os chefes na tela: a pose de cada momento, o aviso de cada golpe e o que se mexe em volta deles ---------- */
/* passa de uma pose para a outra sem dar pulo */
function poseSuave(e,alvo,troca=9,junta=misturaPose){
 const v=e.vis||(e.vis={});if(v.nome!==e.modo){v.de=v.pose||alvo;v.nome=e.modo;v.q=quadro}
 const k=Math.min(1,(quadro-v.q+1)/troca);return v.pose=k<1?junta(v.de,alvo,suave(0,1,k)):alvo;
}
function aviso(g,x,y,k,z=1){if(k<=.55)return;const s=(k-.55)*2.2*z*(MOLE?1:.8+.2*Math.sin(quadro*.9));g.globalCompositeOperation='lighter';clareia(g,'#ffdf7a',x,y,9*s,.8);g.globalCompositeOperation='source-over';g.fillStyle='#fffbe6';for(const a of[0,Math.PI/2]){g.save();g.translate(x,y);g.rotate(a+.3);g.beginPath();g.moveTo(-6*s,0);g.lineTo(0,-.7*s);g.lineTo(6*s,0);g.lineTo(0,.7*s);g.fill();g.restore()}}
/* zonzo: estrelinhas rodando na cabeça, sinal de que é hora de bater */
const zonzo=(g,[x,y])=>{for(let i=0;i<4;i++){const w=quadro*(MOLE?.02:.09)+i*TAU/4,sx=x+Math.cos(w)*17,sy=y+Math.sin(w)*4.6;for(const[z,c]of[[4.6,'#1b0f10'],[3.5,Math.sin(w)>0?'#ffd84a':'#d99a2c']]){g.fillStyle=c;estrela(g,sx,sy,z,5,.46);g.fill()}}};
/* o rugido empurra o ar. u: há quantos quadros começou */
const rugido=(g,[x,y],dir,u)=>{if(MOLE||u>62)return;g.lineCap='round';for(let i=0;i<4;i++){const z=((u-12)*.034-i*.24);if(z<=0||z>=1)continue;g.globalAlpha=(1-z)*.55;g.strokeStyle='#fff0d0';g.lineWidth=2.4*(1-z)+.4;g.beginPath();g.arc(x,y,6+z*74,dir>0?-.8:Math.PI-.62,dir>0?.62:Math.PI+.8);g.stroke()}g.globalAlpha=1};
/* riscos de velocidade atrás de quem vem com tudo. a: para onde ele vai */
const riscos=(g,x,y,a,k)=>{if(MOLE||k<=0)return;g.save();g.translate(x,y);g.rotate(a);g.lineCap='round';g.strokeStyle='#fff4dc';for(let i=0;i<5;i++){const v=(i-2)*7,u=(quadro*.21+i*.37)%1;g.globalAlpha=k*.5*(1-u);g.lineWidth=1.5-Math.abs(i-2)*.3;g.beginPath();g.moveTo(-18-u*26,v);g.lineTo(-34-u*40-(i&1)*8,v);g.stroke()}g.restore();g.globalAlpha=1};
/* anel no chão: alguma coisa vai cair aqui (o mesmo sinal dos potes) */
const alvoNoChao=(g,x,y,l,k)=>{if(k<=0)return;g.globalAlpha=.42*k;g.fillStyle='#3a0d08';g.beginPath();g.ellipse(x,y-.5,l,l*.24,0,0,TAU);g.fill();g.globalAlpha=.9*k;g.strokeStyle='#ff5a30';g.lineWidth=1;g.beginPath();g.ellipse(x,y-.5,l,l*.24,0,0,TAU);g.stroke();g.globalAlpha=1};
const urraU=e=>e.modo==='vence'?e.mt%92:e.cena||e.mt<30?e.mt:30;

const NA_TELA={};
/* ===== Onça-Pintada: pintada na parede, viva no salão, ou trocando de uma coisa para a outra ===== */
const FERA_JEITO={ // modo → [pose, tempo, opções, olho]
 parede:()=>['parada',0,{},Math.abs(p.x+5-ARENA.meio)<170?0:2],
 calma:e=>['calma',MOLE?0:e.ft,{},2],
 desperta:e=>e.mt<(e.cena?46:22)?['parada',0,{},1]:['agacha',e.mt,{},1],
 sai:e=>['salta',0,{vy:e.vy},1],salta:e=>['salta',0,{vy:e.vy},1],
 urra:e=>['urra',urraU(e),{},1],vence:e=>['urra',urraU(e),{},1],
 ronda:e=>Math.abs(e.vx)>.22?['ronda',e.ft,{fase:e.fase},1]:['parada',e.ft,{},1],
 agacha:e=>['agacha',e.mt,{},1],mira:e=>['agacha',e.mt,{},1],
 aterra:e=>['aterra',e.mt,{},1],cansa:e=>['aterra',e.mt+9,{},0],
 ergue:e=>['ergue',e.mt,{},1],patada:e=>['patada',e.mt,{},1],raspa:e=>['raspa',e.mt,{},1],
 corre:e=>['corre',0,{fase:e.fase},1],corrida:e=>['corre',0,{fase:e.fase},1],some:e=>['salta',0,{vy:e.mt<12?-5:4},1],
 tonta:e=>['tonta',e.mt,{},3],cai:e=>['cai',e.mt,{},e.mt<14?3:2],volta:e=>['calma',0,{},2]
},FERA_TROCA={patada:2.5,salta:5,sai:6,corre:7,tonta:5,volta:34,calma:20};
/* quanto falta para o golpe sair, de 0 a 1: é o que acende o aviso */
const PRONTO={agacha:[40,33],ergue:[28,23],raspa:[42,35],mira:[36,36]};
NA_TELA.onca={
 naParede:e=>e.plana>=1,
 desenha(g,e,cx,pe){
  const[n,u,o,ol]=FERA_JEITO[e.modo](e),d={pose:poseSuave(e,poseOnca(n,u,o),FERA_TROCA[e.modo]),olho:ol,dir:e.dir,t:e.ft};let r;const f=q=>{r=onca(q,cx,pe,d)};
  if(e.plana>=1)r=oncaNaPedra(g,cx,pe,d);
  else{
   sombraDe(g,cx,pe,84,150);
   if(e.plana>0)chapado(g,cx,pe-34,84,'#8e2f1c',e.plana*.94,f);else if(e.brilho>3)chapado(g,cx,pe-34,84,'#fff4e6',.72,f);else f(g);
  }
  e.luz=r;const m=e.mt,q=PRONTO[e.modo],k=q?m/q[e.dois&&q[1]!==36?1:0]:0;
  if(q)aviso(g,...(e.modo==='ergue'?r.pata:r.olho),.4+k*.6,1.9);
  // as unhas riscam o ar
  if(e.modo==='patada'&&m<13){g.save();g.translate(cx+e.dir*24,pe-23);g.scale(e.dir,1);for(let i=0;i<3;i++)meiaLua(g,20+i*5.6,3.9,mistura(-1.5,.2,suave(4,12,m)),mistura(-1.3,.86-i*.1,suave(0,5,m)),[[1,'#ff9a3c',.5],[.62,'#fff4d8',1]],1-suave(6,13,m));g.restore()}
  if(e.modo==='tonta')zonzo(g,[r.cabeca[0],r.cabeca[1]-19]);
  if(e.modo==='urra'||e.modo==='vence')rugido(g,r.boca,e.dir,e.modo==='urra'?m:m%92);
 },
 // olhos acesos: brilham por cima da sombra do salão
 brilho(g,e){
  const r=e.luz,m=e.mt,k=e.modo==='parede'?suave(170,70,Math.abs(p.x+5-ARENA.meio))*.55:e.modo==='desperta'?suave(0,30,m):e.modo==='corrida'?.8:e.modo==='mira'?.9+.4*suave(8,30,m):e.modo==='sai'||e.modo==='some'?.8*e.plana:0;
  if(k<=0)return;const[x,y]=r.olho,z=MOLE?1:.9+.1*Math.sin(quadro*.4);clareia(g,'#ff8a1e',x,y,20*k*z,.75);clareia(g,'#ffdf7a',x,y,6.5*k*z,.95);
 },
 luz:e=>e.plana<1?[[e.x+e.w/2,e.y+4,104,.62*(1-e.plana)]]:[]
};

/* ===== Boi de Barro: estátua que racha e acorda com brasa por dentro ===== */
const BOI_JEITO={
 estatua:()=>['parada',0,{},0],calma:e=>['calma',MOLE?0:e.ft,{},2],
 desperta:e=>['parada',e.mt,{viva:1},e.mt>(e.cena?40:18)?1:0],
 urra:e=>['urra',urraU(e),{},1],vence:e=>['urra',urraU(e),{},1],
 ronda:e=>Math.abs(e.vx)>.2?['ronda',e.ft,{fase:e.fase},1]:['parada',e.ft,{viva:1},1],
 raspa:e=>['raspa',e.mt,{},1],corre:e=>['corre',0,{fase:e.fase},1],freia:e=>['freia',e.mt,{},1],
 preso:e=>['preso',e.mt,{},3],solta:e=>['solta',e.mt,{},3],empina:e=>['empina',e.mt,{},1],pisa:e=>['pisa',e.mt,{},1],
 chifra:e=>['chifra',e.mt,{n:e.dois?40:44},1],cansa:e=>['cansa',e.ft,{},0],
 cai:e=>['cai',e.mt,{},e.mt<20?3:2],volta:e=>['ronda',e.ft,{fase:e.fase},0]
},BOI_TROCA={corre:6,preso:3,pisa:2.5,chifra:7,cansa:12,calma:30,cai:8};
NA_TELA.boi={
 desenha(g,e,cx,pe){
  const[n,u,o,ol]=BOI_JEITO[e.modo](e),m=e.mt,aberto=e.modo==='preso'||e.modo==='solta'||e.modo==='cansa',dorme=e.modo==='estatua'||e.modo==='calma'||e.modo==='volta';
  // as rachaduras contam a vida dele, e a brasa acende quando o barro está mole: é a hora de bater
  const racha=e.modo==='estatua'?0:e.modo==='desperta'?+(m>(e.cena?44:20)):Math.min(3,1+Math.floor((1-e.hp/e.max)*3)),fogo=dorme?0:e.modo==='cai'?1-suave(20,60,m):aberto?.8+(MOLE?0:.2*Math.sin(quadro*.3)):e.modo==='urra'||e.modo==='desperta'?.9:.22;
  // com o chifre preso, o corpo aparece um pouco para dentro, para a cara não sair da tela
  const x=cx+(e.modo==='desperta'&&!MOLE?Math.sin(m*1.7)*.9:0)-e.dir*13*(e.modo==='preso'?suave(0,4,m):e.modo==='solta'?1-suave(0,16,m):0),d={dir:e.dir,t:dorme&&e.modo!=='volta'?(e.modo==='calma'?e.ft:0):e.ft,pose:poseSuave(e,poseBoi(n,u,o),BOI_TROCA[e.modo]),olho:ol,racha,fogo};let r;const f=q=>{r=boi(q,x,pe,d)};
  sombraDe(g,cx,pe,96,60);if(e.modo==='corre')riscos(g,cx,pe-26,e.dir>0?0:Math.PI,suave(4,14,m));
  if(e.brilho>3)chapado(g,cx,pe-34,86,'#fff4e6',.72,f);else f(g);
  e.luz=r;e.fogo=fogo;
  const nn=e.modo==='raspa'?(e.volta1?30:e.dois?42:50):e.modo==='empina'?(e.dois?36:42):e.modo==='chifra'?(e.dois?40:44):0;
  if(nn&&m<=nn)aviso(g,...(e.modo==='empina'?r.pata:e.modo==='chifra'?r.chifre:r.olho),.4+m/nn*.6,1.9);
  // a chifrada risca o ar de baixo para cima
  if(e.modo==='chifra'&&m>=nn&&m<nn+13){const v=m-nn;g.save();g.translate(cx+e.dir*16,pe-22);g.scale(e.dir,1);for(let i=0;i<2;i++)meiaLua(g,34-i*9,5.4,mistura(1.1,-.7,suave(3,12,v)),mistura(.9,-1.35,suave(0,6,v)),[[1,'#ff9a3c',.5],[.62,'#fff4d8',1]],1-suave(6,13,v));g.restore()}
  // o pisão abre um anel no chão
  if(e.modo==='pisa'&&m<11&&!MOLE){g.globalAlpha=1-m/11;g.strokeStyle='#fff0d0';g.lineWidth=2.2*(1-m/11)+.4;g.beginPath();g.ellipse(cx+e.dir*26,pe-1,8+m*4.4,2+m*.9,0,0,TAU);g.stroke();g.globalAlpha=1}
  if(e.modo==='preso')zonzo(g,[r.cabeca[0],r.cabeca[1]-24]);
  if(e.modo==='urra'||e.modo==='vence')rugido(g,r.boca,e.dir,e.modo==='urra'?m:m%92);
 },
 brilho(g,e){const k=e.fogo||0;if(k<.1||!e.luz)return;const[x,y]=e.luz.olho;clareia(g,'#ff6a1e',e.x+e.w/2,e.y+4,46,.3*k);if(e.modo!=='estatua'&&e.modo!=='desperta'||e.mt>30)clareia(g,'#ff9a3c',x,y,9,.6*k)},
 luz:e=>[[e.x+e.w/2,e.y+2,112,.55]]
};

/* ===== Carcará-Rei ===== */
const REI_FIXO=new Set(['olho','fe','pe','ga','recua','vela']),misturaRei=(a,b,k)=>{const o={...b};for(const i in b)if(!REI_FIXO.has(i)&&typeof b[i]==='number')o[i]=mistura(+a[i]||0,b[i],k);return o};
const REI_TROCA={mergulha:3,cravado:4,rasante:6,calma:20,volta:14,desperta:8};
NA_TELA.rei={
 desenha(g,e,cx,pe){
  const m=e.mt,n=e.modo,piso=chaoEm(cx,ARENA.chao-20),cy=pe-13,solta=e.dois?34:40,
   alvo=n==='poleiro'||n==='calma'?jeitoRei(n,MOLE?0:e.ft):n==='urra'||n==='vence'?jeitoRei('urra',urraU(e)):n==='leque'?jeitoRei('leque',e.dois&&m>48?m-34:m,{solta}):n==='rasante'?jeitoRei(n,e.ft):['desperta','mira','mergulha','cravado','plana','cai'].includes(n)?jeitoRei(n,m):{...jeitoRei('paira',e.ft),...(n==='volta'?{olho:0}:{})};
  const v=e.vis||(e.vis={}),sobe={poleiro:10,calma:10,desperta:10,mergulha:10,cravado:14}[n]||0;const j=poseSuave(e,alvo,REI_TROCA[n],misturaRei);v.sobe=v.sobe===undefined?sobe:mistura(v.sobe,sobe,n==='mergulha'||n==='cravado'?.6:.2);
  const y=cy-v.sobe;let r;const f=q=>{r=rei(q,cx,y,{dir:e.dir,t:e.ft,...j})};
  // antes do mergulho, um anel no chão mostra onde o bico vai fincar
  const nm=e.dois?42:48;if(n==='mira')alvoNoChao(g,cx,piso,17,suave(nm-26,nm-14,m));if(n==='mergulha'){alvoNoChao(g,cx,piso,17,1);riscos(g,cx,y,Math.PI/2,1)}
  if(n!=='poleiro'&&n!=='calma')sombraDe(g,cx,pe,60,190);if(n==='rasante')riscos(g,cx,y,e.dir>0?0:Math.PI,suave(3,10,m));
  if(e.brilho>3)chapado(g,cx,y-4,62,'#fff4e6',.72,f);else f(g);
  e.luz=r;
  const k=n==='mira'?m/nm:n==='plana'?m/(e.seguida?24:e.dois?30:36):n==='leque'?(m<=solta?m/solta:e.dois&&m>50&&m<=68?(m-50)/18:0):0;
  if(k)aviso(g,...r.olho,.4+k*.6,1.9);
  if(n==='cravado')zonzo(g,[cx,y-26]);
  if(n==='urra'||n==='vence')rugido(g,r.boca,e.dir,n==='urra'?m:m%92);
 }
};

/* ===== Dona Cascavel: a toca, o guizo e o corpo comprido ===== */
/* desenha uma peça virada para onde a toca olha: para cima no chão, para o lado no pilar */
const naToca=(g,q,peca)=>{g.save();g.translate(q.x,q.y);if(q.p)g.rotate(q.p*Math.PI/2);for(const c of[1,0])bota(g,peca,0,0,0,1,1,c);g.restore()};
NA_TELA.cobra={
 desenha(g,e,cx,pe){
  const q=TOCAS[e.toca],m=e.mt,n=e.modo,t=e.ft,v=e.vis||(e.vis={}),hx=cx,hy=pe-10,x0=q.x-q.p*2,y0=q.p?q.y:q.y+1,perto=Math.abs(p.x+5-q.x);
  for(const o of TOCAS)naToca(g,o,BI.coVao);
  let r=null;
  const guizo=(o,sai,forca)=>{guizoNaToca(g,o.x+o.p*2,o.y,o.p*Math.PI/2,sai,t,MOLE?.25:forca);r={olho:[o.x+o.p*16,o.y-(o.p?0:16)]}};
  // a cabeça fica no meio da caixa do bote
  const cara=(pts,a,boca,olho,lingua=0,dir=e.dir)=>{const f=k=>{r=cobra(k,{pts,lado:dir,x:hx+(v.dx||0)-dir*4,y:hy+(v.dy||0)+2,dir,a,boca,olho,lingua,t})};g.save();g.beginPath();if(q.p>0)g.rect(q.x-4,-1e4,3e4,3e4);else if(q.p<0)g.rect(q.x+4-3e4,-1e4,3e4,3e4);else g.rect(-1e4,-1e4,4e4,q.y+1e4+6);g.clip();if(e.brilho>3)chapado(g,(hx+q.x)/2,(hy+q.y)/2,112,'#fff4e6',.72,f);else f(g);g.restore()};
  const dePe=(papo,a,boca,olho,lingua)=>{v.forma='pe';const h=y0-hy;if(h<9)return;cara(cobraErguida(x0,y0,hx+(v.dx||0),hy+(v.dy||0)+2,e.dir,papo),a,boca,olho,lingua)};
  const longa=(px,py,a,boca,olho,lingua)=>{v.forma='longa';v.px=px;v.py=py;cara(cobraEsticada(x0,y0,px,py,hx-e.dir*5,hy+3),a,boca,olho,lingua)};
  v.dx=v.dy=0;
  if(n==='toca')guizo(q,.45+.4*suave(190,90,perto)+(MOLE?0:.06*Math.sin(t*.05)),perto<190?1:t%200<40?.8:.05);
  else if(n==='desperta')guizo(q,1-suave((e.cena?56:26),(e.cena?64:32),m),1);
  else if(n==='urra'){const b=suave(6,16,m)*(1-suave(60,78,m));dePe(0,-.3*b,b,1,b)}
  else if(n==='vence')dePe(0,-.12,MOLE?.5:.45+.4*Math.sin(m*.28),1,1);
  else if(n==='ergue'){const k=suave(6,34,m);dePe(k,.04,.1,1);if(r)aviso(g,...r.boca,.4+m/(e.dois?34:40)*.6,1.9)}
  else if(n==='cuspe'){const z=(m-1)%13,i=(m-1)/13|0,u=i<(e.dois?4:3);dePe(u?1-i*.2-suave(0,3,z)*.35:.1,.08-(u?.2*(1-z/13):0),u?1-suave(3,12,z)*.8:.2,1)}
  else if(n==='treme')guizo(q,suave(0,12,m)*(1-suave((e.emenda?36:e.dois?41:50),(e.emenda?40:e.dois?45:54),m)),1);
  else if(n==='mirou'){if(q.p)longa((x0+hx)/2,y0,.1,.3,1,1);else{v.forma='pe';cara(cobraEsticada(x0,y0+4,x0-e.dir*3,(y0+hy)/2,hx-e.dir*4,hy+3),.02,.3,1,1)}if(r)aviso(g,...r.olho,.4+m/10*.6,1.7)}
  else if(n==='bote'){
   const u0=trava(m/13,0,1),u=u0*u0*(3-2*u0)*.4+u0*.6,ya=q.p?q.y:q.y-4,x1=q.p?mistura(q.x,e.ax,.55):mistura(q.x,e.ax,.3),y1=q.p?q.y-14:ya-84,X=mistura(q.x,x1,u),Y=mistura(ya,y1,u);
   longa(X,Y,Math.atan2(hy-Y,Math.abs(hx-X)+2)*.8,1-suave(.8,1,u)*.5,1);if(m<14&&r)riscos(g,hx,hy,Math.atan2(hy-Y,hx-X),1)}
  else if(n==='estirada'){const k=suave(0,16,m),x1=q.p?mistura(q.x,e.ax,.55):mistura(q.x,e.ax,.3),y1=q.p?q.y-14:q.y-88;
   longa(mistura(x1,mistura(q.x,e.ax,.5),k),mistura(y1,q.p?q.y+16:q.y-34,k)+(MOLE?0:Math.sin(t*.12)*.8),.06,.28+(MOLE?0:.08*Math.sin(t*.2)),e.curta?1:3,e.curta?0:suave(8,20,m));if(!e.curta&&r&&m>4)zonzo(g,[r.cabeca[0],r.cabeca[1]-12])}
  else if(n==='desce'||n==='cai'||n==='volta'&&m<=24){
   const z=n==='desce',ol=n==='cai'&&m<20?3:z?1:2;
   if(v.forma==='pe'&&z)dePe(0,.1,.1,ol);
   else{const c=n==='cai'?suave(0,18,m):1;if(v.forma==='pe'&&!z&&v.tomba===undefined)v.tomba=1;if(v.tomba&&n==='cai')v.dx=e.dir*30*c;else if(v.tomba)v.dx=e.dir*30*(1-suave(0,20,m));const k=z?1-suave(0,16,m):1,X=hx+v.dx,px=(q.x+X)/2,py=Math.min(q.p?q.y+18:q.y,hy)-(q.p?0:n==='cai'?mistura(40,16,c):Math.min(34,Math.abs(X-q.x)*.4))*k;const f0=v.forma;longa(px,py,.08,n==='cai'?.35*(1-c)+.08:.12,ol);v.forma=f0}}
  else if(n==='volta'&&m>40||n==='calma'){const k=n==='calma'?1:suave(40,70,m);if(k>.02){const f=k2=>{r=cobraEnrolada(k2,cx,pe,MOLE?60:t,k)};sombraDe(g,cx,pe-2,70);if(k<1){g.save();g.beginPath();g.rect(cx-80,pe-90,160,90);g.clip();g.translate(0,(1-k)*40);f(g);g.restore()}else f(g)}}
  for(const o of TOCAS)naToca(g,o,BI.coBorda);
  e.luz=r;if((n==='urra'||n==='vence')&&r&&r.boca)rugido(g,r.boca,e.dir,n==='urra'?m:m%92);
 },
 brilho(g,e){const n=e.modo,k=n==='mirou'?1:n==='urra'||n==='ergue'||n==='cuspe'||n==='bote'?.6:0;if(!k||!e.luz)return;const[x,y]=e.luz.olho;clareia(g,'#ffb52e',x,y,16*k,.6);clareia(g,'#fff0a0',x,y,5*k,.8)},
 // a toca que treme aparece no escuro, a verdadeira e a falsa do mesmo jeito
 luz(e){const l=TOCAS.map(q=>[q.x,q.y-8,46,.34]);if(!['some','toca'].includes(e.modo))l.push([e.x+13,e.y+10,78,.55]);if(e.modo==='treme')for(const i of[e.toca,e.falsa])if(i>=0)l.push([TOCAS[i].x+TOCAS[i].p*8,TOCAS[i].y-10,62,.5]);return l}
};
/* o chefe da sala, no lugar entre dois passos do jogo */
function desenhaFera(g,a){const e=fera,[x,y]=ip(e,a);NA_TELA[e.id].desenha(g,e,x+e.w/2,y+e.h)}

/* ---------- o que fecha a arena na hora da luta ---------- */
function portaDaArena(g,k,r){
 if(portaT<=0||!ARENA||!CHEFE_DA[r.id])return;const z=suave(0,1,portaT);
 for(const x of ARENA.portas){
  if(k.fecho){const i=x/T|0,a=r.g.findIndex(l=>l[i]==='P');if(a<0)continue;let b=a;while(r.g[b]?.[i]==='P')b++;const y0=a*T,y=r.chao[x|0]<b*T+T&&r.chao[x|0]>y0?r.chao[x|0]+3:b*T+2,q=k.fecho.porteira;g.save();g.beginPath();g.rect(x-20,y0-2,40,y-y0+3);g.clip();if(q)g.drawImage(q.c,x-q.x,y-q.y-(1-z)*(y-y0+8),q.w,q.h);else{const{cima:c,baixo:d}=k.fecho.dentes,v=1-z;g.drawImage(d.c,x-d.x,y-d.y+v*50,d.w,d.h);g.drawImage(c.c,x-c.x,y0-v*66,c.w,c.h)}g.restore();continue}
  const y=r.chao[x]+4;
  if(r.id==='n'){ // redemoinho de poeira e pena
   const h=y-14,t=MOLE?0:quadro;g.lineCap='round';
   for(let i=0;i<34;i++){const u=i/34,w=(9+6*Math.sin(u*5+t*.05)+7*u*u)*z,X=x+Math.sin(u*7+t*.07)*3.4,a=t*.24+i*1.3;g.globalAlpha=(.2+.34*(i%3===0))*z;g.strokeStyle=i%3?'#cdb09a':'#fff0dc';g.lineWidth=i%3?3.4:1.3;g.beginPath();g.ellipse(X,y-6-u*h,w,3.2,0,a,a+2.5);g.stroke()}
   for(let i=0;i<7;i++){const u=(i*.37+t*.006)%1,a=t*.12+i*2;g.globalAlpha=z*Math.sin(u*Math.PI);g.fillStyle=i&1?'#573725':'#f4e8cb';g.save();g.translate(x+Math.cos(a)*(11+u*7),y-8-u*h);g.rotate(a*1.6);g.beginPath();g.ellipse(0,0,4,1.3,0,0,TAU);g.fill();g.restore()}
   g.globalAlpha=1;continue}
  if(r.id==='o'){ // porteira de tábua que desce do alto
   const q=k.porteira;if(!q)continue;g.save();g.beginPath();g.rect(x-14,190,28,y-190);g.clip();g.drawImage(q.c,x-q.x,y-q.y-(1-z)*86,q.w,q.h);g.restore();continue}
  if(!k.dentes)continue;const{cima:c,baixo:b}=k.dentes,v=1-z;
  g.save();g.beginPath();g.rect(x-20,166,40,y-166);g.clip();g.drawImage(b.c,x-b.x,y-b.y+v*50,b.w,b.h);g.drawImage(c.c,x-c.x,166-v*66,c.w,c.h);g.restore();
 }
}
