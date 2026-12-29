/* ---------- as assombrações do Engenho. Quando a Vila se esvaziou, acabou quem contasse história na calçada: sem quem conte, elas saíram andando.
   Cada uma tem uma regra, e quem sabe a regra passa. O desenho está em 12n-lendas.js; como aparecem na tela, em 14h-lendas.js.
   A Perna Cabeluda e o Quibungo são chefes: 13i7-perna-quibungo.js. A Rasga-Mortalha já morava no sótão ---------- */
const LENDAS=[
 {id:'papafigo',nome:'Papa-Figo',sala:'e1',regra:'Contra ele não se luta. Quando a luz dele vier, feche-se na caixa e não se mexa.',sabe:()=>feitos.has('papafigo')},
 {id:'moca',nome:'Num-se-pode',sala:'e2',regra:'Ela pede fogo. Dê. Quem nega vê ela crescer até tapar a lua.',sabe:()=>feitos.has('lampiao')},
 {id:'perna',nome:'Perna Cabeluda',sala:'e3',regra:'Só tem uma perna e só sabe pular. Na hora do pulo, passe por baixo.',sabe:()=>vencidas.has('perna')},
 {id:'quibungo',nome:'Quibungo',sala:'e12',regra:'Ele engole pela boca que tem nas costas. Jogue uma bombinha lá dentro.',sabe:()=>vencidas.has('quibungo')},
 {id:'emparedada',nome:'A Emparedada',sala:'e6',regra:'Siga o gemido. Onde ele é mais forte, a parede é oca.',sabe:()=>feitos.has('emparedada')},
 {id:'cor',nome:'Cobra de ouro',sala:'e5',regra:'Corrente de ouro esquecida no chão não é corrente. Bata antes de pegar.',sabe:()=>matou.cor>0},
 {id:'botija',nome:'A botija',sala:'e9',regra:'Quem dorme na rede certa sonha com ouro enterrado. Vá direto, sem conversar com ninguém no caminho.',sabe:()=>feitos.has('botija')},
 {id:'rasga',nome:'Rasga-Mortalha',sala:'e7',regra:'Quando ouvir o pano rasgar, saia de baixo.',sabe:()=>vencidas.has('rasga')}
];
/* o que vale só enquanto ele está na sala; o que fica guardado mora em "feitos" */
const lenda={velho:null,espera:0,guarda:[],caixa:0,porta:null,saco:0,sonho:0,fere:0,sai:0,livre:1,geme:0,som:0,aponta:0,cresce:0,recado:''};
function entraLendas(r){
 Object.assign(lenda,{velho:null,guarda:[],caixa:0,saco:0,sonho:0,fere:0,sai:0,livre:1,geme:0,gemeu:0,som:0,recado:'',porta:{sala:r.id,x:p.safe.x,y:p.safe.y},espera:feitos.has('papafigo')?840:300,aponta:feitos.has('lampiao')?1:0,cresce:feitos.has('negou')?1:0});
}
function andaLendas(){
 if(estado!=='jogo')return;
 if(lenda.recado){msg(lenda.recado,420);lenda.recado=''}
 const s=cur.id;escondeNaCaixa();
 if(s==='e1')andaPapaFigo();else if(s==='e2')andaMoca();else if(s==='e6')andaEmparedada();else if(s==='e9')andaSonho();
}
/* ===== Papa-Figo: no canavial, quem corre vai para o saco. Quem vira caixa, ele nem vê ===== */
const PASSO_DELE=1.393,LUZ_DELE=125;
const podeCaixa=()=>cur.id==='e1'&&p.onGround&&!p.rest&&p.knock<=0&&p.goleT<=0&&p.atk<=0&&!p.caixa&&!p.gr&&!!teclas.dn&&!teclas.l&&!teclas.r&&!teclas.j&&Math.abs(p.vx)<.6;
/* parado e abaixado: fecha a caixa e fica quieto lá dentro. Deslizar é outra coisa (13a2-corpo.js), e caixa que corre ele vê */
function escondeNaCaixa(){
 if(podeCaixa()){const a=lenda.caixa;lenda.caixa=Math.min(1,a+1/12);p.vx=0;p.olha=0;if(a<1&&lenda.caixa>=1)som('madeira')}
 else if(lenda.caixa>0)lenda.caixa=Math.max(0,lenda.caixa-1/6);
}
/* os pés dele no passo f (em voltas): onde cada um está, quanto subiu e quanto o calcanhar levantou */
const passoDele=f=>{const u=((f%1)+1)%1;if(u<.56){const k=u/.56;return[mistura(38,-40,k),0,k>.72?(k-.72)*1.5:0]}const k=(u-.56)/.44,s=Math.sin(k*Math.PI);return[mistura(-40,38,suave(0,1,k)),15*s,(1-k)*.42-.16*s]};
const luzDele=v=>({x:v.x+56*v.d,y:v.y-88+v.baixa*34,r:LUZ_DELE*v.luz});
const chaoDele=x=>chaoEm(trava(x,cur.x*T+8,(cur.x+cur.w)*T-8),(cur.y+16)*T);
function pisaForte(x,y,k){tremor=Math.max(tremor,7*k);som('passada',.25+.75*k);if(k>.3)poeira(x,y,Math.round(8*k),0)}
function andaPapaFigo(){
 const px=p.x+5,v=lenda.velho;
 if(!v){
  // os bichos voltam para o lugar deles, longe de onde ele está
  if(lenda.guarda.length){const volta_=lenda.guarda.filter(e=>Math.abs(e.x-px)>120);if(volta_.length){lenda.guarda=lenda.guarda.filter(e=>!volta_.includes(e));bichos.push(...volta_)}}
  if(p.rest||perto()?.k==='recado')return;
  if(--lenda.espera>0&&(feitos.has('papafigo')||Math.abs(px-lenda.porta.x)<150))return;
  // vem sempre do lado que tem mais sala
  const x0=cur.x*T,x1=(cur.x+cur.w)*T,lado=px-x0<x1-px?1:-1;
  lenda.velho={modo:'longe',t:0,x:px+lado*470,y:0,d:-lado,f:.02,luz:0,baixa:0,visto:0,cheirou:0,passou:0};
  for(const e of bichos)if(e.vivo){poeira(e.x+e.w/2,e.y+e.h,4,0);lenda.guarda.push(e)}bichos=[];
  if(!feitos.has('papafigo'))msg('O chão está tremendo. Pare, segure {baixo} e feche-se na caixa.',420);
  return;
 }
 v.t++;
 if(v.modo==='longe'){v.x+=0;if(v.t%50===8)pisaForte(v.x,chaoDele(v.x),.16+v.t/420);if(v.t>=120){v.modo='anda';v.t=0;v.x=px-v.d*Math.max(440,Math.min(470,Math.abs(v.x-px)));v.y=chaoDele(v.x)}return}
 const L=luzDele(v),dentro=v.luz>.9&&Math.hypot(px-L.x,p.y+10-L.y)<L.r-5,some=lenda.caixa>=1,fecha=podeCaixa();
 if(dentro&&!some&&!fecha){if(++v.visto===1)som('amola',.5);if(v.visto>(v.modo==='cheira'?8:22))return botaNoSaco()}else v.visto=Math.max(0,v.visto-2);
 if(v.modo==='cheira'){ // parou em cima da caixinha: abaixa o candeeiro, olha e vai embora
  v.baixa=v.t<20?suave(0,20,v.t):v.t>66?1-suave(66,86,v.t):1;if(v.t===22)msg('“Hum… Só uma caixinha de fósforo. Vazia, pelo peso.”',200);if(v.t>=88){v.modo='anda';v.t=0;v.baixa=0}return}
 const f0=v.f;v.f+=.01;v.x+=v.d*PASSO_DELE;v.y=mistura(v.y,chaoDele(v.x),.2);v.luz=Math.min(1,v.luz+.025);
 if(Math.floor(v.f*2)!==Math.floor(f0*2))pisaForte(v.x+38*v.d,v.y,trava(1.05-Math.abs(v.x-px)/560,.14,1));
 if(some&&dentro&&!v.cheirou&&(L.x-px)*v.d>=-2){v.modo='cheira';v.t=0;v.cheirou=1;return}
 const passou=(v.x-px)*v.d;
 if(v.cheirou&&!v.passou&&passou>74){v.passou=1;if(!feitos.has('papafigo')){feitos.add('papafigo');som('moeda');for(let i=0;i<12;i++)moedas.push({x:v.x-v.d*(58+i*2),y:v.y-24,w:5,h:5,vx:acaso(-.9,.9),vy:-acaso(.4,2),t:-i*4,onGround:false});msg('Para o velho, você é só uma caixinha no chão. E o saco dele tem um furo.',420)}}
 if(passou>340||v.x<cur.x*T-150||v.x>(cur.x+cur.w)*T+150){lenda.velho=null;lenda.espera=feitos.has('papafigo')?2400:900}
}
/* viu, pegou: ele acorda na porta por onde entrou, com uma mosquinha a menos */
function botaNoSaco(){zeraPose();estado='saco';lenda.saco=0;lenda.caixa=0;p.vx=p.vy=0;p.atk=0;p.goleT=0;p.rest=false;som('lingua',.8,.6)}
function andaSaco(){
 const n=++lenda.saco,v=lenda.velho;p.t++;if(v)v.baixa=Math.min(1,v.baixa+.05);
 if(n===24){tremor=6;som('tapa')}if(n>24&&n<70)p.y-=2.2;if(n>52)escuro=Math.min(1,(n-52)/26);
 if(n<96)return;
 estado='jogo';lenda.velho=null;lenda.saco=0;lenda.espera=540;const q=lenda.porta;Object.assign(p,{x:q.x,y:q.y,vx:0,vy:0,onGround:true,inv:70,safe:{x:q.x,y:q.y}});p.px=p.x;p.py=p.y;escuro=1;quebraPote();falhaPromessa('pancada');fogeMosca();p.hp--;aguenta();segue(1);som('dano');
 if(p.hp<=0)return foge(p.x+(p.x<(cur.x+cur.w/2)*T?60:-60),false);
 msg(umaVezSo('saco')?'O Papa-Figo botou você no saco. Sorte que o saco tinha um furo. Na próxima, segure {baixo} e não se mexa.':'O velho pegou você de novo. Quando a luz chegar perto, segure {baixo}, parado.',420);
}
/* diz se é a primeira vez, e já marca que foi */
const umaVezSo=id=>!vistos.has(id)&&!!vistos.add(id);
/* ===== Num-se-pode: a moça do lampião, na Bagaceira ===== */
/* ela segura o poste com uma mão e pede fogo com a outra. x em blocos da sala */
const MOCA_X=15.4,POSTE_X=18.2;
GENTE.moca='Num-se-pode';
dela('moca','e2',MOCA_X);
Object.assign(FALA,{moca(){
 if(feitos.has('lampiao')){
  const sabe=k=>LENDAS.find(q=>q.id===k).sabe(),l=[['perna','Na Moenda anda uma perna sem dono. Ela só sabe pular. Quando subir, passe por baixo.'],['emparedada','No Sobrado tem outra moça. Eu peço fogo. Ela pede porta. Siga o gemido até onde ele for mais forte.'],['quibungo','Atrás da Capelinha mora o Quibungo. Pela frente ele morde. Pelas costas ele engole. Dê bombinha para ele engolir.'],['cor','Viu corrente de ouro no chão? Bata antes de pegar. Cobra também gosta de se enfeitar.'],['botija','Dona Garapa tem uma rede no Alambique. Quem dorme nela sonha com ouro. Só não pare para conversar no caminho. Nem comigo.'],['rasga','Se ouvir pano rasgando no sótão, não olhe para cima. Saia de baixo.']].filter(([k])=>!sabe(k)).map(q=>q[1]);
  return conversa('Num-se-pode',[l.length?roda('moca2',...l):'Agora eu tenho luz e você tem as histórias. Conte na Vila, de noite. Assombração contada dorme.'],'moca')}
 const negou=feitos.has('negou');
 pergunta(negou?'Num-se-pode':'Moça do lampião',negou?'“Tem… fogo?”':'Boa noite. Faz tempo que este lampião apagou. Tem fogo?',[
  {t:'Dar fogo',d:'Riscar o palito e acender o lampião para ela.',faz(){feitos.delete('negou');feitos.add('lampiao');som('acende');tremor=2;const y=(cur.y+19)*T-190,x=(cur.x+POSTE_X)*T;faisca(x,y,30,['#fff1c1','#ffb03a','#ff7a24'],2.6);
   conversa('Num-se-pode',negou?['Ah. Agora sim.','Não é por mal que eu cresço. É para ver se de longe alguém me enxerga.','O Sobrado fica ali para cima. Siga os vaga-lumes.']:['Obrigada. Você é o primeiro que não diz “num se pode”.','Todo mundo nega. E é por isso que eu cresço: para ver se de longe alguém me enxerga.','O Sobrado fica ali para cima. Siga os vaga-lumes.'],'moca',()=>msg('O lampião acendeu. Os vaga-lumes mostram por onde se sobe.',360))}},
  {t:negou?'Ainda não':'Negar',d:negou?null:'Num se pode. O palito é seu.',faz(){if(negou)return;feitos.add('negou');conversa('Moça do lampião',['Num se pode…','Num se pode… num se pode…'],'moca',()=>{som('gemido',.9,.62);tremor=6})}}
 ],'moca');
}});
const mocaAponta=()=>lenda.aponta;
function andaMoca(){
 const l=feitos.has('lampiao'),n=feitos.has('negou');lenda.aponta=mistura(lenda.aponta,l?1:0,.05);
 const c=lenda.cresce;lenda.cresce=trava(c+(n?1/130:-1/50),0,1);if(c<1&&lenda.cresce>=1)umaVez('gigante','Ela cresceu até tapar a lua. Volte ao lampião e dê o fogo que ela pediu.');
 if(n&&quadro%46===0)tremor=Math.max(tremor,1.6);
}
/* ===== Emparedada: geme atrás do reboco do Sobrado, onde ele é oco ===== */
{const q=premios.find(q=>q.id==='rot-fumaca');q.so=()=>feitos.has('emparedada')}
const REBOCO={...em('e6',6*T,10.5*T)},caixaReboco=()=>({x:REBOCO.x-38,y:REBOCO.y-46,w:76,h:100});
function andaEmparedada(){
 const px=p.x+5,py=p.y+10,d=Math.hypot(px-REBOCO.x,py-REBOCO.y);if(lenda.som>0)lenda.som--;
 if(feitos.has('emparedada')){
  if(lenda.livre<1){const a=lenda.livre;lenda.livre=Math.min(1,a+1/170);if(a<.42&&lenda.livre>=.42)conversa('A Emparedada',['Ar… Que ar bom.','Meu pai mandou levantar esta parede por vergonha de mim. Eu fiquei com a parede. Ele ficou com a vergonha.','Na Vila tinha uma avó que contava o meu caso. Quando ela foi embora, comecei a gemer, para eu mesma não esquecer.',peguei.has('rot-fumaca')?'Tome estes tostões. Eram para a feira, e a feira passou.':'Pegue o que ficou aqui comigo. Eu vou sentar numa calçada.'],'emparedada',peguei.has('rot-fumaca')?()=>dinheiro(30):null)}
  return}
 lenda.sai=mistura(lenda.sai,Math.abs(px-REBOCO.x)<86&&Math.abs(py-REBOCO.y)<74?1:lenda.som>0&&d<230?.4:0,.06);
 if(++lenda.geme>=(d<130?210:290)||lenda.geme===70&&!lenda.gemeu){lenda.gemeu=1;lenda.geme=71;lenda.som=100;som('gemido',trava(1.08-d/660,.2,1));umaVez('gemido','Tem alguém gemendo dentro da parede. Siga o som: onde ele é mais forte, a parede é oca.')}
}
/* ===== golpe em assombração ===== o palito não dói em bota de gente, mas quebra reboco oco */
function bateNaLenda(g){
 const v=lenda.velho;
 if(v&&v.modo!=='longe'&&!p.hit.has('bota'))for(const k of[0,.5]){const[a,h]=passoDele(v.f+k),b={x:v.x+(v.d>0?a-14:-a-46),y:v.y-h-38,w:60,h:40};if(pega(g,b)){p.hit.add('bota');som('tinido');faisca(b.x+30,b.y+16,7,['#efe6da','#b9aa98'],2);umaVez('bota','Palito de fósforo em bota de gente: ele nem sentiu.');break}}
 if(cur.id==='e6'&&!feitos.has('emparedada')&&!p.hit.has('reboco')&&pega(g,caixaReboco())){
  p.hit.add('reboco');lenda.fere++;congela=Math.max(congela,4);tremor=Math.max(tremor,5);som('racha');const x=trava(p.x+5+p.face*18,REBOCO.x-30,REBOCO.x+30),y=trava(p.y+6,REBOCO.y-40,REBOCO.y+40);cacos(x,y,9,2);poeira(x,y+8,4,0);
  if(lenda.fere===1)msg('Oco! Do outro lado, o gemido parou para escutar.',260);
  if(lenda.fere>=3){feitos.add('emparedada');lenda.livre=0;lenda.som=0;tremor=12;congela=8;som('cai');som('segredo');for(let i=0;i<5;i++){cacos(REBOCO.x+acaso(-34,34),REBOCO.y+acaso(-40,44),9,2.6);poeira(REBOCO.x+acaso(-36,36),REBOCO.y+52,5,0)}}}
}
/* ===== Cobra de ouro: corrente que ninguém perdeu ===== */
MOB.cor={w:26,h:9,hp:.1,n:13,chao:1,modo:'corrente',cores:['#fff2b0','#f0bc34','#a86a12'],peso:0,
 nasce(e){e.manso=1},
 anda(e,o){
  e.vx=0;
  if(e.modo==='corrente'){if(o.vivo&&bate(p,{x:e.x-2,y:e.y-5,w:e.w+4,h:e.h+7})){e.modo='ergue';e.mt=0;e.dir=o.dx<0?-1:1;som('chocalho');umaVez('corrente','Não era corrente. Era cobra!')}}
  else if(e.modo==='ergue'){e.arma=Math.min(1,e.mt/24);if(e.mt<16)e.dir=o.dx<0?-1:1;if(e.mt>=26){e.modo='bote';e.mt=0;som('arremesso')}}
  else if(e.modo==='bote'){e.arma=0;e.manso=e.mt<2||e.mt>11?1:0;if(!e.manso)e.ferrao={x:e.dir>0?e.x+e.w-8:e.x-24,y:e.y-20,w:32,h:28};if(e.mt>=18){e.modo='foge';e.mt=0;e.dir=-e.dir}}
  else{e.modo='foge';e.manso=1;e.arma=0;e.vx=e.dir*2.7;if(e.mt%5===0)poeira(o.cx,e.y+e.h,1,-e.dir);if(e.mt>42||e.wall&&e.mt>6)e.sumiu=1}
  mover(e,.42,7);
 },
 apanha(e){if(e.modo!=='corrente')e.n=2},
 // desmancha em tostão: não sobra corpo
 morre(e){caidos=caidos.filter(q=>q.ix!==e.ix);som('moeda');som('caco')}};
SEM_CORPO.add('cor');SOBRA_DE.cor=[6,8,6,0];
/* ===== a botija: sonho que não aguenta conversa ===== */
function andaSonho(){
 if(!p.rest||feitos.has('botija')){lenda.sonho=Math.max(0,lenda.sonho-8);return}
 lenda.sonho=Math.min(260,lenda.sonho+1);
 if(lenda.sonho===190&&!feitos.has('sonho')){feitos.add('sonho');som('segredo');msg('Sonhou com uma cruz no canavial e um pote de ouro enterrado no pé dela. Levante e vá direto: quem para e conversa perde o sonho.',560)}
}
function perdeSonho(){if(feitos.delete('sonho'))lenda.recado='Parou para conversar, e o sonho fugiu da cabeça. Durma na rede do Alambique para sonhar outra vez.'}
/* no pé da cruz do canavial */
const COVA_X=30.4;
coisas.push({k:'cova',...naFileira(SALA.e1,COVA_X),so:()=>feitos.has('sonho')&&!feitos.has('botija'),faz(t){
 feitos.delete('sonho');feitos.add('botija');som('cai');som('segredo');tremor=8;cacos(t.x,t.y-8,16,2.4);poeira(t.x,t.y,12,0);faisca(t.x,t.y-14,28,['#ffc93c','#fff2b0','#ff8a2a'],3);
 for(let i=0;i<50;i++)moedas.push({x:t.x,y:t.y-20,w:5,h:5,vx:acaso(-2.6,2.6),vy:-acaso(2,5.4),t:-(i>>1),onGround:false});msg('A botija! Quem enterrou este ouro não vem mais buscar.',400)}});
