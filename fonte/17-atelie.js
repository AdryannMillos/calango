/* ---------- ateliê: tudo de perto, e o antes e depois ---------- */
const LISTA={
 calango:{nome:'Calango',poses:[['parado','Parado'],['corre','Correndo'],['sobe','Pulando'],['golpeA','Golpe'],['golpeCima','Para cima'],['golpeBaixo','Para baixo'],['dash','Carreira'],['parede','Na parede'],['bebe','Bebendo água'],['foge','Fuga']]},
 esc:{nome:'Escorpião',poses:[['anda','Andando'],['arma','Avisando'],['bote','Ferroada']]},
 car:{nome:'Carcará',poses:[['voa','Voando'],['arma','Avisando'],['merg','Mergulho']]},
 gal:{nome:'Galo de barro',poses:[['anda','Andando'],['arma','Avisando'],['pula','Pulando']]},
 tra:{nome:'Traíra',poses:[['salta','Pulando']]},
 boi:{nome:'Boi de Barro',poses:[['ronda','Andando'],['raspa','Vem marrada'],['corre','Marrada'],['preso','Chifre preso'],['empina','Vem pisão'],['chifra','Chifrada'],['urra','Berro'],['calma','Dormindo']]},
 rei:{nome:'Carcará-Rei',poses:[['paira','No ar'],['mira','Vem mergulho'],['mergulha','Mergulho'],['cravado','Bico preso'],['plana','Vem rasante'],['leque','Leque de penas'],['urra','Grito'],['calma','Pousado']]},
 cobra:{nome:'Dona Cascavel',poses:[['pe','De pé'],['cospe','Cuspe'],['bote','Bote'],['guizo','Guizo'],['calma','Dormindo']]},
 onca:{nome:'Onça-Pintada',poses:[['ronda','Rondando'],['agacha','Vem bote'],['salta','Bote'],['patada','Patada'],['raspa','Vem carreira'],['corre','Carreira'],['tonta','Zonza'],['urra','Rugido'],['calma','Dormindo']]},
 /* os chefes novos posam com o desenho de verdade do jogo. novo: tamanho na mesa, onde ficam e quanto do chão sobem. Cada pose: nome, quadros da volta e quadro parado */
 ursa:{nome:'La Ursa',novo:[.62,.48],poses:[['calma','Em paz',120,30],['danca','Dançando',96,20],['pandeiro','Pandeiro',60,24],['urra','Rugido',92,30]]},
 tatu:{nome:'Zé Bolão',novo:[.95,.48],poses:[['calma','Em paz',120,30],['rola','Rolando',90,60],['cansa','Cansado',90,30],['urra','Rugido',92,30]]},
 aranha:{nome:'Caranguejeira',novo:[.8,.48],poses:[['calma','Em paz',120,30],['bote','Bote',70,20],['pelos','Pelos',70,24],['urra','Rugido',92,30]]},
 cabra:{nome:'Cabriola',novo:[.8,.48],poses:[['calma','Em paz',120,30],['marrada','Marrada',80,24],['bafo','Bafo de fogo',90,40],['urra','Rugido',92,30]]},
 bibi:{nome:'Bibiana',novo:[1.1,.5],poses:[['calma','Em paz',120,30],['tiro','Estilingue',60,24],['chute','Chute',60,30],['urra','Desafio',92,30]]},
 coronel:{nome:'Coronel Teiú',novo:[.62,.48],poses:[['calma','Em paz',120,30],['bengala','Bengalada',70,24],['garrucha','Garrucha',80,30],['rabo','Rabada',70,30],['urra','Rugido',92,30]]},
 boitata:{nome:'Boitatá',novo:[.62,.72,14],poses:[['calma','Em paz',120,30],['arco','Voando',120,30],['urra','Rugido',92,30]]},
 perna:{nome:'Perna Cabeluda',novo:[.62,.5],poses:[['calma','Em paz',120,30],['salto','Vai pular',60,30],['chute','Chute',60,40],['sapateia','Sapateado',90,40],['urra','Desafio',92,30]]},
 quibungo:{nome:'Quibungo',novo:[.56,.5],poses:[['calma','Em paz',120,30],['ronda','Acordado',120,30],['engole','Boca das costas',120,60],['morde','Mordida',60,38],['urra','Rugido',92,30]]},
 rasga:{nome:'Rasga-Mortalha',novo:[.62,.5],poses:[['calma','Em paz',120,30],['ronda','Voando',120,30,16],['grito','Grito',80,40,10],['urra','Aviso',92,30,10]]},
 mamu:{nome:'Mestre Mamulengo',novo:[.42,.36],poses:[['calma','Em paz',120,30],['soco','Soco',80,20],['palma','Palma',80,20],['urra','Risada',92,30]]},
 fulo:{nome:'Comadre Fulozinha',novo:[.98,.5],poses:[['calma','Em paz',120,30],['chicote','Trançada',70,30],['assobio','Assobio',90,30],['urra','Grito',92,30]]},
 caudal:{nome:'O Caudal',novo:[.36,.5,17],poses:[['calma','Em paz',120,30],['ronda','Acordado',120,30],['abre','De coração aberto',120,60],['urra','Lamento',92,30]]},
 medo:{nome:'O Medo',novo:[1.2,.52],poses:[['calma','Em paz',120,30],['ronda','De olho',120,30],['golpe','Golpe',40,12],['urra','Crescendo',92,30]]},
 mor:{nome:'Morcego',poses:[['voa','Voando'],['dorme','Dormindo']]},
 sapo:{nome:'Sapo cordelista',poses:[['quieto','Quieto'],['fala','Conversando']]}
};
const mesa=$('mesa'),MK=13;let quem='calango',gesto='parado',mesaFundo=null,mesaT=0,mesaVista=false,mesaSuja=true;
/* um pedacinho do Terreiro pintado em tamanho grande, para servir de palco */
async function pintaMesa(){
 const w=mesa.width/MK,h=mesa.height/MK,c=tela(mesa.width,mesa.height),g=pincel(c),luz=LUZ.dourada,ceu=cena.s?.cam;
 g.fillStyle='#d9a56a';g.fillRect(0,0,c.width,c.height);
 if(ceu){const f=tela(300,300*c.height/c.width),q=pincel(f);for(const k of ceu.slice(0,3))q.drawImage(k.c,0,0,k.w*1.9,k.h*1.55);g.drawImage(desfocar(f,2),0,0,c.width,c.height)}
 const y0=h-13,campo=campoDe((x,y)=>y>=y0+Math.sin(x*.11)*.7,Math.ceil(w),Math.ceil(h),1),t=tela(c.width,c.height);
 g.save();g.scale(MK,MK);{const longe=(q,x,y,e)=>por(g,{...q,c:desfocar(q.c,1)},x,y,{esc:e,ar:.12,arCor:[.95,.6,.38]});longe(mandacaru(58,4,luz,5),w*.87,y0+3,1);longe(moita(30,15,2,luz,5),w*.99,y0+3,1);longe(moita(26,13,4,luz,5,{seca:.7}),w*.05,y0+3,1)}for(let i=0;i<7;i++)por(g,capim(6+i%3*2,i,luz,MK,{n:14}),w*(.02+i*.16),y0+2);g.restore();
 await pintaMassa(t,campo,{mat:'barro',luz,ux:660,uy:330,E:MK,esc:2.3,relevo:.42});g.drawImage(t,0,0);
 g.save();g.scale(MK,MK);por(g,moita(11,6,2,luz,MK,{seca:.2}),w*.1,y0+3);por(g,capim(5,9,luz,MK,{n:12}),w*.76,y0+4);por(g,capim(4,5,luz,MK,{n:10}),w*.34,y0+5);g.restore();
 mesaFundo=c;mesaSuja=true;
}
function desenhaMesa(){
 if(!mesaFundo)return;const g=mesa.getContext('2d'),w=mesa.width/MK,h=mesa.height/MK,y0=h-12.6;if(!MOLE)mesaT++;const t=mesaT;
 g.setTransform(1,0,0,1,0,0);g.drawImage(mesaFundo,0,0);g.setTransform(MK,0,0,MK,0,0);GRANDE=true;
 const chao=(x,l)=>{const q=g.createRadialGradient(0,0,0,0,0,l);q.addColorStop(0,'rgba(20,8,8,.55)');q.addColorStop(1,'rgba(20,8,8,0)');g.save();g.translate(x,y0+.4);g.scale(1,.16);g.fillStyle=q;g.fillRect(-l,-l,l*2,l*2);g.restore()},cic=(n,a)=>{const u=MOLE?a:t%n;return u};
 if(quem==='calango'){
  const x=w*.5,golpe=gesto[0]==='g';let u=t,o={fase:t*.42},ex={},y=y0;
  if(golpe){u=Math.min(14,cic(46,5)*.8);o={ar:gesto==='golpeBaixo'};ex={olho:1};if(gesto==='golpeBaixo'){y-=16;ex.noAr=1}}
  if(gesto==='sobe'){const v=cic(70,18)/70,q=Math.sin(Math.PI*Math.min(1,v*1.35));y-=q*13;if(v>.74){gestoPose='parado'}else gestoPose=v<.37?'sobe':'cai';ex={noAr:1}}else gestoPose=gesto;
  if(gesto==='parede'){y-=8;ex={noAr:1}}if(gesto==='dash')ex={olho:1};
  if(gesto==='bebe'){u=Math.min(48,cic(84,28));ex={leva:levaQuartinha(u),olho:viraGole(u)>.4?2:0}}
  if(gesto==='foge')ex={cauda:false,boca:1.1,olho:4,semArma:true};
  if(y>y0-1)chao(x,20);else chao(x,15);
  const alvo=poseDe(gestoPose,u,o);mesaPose=mesaPose?misturaPose(mesaPose,alvo,golpe?.5:.24):alvo;
  if(ex.aceso){g.globalCompositeOperation='lighter';clareia(g,'#ffa440',x+10,y-22,34,.5*ex.aceso);g.globalCompositeOperation='source-over'}
  calango(g,x,y,1,{pose:mesaPose,t,traje,arma,garras:p?.garras||gesto==='parede',...ex});
  if(golpe)riscoVivo(g,x+(gesto==='golpeA'?3:1),y-(gesto==='golpeCima'?17:gesto==='golpeBaixo'?9:13),1,gesto==='golpeCima'?'u':gesto==='golpeBaixo'?'d':'s',false,u/14,arma);
 }else{
  const x=w*.48;g.save();if(LISTA[quem].novo)chefeNaMesa(g,w,y0,t,cic,chao);const k=quem==='mor'?1.5:quem==='sapo'?1.08:1.3;
  if(quem==='esc'){const c=cic(120,gesto==='bote'?60:40),a=gesto==='anda'?0:gesto==='arma'?suave(0,30,c):suave(0,40,c)*(1-suave(52,58,c)),b=gesto==='bote'?suave(54,60,c)*(1-suave(78,100,c)):0;chao(x,30);g.translate(x,y0);g.scale(k,k);escorpiao(g,0,0,{dir:1,t,arma:a,bote:b,parado:gesto!=='anda'})}
  if(quem==='car'){chao(x,20);g.translate(x,y0-26);g.scale(k,k);carcara(g,0,0,{dir:1,t:MOLE?19:t,arma:gesto==='arma'?1:0,mergulho:gesto==='merg'?1:0})}
  if(quem==='mor'){chao(x,12);g.translate(x,y0-26);g.scale(k,k);morcego(g,0,0,{dir:1,t,dorme:gesto==='dorme'})}
  if(quem==='onca'){
   const z=gesto==='salta'||gesto==='patada'?.6:gesto==='corre'?.64:.68,c=cic(gesto==='patada'?74:gesto==='salta'?96:92,gesto==='patada'?40:gesto==='salta'?26:28);let u=t,o={fase:t*(gesto==='corre'?.4:.13)},y=y0,n=gesto,ol=1;
   if(gesto==='patada'){if(c<34){n='ergue';u=c}else if(c<52)u=c-34;else{n='aterra';u=c-43}}
   if(gesto==='salta'){if(c<20){n='agacha';u=c}else if(c<58){const v=(c-20)/38;o.vy=mistura(-7,7,v);y-=Math.sin(v*Math.PI)*17}else{n='aterra';u=c-58}}
   if(gesto==='urra')u=c;if(gesto==='tonta')ol=3;if(gesto==='calma')ol=2;if(gesto==='ronda')ol=0;
   const alvo=poseOnca(n,u,o);mesaPose=mesaPose?misturaPose(mesaPose,alvo,n==='patada'?.6:.3):alvo;
   const X=w*(gesto==='salta'?.5:gesto==='patada'?.47:gesto==='corre'?.57:.565);chao(X,34);g.translate(X,y);g.scale(z,z);onca(g,0,0,{dir:1,t,pose:mesaPose,olho:ol});
  }
  if(quem==='gal'){const a=gesto==='pula',c=cic(64,22),v=Math.min(1,c/40),y=a?y0-Math.sin(v*Math.PI)*11:y0,z=a?1.3:1.55;chao(x,20);g.translate(x,y);g.scale(z,z);galo(g,0,0,{dir:1,t,arma:gesto==='arma'?1:0,ar:a&&v<1,vy:mistura(-4,4,v)})}
  if(quem==='tra'){const v=cic(96,30)/96,a=Math.min(1,v*1.25);chao(x,18);g.translate(x+(a-.5)*22,y0-6-Math.sin(a*Math.PI)*34);g.scale(1.6,1.6);traira(g,0,0,{dir:1,t,a:mistura(-1.1,1.1,a)})}
  if(quem==='boi'){
   const n={raspa:50,empina:60,chifra:74,urra:92,preso:112}[gesto],u=n?cic(n,{raspa:26,empina:36,chifra:42,urra:26,preso:30}[gesto]):t;let m=gesto,q=u;if(gesto==='empina'&&u>=42){m='pisa';q=u-42}if(gesto==='chifra'&&u>58){m='parada';q=0}
   const alvo=poseBoi(m,q,{fase:t*(gesto==='corre'?.34:.12),n:44,viva:1});mesaPose=mesaPose?misturaPose(mesaPose,alvo,m==='pisa'||m==='chifra'?.55:.25):alvo;
   const bx=w*({raspa:.44,corre:.44,chifra:.43,preso:.42}[gesto]||.48);chao(bx,36);g.translate(bx,y0);g.scale(.6,.6);boi(g,0,0,{dir:1,t,pose:mesaPose,olho:gesto==='calma'?2:gesto==='preso'?3:1,racha:gesto==='calma'?0:2,fogo:gesto==='calma'?0:gesto==='preso'||gesto==='urra'?.9:.3})}
  if(quem==='rei'){
   const n={mira:48,leque:70,urra:92,plana:36,cravado:60,mergulha:20}[gesto],u=n?cic(n,{mira:40,leque:38,urra:30,plana:24,cravado:20,mergulha:12}[gesto]):t,alvo=gesto==='paira'?jeitoRei('paira',t):jeitoRei(gesto,u,{solta:40});mesaPose=mesaPose?misturaRei(mesaPose,alvo,.22):alvo;
   const no=gesto==='calma'||gesto==='cravado';chao(w*.5,no?26:20);g.translate(w*.5,no?y0-19:y0-({mira:23,leque:22,urra:21,plana:23}[gesto]||28));g.scale(.68,.68);rei(g,0,0,{dir:1,t,...mesaPose})}
  if(quem==='cobra'){
   const z=.62;g.translate(w*.5,y0);g.scale(z,z);const s=Math.sin(t*.07)*4,c=cic(gesto==='bote'?120:70,gesto==='bote'?50:20),tx=gesto==='bote'?-34:0,sai=gesto!=='calma',anel=q=>{if(!sai)return;g.save();g.translate(tx,0);g.scale(1.25,1.25);g.drawImage(q.c,-q.x,-q.y,q.w,q.h);g.restore()};if(!sai)chao(0,34);anel(BI.coVao);
   if(gesto==='calma')cobraEnrolada(g,0,0,t,1);
   else if(gesto==='guizo')guizoNaToca(g,0,0,0,1,t,1);
   else if(gesto==='bote'){const k=suave(8,22,c)*(1-suave(92,116,c)),X=mistura(-6,44,k),Y=mistura(-52,-15,k);cobra(g,{pts:cobraEsticada(-34,2,mistura(-30,6,k),mistura(-34,-62,k),X-5,Y+3),lado:1,x:X-4,y:Y+2,dir:1,a:mistura(-.1,.5,k)*(1-suave(30,50,c)),boca:c<30?1:.35,olho:1,lingua:c>40?1:0,t})}
   else{const b=gesto==='cospe'?suave(4,24,c)*(1-suave(40,60,c)):0;cobra(g,{pts:cobraErguida(0,2,s,-72,1,b),lado:1,x:s-4,y:-70,dir:1,a:-.15*b,boca:gesto==='cospe'?b:.12,olho:1,lingua:gesto==='pe'&&t%90<30?1:0,t})}anel(BI.coBorda)}
  if(quem==='sapo'){chao(x,30);g.translate(x,y0);g.scale(k,k);sapo(g,0,0,{t,fala:gesto==='fala'})}
  g.restore();
 }
 GRANDE=false;mesaSuja=false;
}
/* os doze chefes da versão grande: o mesmo desenho da luta, em cima da mesa */
let mesaFera=null;
function chefeNaMesa(g,w,y0,t,cic,chao){
 const L=LISTA[quem],[z,onde,sobe=0]=L.novo,[,,n,meio,ar=0]=L.poses.find(q=>q[0]===gesto);
 if(!mesaFera||mesaFera.id!==quem||mesaFera.modo!==gesto)mesaFera=modelo(quem,gesto);const e=mesaFera,X=e.x+e.w/2+(quem==='mamu'?34:0),Y=e.y+e.h;
 e.mt=cic(n,meio);e.ft=t;e.fase=t*.12;if(quem==='caudal'){e.abre=gesto==='abre'?suave(10,50,e.mt)*(1-suave(100,118,e.mt)):0}if(quem==='quibungo')e.abre=gesto==='engole'?suave(10,50,e.mt)*(1-suave(100,118,e.mt)):0;if(quem==='boitata')for(const[i,q]of e.pts.entries())q.y=Y-13+Math.sin(i*.105-(MOLE?0:t*.05))*(5+i*.2);
 if(ar||sobe)chao(w*.5,24);g.save();g.translate(w*onde,y0-ar-sobe);g.scale(z,z);posa(g,e,t,X,Y);g.restore();
}
let gestoPose='parado',mesaPose=null;
function botoes(caixa,nome,itens,atual,muda){
 const f=$(caixa);f.querySelectorAll('label').forEach(l=>l.remove());
 for(const[v,t]of itens){const l=document.createElement('label'),i=document.createElement('input'),s=document.createElement('span');i.type='radio';i.name=nome;i.value=v;i.checked=v===atual;s.textContent=t;l.append(i,s);i.addEventListener('change',()=>{muda(v);mesaSuja=true});f.append(l)}
}
function montaAtelie(){
 {const g=pincel(mesa);g.fillStyle='#d9bfa0';g.font='600 34px "Work Sans",sans-serif';g.textAlign='center';g.fillText('Preparando a mesa…',mesa.width/2,mesa.height/2)}
 const gestos=()=>botoes('g-gesto','gesto',LISTA[quem].poses,gesto,v=>{gesto=v;mesaT=0;mesa.setAttribute('aria-label',LISTA[quem].nome+' em tamanho grande')});
 botoes('g-quem','quem',Object.entries(LISTA).map(([k,v])=>[k,v.nome]),quem,v=>{quem=v;gesto=LISTA[v].poses[0][0];mesaT=0;mesaPose=null;mesa.setAttribute('aria-label',LISTA[v].nome+' em tamanho grande');gestos();$('g-roupa').disabled=$('g-arma').disabled=v!=='calango'});gestos();
 botoes('g-roupa','roupa',Object.entries(TRAJES).map(([k,v])=>[k,v.nome]),traje,v=>{traje=v});
 botoes('g-arma','arma',Object.entries(ARMAS).map(([k,v])=>[k,v.nome]),arma,v=>{arma=v;if(gesto==='parado'){gesto='golpeA';gestos()}});
}

/* antes e depois: a foto antiga do protótipo 3 e a mesma ideia de cena no jogo de agora */
const PARES=[['s','Terreiro',{x:424,cx:356}],['l','Lajedo',{x:522,cx:440,bicho:1}],['a','Lajedo alto',{x:262,y:336,cx:250,bicho:1}],['g','Gruta',{x:270,cx:236,bicho:1}]];
let par='s';const depois={};
function fotografa(id){
 const o=PARES.find(q=>q[0]===id)[2],r=SALA[id],g0={cur,camX,camY,camAX,camAY,estado,bichos,caidos,cauda,quadro,tremor,escuro,faiscas,fera,tralhas,p:{...p},vis:{...vis}};fera=null;tralhas=[];
 cur=r;trocaClima(r.clima);Object.assign(p,{x:r.x*T+o.x-5,y:r.y*T+(o.y||r.chao[o.x])-20,vx:0,vy:0,face:1,onGround:true,rest:false,atk:0,inv:0,knock:0,dashT:0,goleT:0,hasTail:true,t:30,pouso:0,liso:false});p.px=p.x;p.py=p.y;estado='jogo';cauda=null;tremor=escuro=0;faiscas=[];quadro=40;vis.rastro=[];vis.nome='parado';vis.pose=vis.de=poseDe('parado',30);
 poeBichos();for(const e of bichos){e.ft=8;if(id==='l'&&e.t==='esc'){e.x=r.x*T+562;e.dir=-1}if(id==='l'&&e.t==='car'){e.x=r.x*T+586;e.y=r.y*T+196;e.dir=-1}if(id==='a'&&e.t==='car'){e.x=r.x*T+316;e.y=r.y*T+276;e.dir=-1}if(id==='g'&&e.t==='esc'){e.x=r.x*T+318;e.dir=-1}e.px=e.x;e.py=e.y}
 camX=camAX=trava(r.x*T+o.cx-VW/2,r.x*T,(r.x+r.w)*T-VW);camY=camAY=trava(p.y-VH*.6,r.y*T,(r.y+r.h)*T-VH);
 desenha(1);const c=tela(960,540);pincel(c).drawImage(cv,0,0,960,540);depois[id]=c;
 ({cur,camX,camY,camAX,camAY,estado,bichos,caidos,cauda,quadro,tremor,escuro,faiscas,fera,tralhas}=g0);Object.assign(p,g0.p);Object.assign(vis,g0.vis);trocaClima(cur.clima);
 fixas.delete(id);if(id===par)mostraPar();
}
/* a foto só é tirada quando a comparação aparece na tela, para não atrapalhar o jogo */
let comparaVista=false,mesaPede=false,mesaPinta=false;
function pedeFoto(){if(!comparaVista||depois[par]||estado==='espera')return;if(cena[par])fotografa(par);else apressa(par)}
async function preparaMesa(){if(!mesaPede||mesaPinta)return;if(!cena.s)return apressa('s');mesaPinta=true;await pintaMesa();fixas.delete('s')}
function mostraPar(){
 const a=$('antes'),d=$('depois'),im=$('foto-'+par);const g=pincel(a);g.imageSmoothingEnabled=false;
 const vai=()=>g.drawImage(im,0,0,960,540);im.complete?vai():im.onload=vai;
 const q=pincel(d);if(depois[par])q.drawImage(depois[par],0,0);else{q.fillStyle='#160d0b';q.fillRect(0,0,960,540);q.fillStyle='#d9bfa0';q.font='600 26px "Work Sans",sans-serif';q.textAlign='center';q.fillText('Pintando esta sala…',480,280)}
}
function montaPares(){
 botoes('g-par','par',PARES.map(q=>[q[0],q[1]]),par,v=>{par=v;mostraPar();pedeFoto()});
 const f=$('regua'),m=()=>$('compara').style.setProperty('--x',f.value+'%');f.addEventListener('input',m);m();mostraPar();
 $('veja').addEventListener('toggle',()=>{if($('veja').open)pintaMapaInteiro($('inteiro'))});
}
/* tudo o que a oficina pede ao jogo passa por aqui. A página só do jogo fica sem este arquivo, e o jogo roda do mesmo jeito */
const oficina={
 disco:mostraDisco,
 quadro(){olhaDisco();if(mesaVista&&!document.hidden&&(mesaSuja||!MOLE))desenhaMesa()},
 pintou(id){if(id===par)pedeFoto();if(id==='s')preparaMesa()},
 monta(){
  montaAtelie();montaPares();
  new IntersectionObserver(e=>{mesaVista=e[e.length-1].isIntersecting}).observe(mesa);
  new IntersectionObserver(e=>{comparaVista=e[e.length-1].isIntersecting;pedeFoto()},{rootMargin:'200px'}).observe($('compara'));
  new IntersectionObserver(e=>{if(e[e.length-1].isIntersecting){mesaPede=true;preparaMesa()}},{rootMargin:'500px'}).observe(mesa);
 }
};
