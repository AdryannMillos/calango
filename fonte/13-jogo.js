/* ---------- regras do jogo: física, golpes, bichos e a cauda ---------- */
const TOQUE=globalThis.matchMedia?.('(pointer:coarse)').matches; // celular ou tablet: as dicas falam dos botões, não das teclas
const teclas={},toques={}; // o que está segurado e o que acabou de ser apertado
let p=null,bichos=[],caidos=[],moedas=[],ouro=[],cauda=null,cp=0,estado='titulo',quadro=0,tremor=0,escuro=0,congela=0,fugaT=0,fugaDir=1,pegaT=0,pegaO='garras',pegaDiz='',temMapa=false,npcI=0,pausado=false;
let traje='cangaceiro',arma='fosforo';
const vistos=new Set(),visitadas=new Set(),ouroPego=new Set();
const bate=(a,b)=>a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y;
const maxQ=()=>p.hasTail?9:6;
/* placas, pinturas, poços e o que está à venda */
const coisas=[
 {k:'npc',...em('s',458)},
 {k:'tampa',...em('s',136,256),t:'s'},{k:'tampa',...em('c',232,256),t:'c'},
 {k:'placa',...em('s',610),texto:'Feira de Barro, logo depois do portão. A olaria fica embaixo dela.'},
 {k:'placa',...em('f',52),texto:'Banca sem dono: escolha, pague na cumbuca e seja honesto.'},
 {k:'placa',...em('f',616),texto:'Olaria, para baixo. O boi de barro não gosta de visita.'},
 {k:'placa',...em('o',540),texto:'Silêncio na olaria. O boi está secando.'},
 {k:'placa',...em('o',66),texto:'Parede rachada. Quem tem chifre passa na carreira.'},
 {k:'placa',...em('l',600),texto:'Santuário, lá no alto. Siga as velas acesas.'},
 {k:'placa',...em('l',136),texto:'Boca da gruta, para a esquerda. A parede é lisa: só sobe quem tem garra.'},
 {k:'placa',...em('a',312),texto:'Santuário, para a esquerda e para cima. Cuidado com o espinheiro lá embaixo.'},
 {k:'placa',...em('a',456),texto:'Ninho do carcará, chaminé acima. Só sobe quem tem garra.'},
 {k:'placa',...em('n',166,192),texto:'Ninho do carcará. Ande olhando para cima.'},
 {k:'placa',...em('n',592,272),texto:'Terreiro, lá embaixo. Pode pular: calango cai de pé.'},
 {k:'placa',...em('g',432),texto:'Salão das pinturas, para a direita. Ande de mansinho: a onça da parede tem sono leve.'},
 {k:'placa',...em('g',252),texto:'Rio escondido, buraco abaixo.'},
 {k:'placa',...em('r',52),texto:'Toca da cascavel, rio abaixo. No limo, garra nenhuma segura.'},
 {k:'placa',...em('t',108,160),texto:'Olhe onde o guizo treme: é de lá que ela vem.'},
 {k:'placa',...em('p',70),texto:'Cacimba, para a direita, do outro lado da onça.'},
 {k:'placa',...em('c',384),texto:'Salão da onça, para a esquerda. Galeria das mãos, para a direita. Terreiro, lá em cima.'},
 {k:'placa',...em('q',84,256),texto:'Olaria, para a direita. Cuidado com o vão.'},
 {k:'pintura',...em('p',140),texto:'“No tempo em que o sol nasceu\ne o mundo era só lajedo,\ncalango corria solto,\nsem dono, sem rede e sem medo.”'},
 {k:'pintura',...em('p',284),texto:'“Desceu carcará do alto\ne agarrou pela traseira:\ncalango deu-lhe a cauda\ne sumiu na capoeira.”'},
 {k:'pintura',...em('p',546),texto:'“A cauda ficou no chão,\nguardando o que era seu.\nQuem tem coragem de voltar\nnão perde o que já perdeu.”'},
 {k:'pintura',...em('c',44,208),texto:'“Por isso diz a pintura:\ncalango não corre em vão.\nEle foge, cria cauda\ne volta pro seu sertão.”'},
 {k:'pintura',...em('q',40,256),texto:'“Mão aberta na parede\né de gente que passou:\ndeixou a marca da palma\ne o tempo não apagou.”'},
 {k:'pintura',...em('q',250),texto:'“Quem tem pressa passa reto,\nquem tem calma olha a parede:\npedra rachada tem porta,\npoço tampado tem sede.”'},
 {k:'pintura',...em('p',416),so:()=>emPaz('onca')&&!temPremio(),texto:'“Dormia a onça na pedra,\nde guarda no paredão.\nCalango bateu de frente\ne ganhou mais um tição.”'},
 {k:'venda',...em('f',142),o:'picole'},{k:'venda',...em('f',180),o:'espinho'},{k:'venda',...em('f',300),o:'vaqueiro'},{k:'venda',...em('f',340),o:'reisado'},{k:'venda',...em('f',400),o:'brasa'}
];
/* a feira: preço em tostões. Arma e roupa compradas podem ser trocadas na própria banca, de graça */
const VENDAS={
 picole:{nome:'Palito de picolé',preco:40,fala:'bate mais devagar, mas dói o dobro',arma:1},
 espinho:{nome:'Espinho de mandacaru',preco:40,fala:'bate bem ligeiro, com alcance curto',arma:1},
 vaqueiro:{nome:'Roupa de vaqueiro',preco:30,fala:'gibão de couro sobre a caixa de fósforo'},
 reisado:{nome:'Roupa de reisado',preco:30,fala:'chapéu de espelho e fita'},
 brasa:{nome:'Tição da feira',preco:80,fala:'mais um palito de vida, para sempre'}
},comprados=new Set();
/* tesouros: garras no santuário, um tição escondido, e o que cada chefe deixa */
const premios=[
 {id:'garras',...em('a',72,81)},{id:'escondido',...em('q',40,368)},
 {id:'chifre',...em('o',304,256),so:()=>emPaz('boi')},{id:'penas',...em('n',416,262),so:()=>emPaz('rei')},
 {id:'guizo',...em('t',384,240),so:()=>emPaz('cobra')},{id:'ticao',...em('p',416,SALA.p.chao[416]-15),so:()=>emPaz('onca')}
],peguei=new Set();
const maisUm=()=>{p.max++;p.hp=p.max;return` Agora são ${p.max} palitos de vida.`};
const PREMIO={
 garras:()=>{p.garras=true;return'Garras de lagartixa! Encoste numa parede, segure na direção dela e vá pulando: ele escala a mesma parede.'},
 chifre:()=>{p.chifre=true;return'Chifre de barro! Agora a carreira é chifrada: quebra parede rachada e derruba bicho pequeno.'},
 penas:()=>{p.penas=true;return'Penas de carcará! No meio do pulo, '+(TOQUE?'toque em Pular':'aperte o pulo')+' outra vez: ele bate as penas e sobe mais.'},
 guizo:()=>{p.guizo=true;return'Guizo da cascavel! O palito agora acende num instante: a cura leva metade do tempo.'},
 ticao:()=>'A onça deixou um tição aceso pra você.'+maisUm(),
 escondido:()=>'Um tição escondido atrás da parede!'+maisUm()
};
const temPremio=(id='ticao')=>{const q=premios.find(q=>q.id===id);return!peguei.has(id)&&cur.id===q.sala&&(!q.so||q.so())};
/* onde ficam as moedas: sala, x, y; as do espinheiro vêm abertas em arco, mostrando o caminho do pulo */
const ouroOnde=[['s',496,103],['s',632,183],['l',583,135],['a',509,167],['a',481,87],['g',60,183],['g',440,279],['g',54,375],['p',44,103],['c',56,103],['l',216,243,17,9],
 ['f',240,135],['f',304,87],['f',472,87],['o',568,167],['o',664,119],['n',120,135],['n',312,199],['n',520,199],['r',136,71],['r',392,167],['t',624,103],['q',72,103],['q',360,87],['q',136,327]];
/* água rasa: de onde até onde, em que altura, e para onde a correnteza empurra */
const AGUAS={c:{x0:4*T+2,x1:10*T+10,y:252},r:{x0:262,x1:36*T,y:262,flui:.45}};
const BICHO={esc:{w:26,h:12,hp:3,n:4},car:{w:20,h:13,hp:3,n:6},mor:{w:13,h:11,hp:2,n:2},gal:{w:15,h:18,hp:2,n:3},tra:{w:17,h:9,hp:2,n:3}};
const noTeto=(id,x,y)=>em(id,x,teto(id,x,y));
const ondeBichos=[
 {t:'gal',...em('f',236),a:206,b:276},{t:'gal',...em('f',470),a:432,b:508},{t:'gal',...em('o',628),a:576,b:672},
 {t:'esc',...em('l',544),a:510,b:578},{t:'car',...em('l',190,104)},{t:'car',...em('a',150,176)},
 {t:'esc',...em('g',336),a:276,b:404},{t:'mor',...noTeto('g',152,240)},{t:'mor',...noTeto('g',352,336)},{t:'mor',...noTeto('g',156,432)},
 {t:'mor',...noTeto('r',300,120)},{t:'mor',...noTeto('r',540,120)},{t:'tra',...em('r',356,262)},{t:'tra',...em('r',462,262)},
 {t:'mor',...noTeto('q',64,200)},{t:'mor',...noTeto('q',216,60)},{t:'esc',...em('q',290),a:170,b:372}
]; // no Salão não mora bicho nenhum: a onça não deixa. Na cacimba também não: ali se descansa
/* o sapo sempre diz primeiro para onde ir agora; depois, um conselho */
const rumo=()=>!vencidas.has('boi')?'A Feira de Barro abriu! Fica ali pra direita, passando o portão. Embaixo dela é a olaria, e o boi de barro anda estranhando visita.'
 :!p.garras?'Sente o vento? Lá no alto do Lajedo, no santuário, guardaram umas garras de lagartixa. Quem usa sobe até em parede lisa.'
 :!vencidas.has('rei')?'Com garra dá pra subir a chaminé do Lajedo alto. Lá em cima fica o ninho do Carcará-Rei. Olho no céu, viu?'
 :!vencidas.has('cobra')?'Debaixo da Boca da gruta corre um rio escondido, e no fim dele mora Dona Cascavel. O barranco de limo só se passa com pulo no ar.'
 :!vencidas.has('onca')?'Falta a onça do Salão das pinturas, a mais braba de todas. Durma antes na rede da cacimba, que é pertinho.'
 :'Boi, carcará, cascavel e onça: os quatro tiraram o chapéu pra tu. Escuta só o que eu escrevi:';
const conselhos=['A cacimba ali do lado tá tampada, e a tampa só abre por baixo. Quem chegar lá por dentro da terra ganha um atalho.',
 'Boi de barro é forte, mas é teimoso: quando risca o chão, vem marrada. Pule por cima, que o chifre dele prende na parede.',
 'Carcará avisa antes de descer: abre as asas e grita. Viu, saiu da frente.',
 'Perdeu a cauda? Volta e pega. Mas se correr de novo antes de pegar, a antiga some pra sempre.',
 'Se a onça se agacha, vem bote: corre por baixo. Se risca o chão, vem carreira: pula, que ela bate a cara na parede.',
 'Tostão só serve pra gastar. Na feira tem arma, roupa e até tição.'];
const VITORIA='“Calango de caixa e fogo\nvenceu quatro num só chão:\nperdeu cauda, criou outra,\nvirou rei deste sertão.”';

/* anda um corpo pelo mundo: blocos dos lados, chão ondulado embaixo */
function mover(e,grav,max){
 if(grav)e.vy=Math.min(e.vy+grav,max);
 const antes=e.onGround;e.x+=e.vx;e.wall=0;
 const t0=Math.floor(e.y/T),t1=Math.floor((e.y+e.h-.01)/T);
 if(e.vx>0){const tx=Math.floor((e.x+e.w-.01)/T);for(let ty=t0;ty<=t1;ty++)if(firme(tx,ty)){e.x=tx*T-e.w;e.vx=0;e.wall=1;break}}
 else if(e.vx<0){const tx=Math.floor(e.x/T);for(let ty=t0;ty<=t1;ty++)if(firme(tx,ty)){e.x=(tx+1)*T;e.vx=0;e.wall=-1;break}}
 const pb=e.y+e.h;e.y+=e.vy;e.onGround=false;e.plat=false;
 const l=Math.floor(e.x/T),r=Math.floor((e.x+e.w-.01)/T);
 if(e.vy>=0){
  for(let ty=Math.floor((pb-.01)/T);ty<=Math.floor((e.y+e.h-.01)/T)&&!e.onGround;ty++){
   let duro=false,leve=false;
   for(let tx=l;tx<=r;tx++){const c=bloco(tx,ty),cima=pb<=ty*T+.5;if(c==='#'||c==='~'||(c==='T'&&cima))duro=true;else if(c==='='&&cima&&!(e.desce>0))leve=true}
   if(duro||leve){e.y=ty*T-e.h;e.vy=0;e.onGround=true;e.plat=!duro}
  }
 }else{
  const ty=Math.floor(e.y/T);let a=false,b=false,m=false;
  for(let tx=l;tx<=r;tx++)if(firme(tx,ty)){if(tx===l&&l<r)a=true;else if(tx===r&&l<r)b=true;else m=true}
  // quina: um raspão no teto desvia em vez de travar o pulo
  const sa=(l+1)*T-e.x,sb=e.x+e.w-r*T;
  if(a&&!b&&!m&&sa<=4&&e===p)e.x+=sa;else if(b&&!a&&!m&&sb<=4&&e===p)e.x-=sb;
  else if(a||b||m){e.y=(ty+1)*T;e.vy=0}
 }
 const yg=chaoEm(e.x+e.w/2,e.y+e.h/2),pe=e.y+e.h;
 if(pe>yg-.01){if(e.vy>=0){e.vy=0;e.onGround=true;e.plat=false}e.y=yg-e.h}
 else if(antes&&!e.onGround&&e.vy>=0&&yg-pe<=6){e.y=yg-e.h;e.vy=0;e.onGround=true}
}
function naParede(e,dir){
 const tx=Math.floor(dir>0?(e.x+e.w+1)/T:(e.x-1)/T);
 for(let ty=Math.floor((e.y+2)/T);ty<=Math.floor((e.y+e.h-3)/T);ty++)if(bloco(tx,ty)==='#')return temLimo(tx,ty)?'limo':'pedra';return'';
}
/* a chifrada: parede de barro rachada logo à frente vira caco */
function rompe(){
 const tx=Math.floor((p.face>0?p.x+p.w+7:p.x-7)/T);
 for(let ty=Math.floor((p.y+3)/T);ty<=Math.floor((p.y+p.h-4)/T);ty++){
  const r=salaEm(tx,ty),q=r&&RACHA[r.g[ty-r.y][tx-r.x]];if(!q||quebradas.has(q))continue;
  if(!p.chifre){umaVez('rachada','Parede de barro rachada. Falta alguma coisa dura pra quebrar isso na carreira.');return}
  quebradas.add(q);tremor=12;congela=5;for(let i=0;i<4;i++){poeira(tx*T+8,(ty-1+i)*T,5,p.face);cacos(tx*T+8,(ty-2+i)*T+8,9,3)}
 }
}
function espinheiro(b){
 for(let ty=Math.floor(b.y/T);ty<=Math.floor((b.y+b.h)/T);ty++)for(let tx=Math.floor(b.x/T);tx<=Math.floor((b.x+b.w)/T);tx++)
  if(bloco(tx,ty)==='^'){const l=bloco(tx-1,ty)==='.'?8:0,r=bloco(tx+1,ty)==='.'?8:0; /* as pontas da moita perdoam */if(bate(b,{x:tx*T+l,y:ty*T+7,w:T-l-r,h:9}))return true}
 return false;
}

function novoCalango(){const r=redes[cp];return{x:r.x+18,y:r.y-20,w:10,h:20,vx:0,vy:0,face:1,onGround:true,hp:5,max:5,q:0,inv:0,knock:0,atk:0,golpeDir:'s',golpeB:false,cd:0,coyote:0,buf:0,dashT:0,dashOk:true,wallDir:0,wallT:0,wallLock:0,impT:0,healT:0,noCut:false,hasTail:true,garras:false,money:0,t:0,safe:{x:r.x+18,y:r.y-20},rest:false,hit:new Set(),queimado:0,desce:0,fase:0,pouso:0,olha:0,liso:false,chifre:false,penas:false,guizo:false,puloAr:false,bateu:0}}
function poeBichos(){
 caidos=[];
 bichos=ondeBichos.filter(d=>d.sala===cur.id).map((d,i)=>{const b=BICHO[d.t];return{...d,...b,x:d.x-b.w/2,y:d.t==='esc'||d.t==='gal'?d.y-b.h:d.y,ox:d.x-b.w/2,oy:d.y,a:d.a+cur.x*T,b:d.b+cur.x*T,vx:0,vy:0,vivo:true,brilho:0,dir:-1,kx:0,modo:{mor:'dorme',car:'paira',tra:'fundo'}[d.t]||'anda',mt:0,arma:0,bote:0,merg:0,ft:i*37+(Math.random()*60|0),onGround:d.t==='esc'||d.t==='gal'}});
}
function listaOuro(){const o=[];ouroOnde.forEach(([id,x,y,abre=9,arco=2],i)=>{for(let k=0;k<3;k++){const n=i+'-'+k;if(!ouroPego.has(n))o.push({id:n,...em(id,x+(k-1)*abre-3,y-3-(k===1?arco:0)),w:6,h:6})}});return o}

function machuca(sx){
 p.hp--;p.inv=70;p.knock=14;p.rest=false;p.healT=0;p.dashT=0;p.atk=0;congela=5;
 p.vx=(p.x+p.w/2<sx?-1:1)*3.2;p.vy=-3.8;tremor=8;faisca(p.x+p.w/2,p.y+8,10,['#ff5a4a','#ffd2a0','#fff1d8'],2.6);
 if(p.hp<=0)foge(sx,false);
}
function espetou(){
 if(p.inv<=0){p.hp--;tremor=8;faisca(p.x+p.w/2,p.y+8,10,['#ff5a4a','#ffd2a0'],2.4)}
 if(p.hp<=0)return foge(p.x,true);
 p.x=p.safe.x;p.y=p.safe.y;p.vx=p.vy=0;p.dashT=0;p.atk=0;p.inv=Math.max(p.inv,50);escuro=.8;
}
/* se largar a cauda daqui, ela cai no espinheiro? */
function caiNoEspinho(x,y){for(let j=Math.floor(y/T);j<Math.floor(y/T)+14;j++){const c=bloco(Math.floor(x/T),j);if(c==='^')return true;if(c==='#'||c==='='||c==='T'||chaoEm(x,j*T+8)<(j+1)*T)return false}return false}
/* o calango está em cima ou na beira do espinheiro, sem nada no meio? O carcará espera ele passar */
function noEspinheiro(){
 if(p.onGround&&p.plat)return false;const x=p.x+p.w/2,j=Math.floor((p.y+p.h-2)/T);
 for(const d of[-24,0,24])for(let n=0;n<5;n++){const c=bloco(Math.floor((x+d)/T),j+n);if(c==='^')return true;if(c!=='.')break}return false;
}
/* perdeu: ele não morre. Larga a cauda com os tostões e corre */
function foge(sx,noEspinho){
 let m='';const daFera=fogeDaFera();
 if(cauda)m=cauda.money>0?`A cauda antiga sumiu com ${cauda.money} tostões, perdidos pra sempre. `:'A cauda antiga sumiu. ';
 if(noEspinho){p.x=p.safe.x;p.y=p.safe.y;p.vx=p.vy=0}
 const longe=!noEspinho&&[-4,5,14].some(d=>caiNoEspinho(p.x+d,p.y+10)),c0=longe?p.safe:p;
 // encostado na parede, a cauda cai do lado de fora da pedra
 const ty=Math.floor((c0.y+15)/T);let tx=c0.x-2;if(firme(Math.floor(tx/T),ty))tx=(Math.floor(tx/T)+1)*T;else if(firme(Math.floor((tx+14)/T),ty))tx=Math.floor((tx+14)/T)*T-14.1;
 cauda={x:tx,y:c0.y+14,w:14,h:4,vx:0,vy:-2.5,money:p.money,t:0,onGround:false};
 msg(m+(p.money?`O calango fugiu e largou a cauda com ${p.money} tostões.`:'O calango fugiu e largou a cauda.'),300);
 faisca(p.x+p.w/2,p.y+14,18,['#28b4c8','#ffd2a0','#ff7b5a'],2.6);
 p.money=0;p.hasTail=false;p.hp=0;p.atk=0;p.healT=0;p.dashT=0;p.q=Math.min(p.q,6);p.knock=0;p.inv=0;
 estado='foge';fugaT=0;fugaDir=daFera?daFera:noEspinho?-p.face:(p.x+p.w/2<sx?-1:1);
}
function volta(){
 const r=redes[cp];
 Object.assign(p,{x:r.x+18,y:r.y-20,vx:0,vy:0,hp:p.max,inv:60,knock:0,atk:0,rest:false,face:1,dashT:0,healT:0,onGround:true,safe:{x:r.x+18,y:r.y-20}});
 estado='jogo';entraSala(SALA[r.sala],true);escuro=1;devolveCauda();
}
function entraSala(r,quieto){
 const mapaNovo=!salas.some(o=>o.regiao===r.regiao&&visitadas.has(o.id));
 cur=r;poeBichos();moedas=[];tralhas=[];portaFechada=false;portaT=0;fera=null;if(CHEFE_DA[r.id])novaFera();visitadas.has(r.id)||(quieto?0:letreiro(r.nome,mapaNovo?REGIOES[r.regiao].nome:''));visitadas.add(r.id);
 if(!quieto)escuro=Math.max(escuro,.7);
 precisa(r.id);segue(1);trocaClima(r.clima);
}

function perto(){
 if(lutando())return null;
 const c=p.x+p.w/2,f=p.y+p.h,i=redes.findIndex(r=>Math.abs(r.x-c)<26&&Math.abs(r.y-f)<8);
 if(i>=0)return{k:'rede',i};
 return coisas.find(t=>Math.abs(t.x-c)<(t.k==='venda'?17:22)&&Math.abs(t.y-f)<8&&!(t.k==='tampa'&&tampas[t.t].aberta)&&!(t.o==='brasa'&&comprados.has('brasa'))&&!(t.so&&!t.so()))||null;
}
function interage(){
 const t=perto();if(!t)return;
 if(t.k==='rede'){const r=redes[t.i];p.rest=true;p.hp=p.max;p.vx=0;p.x=r.x-p.w/2;p.face=1;cp=t.i;poeBichos();msg('Deitou na rede. Vida cheia, e os bichos voltaram.')}
 else if(t.k==='npc'){
  p.face=t.x>p.x?1:-1;
  if(!temMapa){temMapa=true;conversa('Sapo cordelista',['Ô, calango! Armadura de caixa de fósforo? Tá nos trinques.','Toma esse folheto: é o mapa do sertão, riscado na madeira. Cada lugar novo que tu passa, eu risco nele.',rumo()],'sapo',()=>msg(TOQUE?'Folheto na mão. Toque em Mapa para abrir.':'Folheto na mão. Aperte M para abrir o mapa.',300))}
  else conversa('Sapo cordelista',[rumo(),vencidas.size===4?VITORIA:conselhos[npcI++%conselhos.length]],'sapo');
 }
 else if(t.k==='pintura')conversa('Pintura na pedra',[t.texto],'pintura');
 else if(t.k==='venda')compra(t.o);
 else if(t.k==='tampa')msg('Não abre deste lado. A tampa só levanta por baixo.');
 else msg(t.texto,300);
}

function compra(o){
 const v=VENDAS[o];let m='';
 if(!comprados.has(o)){
  if(p.money<v.preco){msg(`${v.nome}: ${v.fala}. Custa ${v.preco} tostões, faltam ${v.preco-p.money}.`,340);return}
  p.money-=v.preco;comprados.add(o);faisca(p.x+p.w/2,p.y+4,14,['#ffc93c','#fff2b0'],2);
  if(o==='brasa'){msg('Pago na cumbuca.'+maisUm(),340);return}m='Pago na cumbuca. ';
 }
 if(v.arma){arma=arma===o?'fosforo':o;msg(m+(arma===o?`${v.nome} na mão: ${v.fala}.`:'Palito de fósforo de volta na mão.'),320)}
 else{traje=traje===o?'cangaceiro':o;msg(m+(traje===o?`${v.nome} no corpo: ${v.fala}.`:'Roupa de cangaceiro de volta.'),320)}
}
const forca=()=>ARMAS[arma];
const durGolpe=()=>({fosforo:14,picole:20,espinho:11})[arma];
function caixaGolpe(){
 const a=forca(),cx=p.x+p.w/2;
 if(p.golpeDir==='u')return{x:cx-13,y:p.y-a.alcance,w:26,h:a.alcance+2};
 if(p.golpeDir==='d')return{x:cx-11,y:p.y+p.h-4,w:22,h:a.alcance};
 return{x:p.face>0?p.x+p.w-2:p.x+2-a.alcance,y:p.y+9-a.altura/2,w:a.alcance,h:a.altura};
}
function quica(){p.vy=-6.8;p.noCut=true;p.dashOk=true;p.puloAr=true;p.atk=Math.min(p.atk,durGolpe()/2-1|0);tremor=Math.max(tremor,2)}
function esquenta(){p.q=Math.min(maxQ(),p.q+forca().q);if(p.q>=3&&p.hp<p.max)umaVez('cura','Quentura suficiente. Fique parado e segure '+(TOQUE?'Curar':'V')+' para riscar o palito e se curar.')}

function andaCalango(){
 p.t++;if(p.inv>0)p.inv--;if(p.queimado>0)p.queimado--;if(p.desce>0)p.desce--;if(p.pouso>0)p.pouso--;
 if(p.rest){if(teclas.l||teclas.r||toques.j||toques.a||toques.dash)p.rest=false;else return}
 const dir=(teclas.r?1:0)-(teclas.l?1:0),caindo=p.vy;
 if(teclas.h&&p.onGround&&p.q>=3&&p.hp<p.max&&p.knock<=0&&p.dashT<=0&&p.atk<=0){
  const h0=p.healT;p.healT+=p.guizo?2:1;p.vx*=.6;const fx=p.x+p.w/2+p.face*11,fy=p.y-6;
  if(h0<18&&p.healT>=18)faisca(p.x+p.w/2+p.face*6,p.y+9,12,['#ffd23a','#ff8a2a','#fff1c1'],2.2);
  if(p.healT>18&&p.healT%4===0)brasa(fx+(Math.random()-.5)*4,fy,(Math.random()-.5)*.4,-.9);
  if(p.healT>=55){p.hp++;p.q-=3;p.healT=0;p.queimado=90;faisca(p.x+p.w/2,p.y+6,18,['#ffd23a','#ff8a2a','#fff1c1'],2)}
 }else p.healT=0;
 const curando=p.healT>0;
 if(toques.dash&&p.dashOk&&p.dashT<=0&&!curando){p.dashT=12;p.dashOk=false;p.atk=0;p.hit.clear();if(p.liso)p.face=-p.wallDir;else if(dir)p.face=dir;p.liso=false;poeira(p.x+p.w/2,p.y+p.h,6,-p.face)}
 if(p.dashT>0){
  p.dashT--;p.vx=p.face*6.2;p.vy=0;rompe();mover(p,0,0);if(p.dashT===0)p.vx=p.face*2.4;
 }else{
  if(p.knock>0){p.knock--;p.vx*=.9}
  else if(p.wallLock>0)p.wallLock--;
  else if(!curando){p.vx+=(dir*2.4-p.vx)*.4;if(dir)p.face=dir}
  if(toques.j&&teclas.dn&&p.onGround&&p.plat){p.desce=8;p.y+=1;p.onGround=false;p.coyote=0;toques.j=0}
  if(toques.j)p.buf=8;else if(p.buf>0)p.buf--;
  p.coyote=p.onGround?6:p.coyote-1;
  if(p.onGround)p.puloAr=true;
  const pega=!p.onGround&&dir!==0?naParede(p,dir):'',toca=pega==='pedra';p.liso=toca&&p.garras&&p.vy>-2;
  if(pega==='limo'&&p.garras)umaVez('limo',p.penas?'Limo molhado: a garra escorrega. Pule e, no ar, pule de novo.':'Limo molhado: a garra escorrega. Só passa quem pula mais alto.');
  if(toca&&!p.garras&&cur.id==='l'&&p.x<SALA.l.x*T+64)umaVez('lisa','Parede lisa demais pra subir. Dizem que no alto do Lajedo tem umas garras de lagartixa.');
  if(toca&&p.garras){p.wallDir=dir;p.wallT=8;p.dashOk=true;p.puloAr=true;if(p.vy>0&&p.t%5===0)poeira(dir>0?p.x+p.w:p.x,p.y+6,1,0)}
  else if(p.wallT>0)p.wallT--;
  if(p.buf>0&&p.coyote>0&&!curando){p.vy=-7.6;p.buf=0;p.coyote=0;p.noCut=false;poeira(p.x+p.w/2,p.y+p.h,5,0)}
  // pulo na parede: um empurrãozinho para fora e um impulso que não se corta no começo.
  // Quem continua segurando para o lado da parede volta a grudar mais alto, e sobe pulando na mesma parede
  else if(p.buf>0&&p.wallT>0&&!p.onGround){p.vy=-7.2;p.vx=-p.wallDir*2.6;p.wallLock=6;p.impT=8;p.face=dir===p.wallDir?dir:-p.wallDir;p.buf=0;p.wallT=0;p.noCut=false;p.liso=false;poeira(p.wallDir>0?p.x+p.w:p.x,p.y+12,4,-p.wallDir)}
  // penas de carcará: um segundo pulo, já no ar
  else if(toques.j&&p.penas&&p.puloAr&&!p.onGround&&p.coyote<=0&&p.knock<=0){p.vy=-6.9;p.puloAr=false;p.buf=0;p.noCut=false;p.bateu=14;plumas(p.x+p.w/2,p.y+p.h-4,7,1.3)}
  if(p.bateu>0)p.bateu--;
  if(p.impT>0)p.impT--;
  else if(!teclas.j&&p.vy<-3&&!p.noCut&&p.knock<=0)p.vy=-3;
  if(p.vy>=0)p.noCut=false;
  const noAr=!p.onGround;mover(p,.45,7.5);
  if(toca&&p.garras&&p.vy>1)p.vy=1;
  // a correnteza leva devagar quem está com o pé na água
  const ag=AGUAS[cur.id];p.molhado=!!ag&&p.y+p.h>cur.y*T+ag.y+3&&p.x+5>cur.x*T+ag.x0&&p.x+5<cur.x*T+ag.x1;
  if(p.molhado){if(ag.flui&&!firme(Math.floor((p.x+p.w+ag.flui)/T),Math.floor((p.y+p.h-3)/T)))p.x+=ag.flui;if(Math.abs(p.vx)>.8&&p.t%7===0||noAr&&p.onGround)respinga(p.x+5,cur.y*T+ag.y,noAr?7:2)}
  if(noAr&&p.onGround&&caindo>2){p.pouso=7;poeira(p.x+p.w/2,p.y+p.h,Math.min(9,2+caindo|0),0)}
 }
 if(p.onGround){p.dashOk=true;p.liso=false;const f=p.fase;p.fase+=Math.abs(p.vx)*.21;if(Math.abs(p.vx)>1.6&&Math.floor(f/Math.PI)!==Math.floor(p.fase/Math.PI))poeira(p.x+p.w/2-p.face*3,p.y+p.h,1,-p.face*.5)}
 p.olha=teclas.dn&&p.onGround&&Math.abs(p.vx)<.2?Math.min(50,p.olha+1):Math.max(0,p.olha-4);
 if(toques.a&&p.cd<=0&&!curando&&p.dashT<=0){p.golpeDir=teclas.u?'u':(teclas.dn&&!p.onGround?'d':'s');p.atk=durGolpe();p.cd=forca().ritmo;p.golpeB=!p.golpeB;p.hit.clear()}
 if(p.cd>0)p.cd--;
 if(p.dashT>0&&p.chifre)for(const e of bichos)if(e.vivo&&e.modo!=='fundo'&&!p.hit.has(e)&&bate({x:p.x-4,y:p.y,w:18,h:20},e)){p.hit.add(e);p.golpeDir='s';acerta(e,1)}
 if(p.atk>0){
  p.atk--;
  if(p.atk>=durGolpe()/2){
   const g=caixaGolpe();
   for(const e of bichos)if(e.vivo&&e.modo!=='fundo'&&!p.hit.has(e)&&bate(g,e)){p.hit.add(e);acerta(e);esquenta();if(p.golpeDir==='d')quica();else if(p.golpeDir==='s'){p.vx=-p.face*2.2;p.knock=5}}
   if(podeBater()&&!p.hit.has(fera)&&bate(g,caixaFera())){p.hit.add(fera);const duro=acertaFera();if(!duro)esquenta();if(p.golpeDir==='d')quica();else if(p.golpeDir==='s'){p.vx=-p.face*(duro?3.4:2.2);p.knock=duro?8:5}}
   if(p.golpeDir==='d'&&p.atk>=durGolpe()/2&&espinheiro(g)){faisca(p.x+p.w/2,p.y+p.h+12,6,['#f6e3bd','#e2402c'],1.4);quica()}
  }
 }
 if(toques.u&&!toques.a&&p.onGround&&p.atk<=0)interage();
 for(const q of premios)if(q.sala===cur.id&&temPremio(q.id)&&bate(p,{x:q.x-9,y:q.y-14,w:18,h:32})){peguei.add(q.id);p.vx=0;p.dashT=0;estado='pega';pegaT=0;pegaO=q.id;pegaDiz=PREMIO[q.id]();tremor=5;faisca(q.x,q.y,30,['#bfe0a0','#ffc93c','#fff1c1'],3);break}
 // a tampa de um poço levanta quando ele empurra por baixo
 for(const q of[tampas.s,tampas.c])if(!q.aberta&&p.vy<0&&p.y<q.y+6&&p.y+p.h>q.y&&Math.abs(p.x+p.w/2-q.x)<24){q.aberta=true;q.t=1;tremor=7;poeira(p.x+p.w/2,q.y,12,0);msg(q.sala==='s'?'A tampa levantou! Agora a cacimba é um atalho para o Terreiro.':'A tampa levantou! A toca da cascavel agora dá direto na cacimba.',320)}
 if(p.onGround&&!p.plat){
  const r=Math.floor((p.y+p.h+1)/T);let ok=true;for(let tx=Math.floor((p.x-12)/T);tx<=Math.floor((p.x+p.w+12)/T);tx++)if(bloco(tx,r-1)==='^'||bloco(tx,r)==='^'||bloco(tx,r)==='T')ok=false;
  if(ok)p.safe={x:p.x,y:p.y};
 }
 if(espinheiro(p))return espetou();
 if(p.inv<=0){
  if(!(p.dashT>0&&p.chifre))for(const e of bichos)if(e.vivo&&e.modo!=='dorme'&&e.modo!=='fundo'&&(bate(p,e)||(e.ferrao&&bate(p,e.ferrao)))){if(e.t==='car'){e.modo='sobe';e.mt=0}machuca(e.x+e.w/2);return}
  if(perigoFera().some(b=>bate(p,b))){machuca(fera.x+fera.w/2);return}
  for(const q of tralhas)if(q.fere&&bate(p,q)){q.pegou=1;machuca(q.x+q.w/2-(q.vx||0)*4);return}
 }
 const lx=p.x-cur.x*T;
 if(cur.id==='l'&&!p.garras&&lx<560&&lx>430)umaVez('velas','Velas acesas e fitas penduradas: tem caminho lá pra cima.');
 if(cur.id==='l'&&lx<306&&lx>126&&p.onGround)umaVez('pula','Espinho de ponta vermelha machuca. Segure o pulo para passar.');
 if(cur.id==='f'&&lx>560&&p.onGround)umaVez('buraco','Tem um buraco no chão: é por ele que se desce para a olaria.');
 if(cur.id==='r'&&p.molhado)umaVez('rio','A água é rasa e só empurra. Onde ela borbulha, vem peixe pulando.');
 if(cur.id==='a'&&p.garras&&p.plat&&lx>352&&lx<400)umaVez('desce','Para descer, ande até o buraco. Em qualquer prateleira, ↓ e pulo também desce.');
}

function acerta(e,dano){
 const a=dano?{dano}:forca(),kd=p.golpeDir==='u'?0:p.face;e.hp-=a.dano;e.brilho=9;congela=a.dano>1?6:4;tremor=Math.max(tremor,a.dano>1?5:3);
 if(e.t==='esc')e.kx=kd*3.5;else if(e.t==='gal'){e.vx=kd*2.6;e.vy=-2.6;e.onGround=false;e.modo='cansa';e.mt=8}else if(e.t==='tra'){e.vx=kd*1.6;e.vy=-2.4}else{e.vx=kd*3.2;e.vy=p.golpeDir==='u'?-3:p.golpeDir==='d'?3:-1.5;e.modo=e.t==='mor'?'voa':'sobe';e.mt=0;e.tonto=22}
 faisca(e.x+e.w/2,e.y+e.h/2,9,['#fff3c4','#ffc93c','#ff8a2a'],3);
 if(e.hp<=0){
  e.vivo=false;caidos.push({...e,vx:(kd||p.face)*2.6,vy:-4.2,gira:0,vida:46});
  for(let i=0;i<e.n;i++)moedas.push({x:e.x+e.w/2,y:e.y,w:5,h:5,vx:(Math.random()-.5)*3,vy:-2-Math.random()*2.4,t:i*3,onGround:false});
  faisca(e.x+e.w/2,e.y+e.h/2,16,{esc:['#e9c35a','#5a3a1c'],tra:['#8fb0a8','#dff0ea']}[e.t]||['#3a2418','#efe6d2'],2.8);if(e.t==='gal')cacos(e.x+e.w/2,e.y+e.h/2,16,2.6);
 }
}
function andaBichos(){
 const px=p.x+p.w/2,py=p.y+p.h/2,vale=estado==='jogo'&&!p.rest,x0=cur.x*T+4,x1=(cur.x+cur.w)*T-4;
 for(const e of bichos){
  if(!e.vivo)continue;if(e.brilho>0)e.brilho--;e.ft++;e.mt++;e.ferrao=null;
  const cx=e.x+e.w/2,cy=e.y+e.h/2,dx=px-cx,dy=py-cy;
  if(e.t==='esc'){
   e.arma=mistura(e.arma,e.modo==='arma'?1:0,.16);e.bote=mistura(e.bote,e.modo==='bote'?1:0,e.modo==='bote'?.45:.14);
   if(e.kx){e.vx=e.kx;e.kx*=.8;if(Math.abs(e.kx)<.2)e.kx=0;e.modo='anda'}
   else if(e.modo==='arma'){e.vx=0;if(e.mt>=28){e.modo='bote';e.mt=0;poeira(cx,e.y+e.h,3,-e.dir)}}
   else if(e.modo==='bote'){e.vx=e.mt<8?e.dir*2.7:0;if(e.mt>=2&&e.mt<=12)e.ferrao={x:e.dir>0?e.x+e.w-4:e.x-12,y:e.y-8,w:16,h:18};if(e.mt>=18){e.modo='cansa';e.mt=0}}
   else if(e.modo==='cansa'){e.vx=0;if(e.mt>=36)e.modo='anda'}
   else if(vale&&e.onGround&&Math.abs(dx)<58&&Math.abs(dy)<24&&p.inv<=0){e.dir=dx<0?-1:1;e.modo='arma';e.mt=0;e.vx=0}
   else{if(cx<e.a)e.dir=1;if(cx>e.b)e.dir=-1;e.vx=e.dir*.6}
   if((cx<e.a-6&&e.vx<0)||(cx>e.b+6&&e.vx>0))e.vx=0;
   mover(e,.42,7);if(e.wall&&e.modo==='anda')e.dir=-e.wall;
  }else if(e.t==='car'){
   e.arma=mistura(e.arma,e.modo==='arma'?1:0,.14);e.merg=mistura(e.merg,e.modo==='mergulha'?1:0,.2);if(e.tonto>0)e.tonto--;
   if(e.modo==='arma'){e.dir=dx<0?-1:1;e.vx*=.86;e.vy=mistura(e.vy,-.7,.12);if(e.mt>=32){const d=Math.hypot(dx,dy)||1;e.mx=dx/d*4.7;e.my=dy/d*4.7;e.vai=trava(d/4.7-4,14,38);e.modo='mergulha';e.mt=0}}
   else if(e.modo==='mergulha'){e.vx=mistura(e.vx,e.mx,.3);e.vy=mistura(e.vy,e.my,.3);if(e.mt>e.vai)e.my-=.34;if(e.mt>e.vai+24||e.wall||e.onGround){e.modo='sobe';e.mt=0}}
   else{
    const sobe=e.modo==='sobe',ax=sobe?e.ox:e.ox+Math.sin(e.ft*.017)*46,ay=e.oy+Math.sin(e.ft*.05)*7,d=Math.hypot(ax-e.x,ay-e.y)||1,v=Math.min(sobe?2.1:1.1,d*.06);
    if(!(e.tonto>0)){e.vx+=((ax-e.x)/d*v-e.vx)*.07;e.vy+=((ay-e.y)/d*v-e.vy)*.07}else{e.vx*=.94;e.vy*=.94}
    if(sobe&&e.mt>80)e.modo='paira';
    if(!sobe&&vale&&Math.abs(dx)<150&&dy>-20&&dy<176&&p.inv<=0&&!noEspinheiro()){e.modo='arma';e.mt=0}
    if(Math.abs(e.vx)>.15)e.dir=Math.sign(e.vx);
   }
   const vy=e.vy;mover(e,0,0);if(!e.vy&&vy)e.vy=-Math.abs(vy)*.4;
  }else if(e.t==='gal'){
   // galo de barro: anda aos pulinhos; se vê o calango, encolhe e pula em cima
   if(e.modo==='arma'){e.vx=0;if(e.mt>=26){e.modo='pula';e.mt=0;e.vy=-5.2;e.vx=e.dir*trava(Math.abs(dx)/24,1.2,2.9);e.onGround=false}}
   else if(e.modo==='pula'){if(e.onGround&&e.mt>3){e.vx=0;e.modo='cansa';e.mt=0;poeira(cx,e.y+e.h,4,0)}}
   else if(e.modo==='cansa'){if(e.onGround)e.vx=0;if(e.mt>=40){e.modo='anda';e.mt=0}}
   else if(vale&&e.onGround&&Math.abs(dx)<92&&Math.abs(dy)<40&&p.inv<=0){e.dir=dx<0?-1:1;e.modo='arma';e.mt=0;e.vx=0}
   else if(e.onGround){e.vx=0;if(e.mt>=34){e.mt=0;if(cx<e.a)e.dir=1;if(cx>e.b)e.dir=-1;e.vy=-2.5;e.vx=e.dir*1.1;e.onGround=false}}
   e.arma=mistura(e.arma,e.modo==='arma'?1:0,.2);const vx=e.vx;mover(e,.36,7);if(e.wall)e.dir=-e.wall;else if(!e.onGround)e.vx=vx;
  }else if(e.t==='tra'){
   // traíra: borbulha e salta em arco, sempre do mesmo ponto do rio
   if(e.modo==='fundo'){e.x=e.ox;e.y=e.oy+6;e.vx=e.vy=0;e.arma=0;if(vale&&Math.abs(dx)<120&&e.mt>54){e.modo='borbulha';e.mt=0}}
   else if(e.modo==='borbulha'){e.arma=Math.min(1,e.mt/30);if(e.mt%5===0)respinga(e.ox+e.w/2,e.oy,2);if(e.mt>=36){e.modo='salta';e.mt=0;e.vy=-6.1;e.vx=trava(dx/70,-.9,.9);e.dir=dx<0?-1:1;respinga(e.ox+e.w/2,e.oy,9)}}
   else{e.arma=0;e.vy+=.21;e.x+=e.vx;e.y+=e.vy;if(e.vy>0&&e.y>e.oy){respinga(e.x+e.w/2,e.oy,9);e.modo='fundo';e.mt=0}}
  }else{
   if(e.modo==='dorme'){e.x=e.ox;e.y=e.oy;if(vale&&Math.hypot(dx,dy)<88){e.modo='voa';e.mt=0;e.vy=1}}
   else{
    if(e.tonto>0){e.tonto--;e.vx*=.93;e.vy*=.93}
    else{const some=!vale||e.mt>520||Math.hypot(dx,dy)>230;if(some)e.modo='volta';else if(e.modo==='volta'&&e.mt>560)e.mt=0;
     const ax=e.modo==='volta'?e.ox:px-e.w/2,ay=e.modo==='volta'?e.oy:py-8,d=Math.hypot(ax-e.x,ay-e.y)||1,v=e.mt<18?.4:1.35;
     e.vx+=((ax-e.x)/d*v+Math.cos(e.ft*.11)*.5-e.vx)*.08;e.vy+=((ay-e.y)/d*v+Math.sin(e.ft*.19)*1.1-e.vy)*.08;
     if(e.modo==='volta'&&d<4){e.modo='dorme';e.vx=e.vy=0}}
    if(Math.abs(e.vx)>.1)e.dir=Math.sign(e.vx);mover(e,0,0);
   }
  }
  if(e.x<x0){e.x=x0;e.vx=Math.abs(e.vx)}if(e.x+e.w>x1){e.x=x1-e.w;e.vx=-Math.abs(e.vx)}
 }
 for(const e of caidos){e.vy+=.4;e.x+=e.vx;e.y+=e.vy;e.gira+=e.vx*.09;e.vida--}
 caidos=caidos.filter(e=>e.vida>0);
}
function andaTostoes(){
 for(const c of moedas){
  c.t++;const dx=p.x+p.w/2-c.x-2,dy=p.y+10-c.y;
  // perto, elas correm para a mão dele; depois de um instante vêm de onde estiverem, até do meio do espinheiro
  if(c.t>28&&estado==='jogo'&&(c.t>75||Math.hypot(dx,dy)<54)){c.x+=dx*.18;c.y+=dy*.18}else{const v=c.vy;mover(c,.3,5);if(c.onGround){c.vx*=.85;if(v>1.6)c.vy=-v*.42}}
  if(estado==='jogo'&&c.t>12&&bate(c,p)){c.fim=1;p.money++;faisca(c.x+2,c.y+2,4,['#ffc93c','#fff2b0'],1.2)}
 }
 moedas=moedas.filter(c=>!c.fim);
 if(estado==='jogo')for(const o of ouro)if(!o.got&&o.sala===cur.id&&bate(p,o)){o.got=1;ouroPego.add(o.id);p.money+=3;faisca(o.x+3,o.y+3,7,['#ffc93c','#fff2b0'],1.6)}
 if(cauda){
  cauda.t++;mover(cauda,.3,5);cauda.vx*=.9;
  if(estado==='jogo'&&bate(p,{x:cauda.x-3,y:cauda.y-10,w:20,h:16})){
   p.money+=cauda.money;p.hasTail=true;msg(cauda.money?`Pegou a cauda de volta: +${cauda.money} tostões.`:'Pegou a cauda de volta!');
   faisca(cauda.x+7,cauda.y,22,['#28b4c8','#ffc93c','#fff2b0'],3);cauda=null;
  }
 }
}
/* quem sobe por um buraco ganha um impulso e sai inteiro do outro lado, sem ficar preso na beira */
const subindoDe=r=>r.y+r.h===cur.y&&p.vy<0;
function salta(){p.vy=-7.6;p.noCut=true;p.dashT=0}
/* um passo do jogo: 60 por segundo, sempre */
function passo(){
 if(estado==='titulo'||pausado||estado==='espera'){limpaToques();if(estado==='titulo'){quadro++;p.t++;andaClima()}return}
 quadro++;
 if(congela>0){congela--;andaFaiscas();return}
 for(const e of[p,...bichos,...moedas,...tralhas,cauda,fera])if(e){e.px=e.x;e.py=e.y}
 camAX=camX;camAY=camY;
 if(estado==='foge'){
  fugaT++;p.face=fugaDir;p.vx=fugaDir*4.2;p.t++;p.fase+=.62;mover(p,.45,7.5);if(p.wall&&p.onGround)p.vy=-7;
  if(fugaT%6===0&&p.onGround)poeira(p.x+p.w/2,p.y+p.h,2,-fugaDir);
  if(fugaT>66)escuro=Math.min(1,(fugaT-66)/30);if(fugaT>100)volta();
 }else if(estado==='pega'){
  pegaT++;p.t++;mover(p,.45,7.5);if(pegaT%5===0)brasa(p.x+5+(Math.random()-.5)*26,p.y-20+(Math.random()-.5)*20,0,-.4);
  if(pegaT>=110){estado='jogo';msg(pegaDiz,460)}
 }else if(estado==='cena'){p.t++;p.vx*=.7;if(p.inv>0)p.inv--;mover(p,.45,7.5);if(fera)p.face=fera.x+fera.w/2>p.x+p.w/2?1:-1
 }else if(estado==='fala'){p.t++;p.vx=0;if(toques.u||toques.a||toques.j)avancaFala()}
 else{andaCalango();if(escuro>0)escuro=Math.max(0,escuro-.045)}
 const r=salaEm(Math.floor((p.x+p.w/2)/T),Math.floor((p.y+p.h/2)/T));
 if(r&&r!==cur&&estado!=='foge'){const sobe=subindoDe(r);entraSala(r);if(sobe)salta()}
 for(const q of[tampas.s,tampas.c])if(q.t>0&&q.t<60)q.t++;
 andaBichos();andaFera();andaTralhas();andaTostoes();andaFaiscas();andaClima();segue(.12);
 tremor=tremor>.3?tremor*.85:0;limpaToques();
}
const limpaToques=()=>{for(const k in toques)delete toques[k]};
let camX=0,camY=0,camAX=0,camAY=0;
function segue(k){
 const x0=cur.x*T,x1=(cur.x+cur.w)*T-VW,y0=cur.y*T,y1=(cur.y+cur.h)*T-VH;
 const alvo=estado==='foge'&&cauda&&fugaT<100?{x:cauda.x+7,y:cauda.y-14,f:0}:{x:p.x+p.w/2,y:p.y,f:p.face*26};
 // na luta a câmera para no meio da arena, com os dois lados à vista
 const luta=lutando()||fera&&(fera.modo==='cai'||fera.modo==='volta'),tx=trava((luta?ARENA.meio:alvo.x+alvo.f)-VW/2,x0,x1),ty=trava(luta&&ARENA.cam?ARENA.cam:alvo.y-VH*.56+(p.olha>24?Math.min(1,(p.olha-24)/20)*62:0),y0,y1);
 camX+=(tx-camX)*k;camY+=(ty-camY)*(k===1?1:k*1.15);if(k===1){camAX=camX;camAY=camY}
}
