/* ---------- regras do jogo: física, golpes, bichos e a cauda ---------- */
const TOQUE=globalThis.matchMedia?.('(pointer:coarse)').matches; // celular ou tablet: as dicas falam dos botões, não das teclas
const teclas={},toques={}; // o que está segurado e o que acabou de ser apertado
let p=null,bichos=[],caidos=[],moedas=[],ouro=[],cauda=null,cp=0,estado='titulo',quadro=0,tremor=0,escuro=0,congela=0,fugaT=0,fugaDir=1,pegaT=0,pegaO='chifre',pegaDiz='',temMapa=false,pausado=false;
let traje='cangaceiro',arma='fosforo',matou={};
const vistos=new Set(),visitadas=new Set(),ouroPego=new Set();
const abriu=r=>vistos.has('falsa-'+r.id); // a parede de mentira dessa sala já se desfez?
const bate=(a,b)=>a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y;
/* placas, pinturas, poços e o que está à venda */
const coisas=[
 {k:'tampa',...em('s',136,256),t:'s'},{k:'tampa',...em('c',232,256),t:'c'},
 {k:'placa',...em('s',610),texto:'Feira de Barro, logo depois do portão. A olaria fica embaixo dela.'},
 {k:'placa',...em('f',52),texto:'Banca sem dono: escolha, pague na cumbuca e seja honesto.'},
 {k:'placa',...em('f',616),texto:'Olaria, para baixo. O boi de barro não gosta de visita.'},
 {k:'placa',...em('o',540),texto:'Silêncio na olaria. O boi está secando.'},
 {k:'placa',...em('o',66),texto:'Parede rachada. Só passa caixa de fósforo com chifre na frente.'},
 {k:'placa',...em('l',600),texto:'Santuário, lá no alto. Siga as velas acesas.'},
 {k:'placa',...em('l',136),texto:'Boca da gruta, para a esquerda. A parede é alta: só sobe quem anda nela.'},
 {k:'placa',...em('a',312),texto:'Santuário, para a esquerda e para cima. Cuidado com o espinheiro lá embaixo.'},
 {k:'placa',...em('a',456),texto:'Ninho do carcará, chaminé acima. Só sobe quem anda na parede.'},
 {k:'placa',...em('n',166,192),texto:'Ninho do carcará. Ande olhando para cima.'},
 {k:'placa',...em('n',592,272),texto:'Terreiro, lá embaixo. Pode pular: calango cai de pé.'},
 {k:'placa',...em('g',432),texto:'Salão das pinturas, para a direita. Ande de mansinho: a onça da parede tem sono leve.'},
 {k:'placa',...em('g',252),texto:'Rio escondido, buraco abaixo.'},
 {k:'placa',...em('r',52),texto:'Toca da cascavel, rio abaixo. No limo, mão nenhuma segura.'},
 {k:'placa',...em('r',384,224),texto:'Poço fundo no leito do rio. Só desce quem boia.'},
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
 {k:'pintura',...em('p',416),so:()=>emPaz('onca')&&!temPremio(),texto:'“Dormia a onça na pedra,\nde guarda no paredão.\nCalango bateu de frente\ne a mosca lhe deu a mão.”'},
 {k:'venda',...em('f',142),o:'picole'},{k:'venda',...em('f',180),o:'espinho'},{k:'venda',...em('f',300),o:'vaqueiro'},{k:'venda',...em('f',340),o:'reisado'},{k:'venda',...em('f',400),o:'brasa'},{k:'venda',...em('f',371),o:'candeeiro'}
];
/* dinheiro: cada moeda vale um tostão. O jogo inteiro, bicho por bicho uma vez só, dá mais ou menos uma vez e meia o que há para comprar;
   mudou preço, moeda ou bicho, confira com node testes/dinheiro.mjs */
const VALE_OURO=1;
/* a feira: preço em tostões. Arma e roupa compradas podem ser trocadas na própria banca, de graça */
const VENDAS={
 picole:{nome:'Palito de picolé',preco:150,fala:'pesado: o braço sobe antes, mas dói o dobro',arma:1},
 espinho:{nome:'Espinho de mandacaru',preco:120,fala:'bate bem ligeiro, mas é fininho e dói pouco',arma:1},
 vaqueiro:{nome:'Roupa de vaqueiro',preco:30,fala:'gibão de couro sobre a caixa de fósforo'},
 reisado:{nome:'Roupa de reisado',preco:30,fala:'chapéu de espelho e fita'},
 brasa:{nome:'Rapadura com mosca',preco:80,fala:'a mosquinha vem junto: mais um ponto de vida, para sempre',some:1},
 candeeiro:{nome:'Candeeiro',preco:35,fala:'alumia onde o breu é fechado',some:1}
},comprados=new Set();
/* tesouros: a lixa no santuário, uma mosquinha escondida, e o que cada chefe deixa */
const premios=[
 {id:'riscada',...em('a',72,81)},{id:'escondido',...em('q',40,368)},
 {id:'chifre',...em('o',304,256),so:()=>emPaz('boi')},{id:'penas',...em('n',416,262),so:()=>emPaz('rei')},
 {id:'guizo',...em('t',384,240),so:()=>emPaz('cobra')},{id:'ticao',...em('p',416,SALA.p.chao[416]-15),so:()=>emPaz('onca')}
],peguei=new Set();
const maisUm=()=>{p.max++;p.hp=p.max;return` Agora são ${p.max} mosquinhas de vida.`};
const PREMIO={
 chifre:()=>{p.chifre=true;return'Chifre de barro! '+(p.gaveta?'Agora, quando ele se fecha na caixa e desliza, é chifrada: quebra parede rachada e derruba quem estiver na frente.':'Ele serve na frente da caixa. Falta aprender a deslizar dentro dela: dizem que a La Ursa, no Beco do Carnaval, sabe como.')},
 penas:()=>{p.penas=true;return'Penas de carcará! No meio do pulo, {aperte pular} outra vez: ele bate as penas e sobe mais.'},
 guizo:()=>{p.guizo=true;return'Guizo da cascavel! Agora, enquanto ele bebe água, o guizo chocalha: bicho pequeno não chega perto.'},
 ticao:()=>'A onça guardava uma mosquinha entre as patas. Agora é sua.'+maisUm(),
 escondido:()=>'Uma mosquinha escondida atrás da parede!'+maisUm(),
 cabaca:()=>{p.cabaca=true;return'Cabaça! Amarrada nas costas, ela boia. Agora ele nada: {baixo} mergulha e o pulo sobe.'},
 busca:()=>{p.busca=true;encheFogos();return'Busca-pé! {Aperte fogo}: ele corre pelo chão e papoca no primeiro bicho. Também acende candeia. São três, e a rede enche de novo.'},
 rojao:()=>{p.rojao=true;encheFogos();return'Rojão! Segure {cima} e {aperte fogo}: ele sobe e papoca perto de quem voa. São dois, e a rede enche de novo.'},
 bomba:()=>{p.bomba=true;encheFogos();return'Bombinha! Segure {baixo} e {aperte fogo}: ela fica no chão, papoca e abre buraco em assoalho podre. São duas, e a rede enche de novo.'},
 gaveta:()=>{p.gaveta=true;return'A La Ursa ensinou o passo: {aperte fechar} e ele se fecha na caixa e desliza. Passa em fresta baixa, e golpe não pega nele lá dentro.'+(p.chifre?' Com o chifre na frente, ainda quebra parede rachada.':'')},
 cola:()=>{p.cola=true;p.fol=folegoTodo();return'Bibiana mostrou de novo como é que calango anda: encoste na pedra e segure {cima}. Ele gruda e sobe. Pulando com {cima}, ele gruda no teto.'},
 sotao:()=>'No sótão, uma mosquinha rondava o lampião.'+maisUm(),
 riscada:()=>{p.riscada=true;return'Riscada longa! Segure o golpe até o palito chiar e solte: ele corta tudo o que estiver na frente.'},
 carranca1:()=>'A carranca do Coronel! Uma das três caras de pau que fecham o Olho d’Água.',
 carranca2:()=>'A carranca da Fulozinha! Uma das três caras de pau que fecham o Olho d’Água.',
 carranca3:()=>'A carranca do Mestre Mamulengo! Uma das três caras de pau que fecham o Olho d’Água.',
 renda:()=>{abreCanto('costas');return'Renda de bilro! Forradas com ela, as costas da caixa também aceitam rótulo grande.'},
 olho:()=>'O olho do Boitatá, ainda quente. A mosquinha gostou do calor.'+maisUm(),
 lasca:()=>{const n=quantos('lasca');if(n%4===0){return'Quarta lasca de rapadura! Com o doce inteiro, chega mais uma mosquinha.'+maisUm()}return`Lasca de rapadura: ${n%4} de 4. Com quatro, vem mais uma mosquinha morar na caixa.`},
 amolar:()=>{const n=quantos('amolar');return`Pedra de amolar (${n} de 4). Mestra Ferrugem, na olaria, sabe o que fazer com ela.`},
 rotulo:q=>{const k=q.id.slice(4),r=ROTULOS[k];achados.add(k);return`Rótulo “${r.nome}”: ${r.diz} Deite numa rede para colar na caixa.`+(r.grande?' É dos grandes: só cabe na frente ou nas costas.':'')}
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
 {t:'gal',...em('f',236),a:206,b:276},{t:'gal',...em('o',628),a:576,b:672},
 {t:'esc',...em('l',544),a:510,b:578},{t:'car',...em('l',190,104)},{t:'car',...em('a',150,176)},
 {t:'esc',...em('g',300),a:270,b:336},{t:'mor',...noTeto('g',152,240)},{t:'mor',...noTeto('g',352,336)},{t:'mor',...noTeto('g',156,432)},
 {t:'mor',...noTeto('r',300,120)},{t:'mor',...noTeto('r',540,120)},{t:'tra',...em('r',356,262)},{t:'tra',...em('r',462,262)},
 {t:'mor',...noTeto('q',64,200)},{t:'mor',...noTeto('q',216,60)},{t:'esc',...em('q',200),a:158,b:240}
]; // no Salão não mora bicho nenhum: a onça não deixa. Na cacimba também não: ali se descansa
/* anda um corpo pelo mundo: blocos dos lados, chão ondulado embaixo */
function mover(e,grav,max){
 if(grav)e.vy=Math.min(e.vy+grav,max);
 const antes=e.onGround,vx0=e.vx;e.x+=e.vx;e.wall=0;
 const t0=Math.floor(e.y/T),t1=Math.floor((e.y+e.h-.01)/T);
 if(e.vx>0){const tx=Math.floor((e.x+e.w-.01)/T);for(let ty=t0;ty<=t1;ty++)if(firme(tx,ty)){e.x=tx*T-e.w;e.vx=0;e.wall=1;break}}
 else if(e.vx<0){const tx=Math.floor(e.x/T);for(let ty=t0;ty<=t1;ty++)if(firme(tx,ty)){e.x=(tx+1)*T;e.vx=0;e.wall=-1;break}}
 // faltou só um tiquinho para alcançar a beirada: ele se apoia na quina e sobe
 if(e.wall&&e===p&&!antes&&e.vy>-3.6&&p.knock<=0&&quina(e,e.wall))e.vx=vx0;
 // no chão, degrau que mal se vê não é parede: o pé passa por cima. Deslizando na caixa pelo ar, um raspão também não trava
 else if(e.wall&&e===p&&(antes?e.vy>=0&&degrau(e,e.wall):p.caixa&&p.cV>0&&raspao(e,e.wall)))e.vx=vx0;
 const pb=e.y+e.h;e.y+=e.vy;e.onGround=false;e.plat=false;if(e===p)e.balsa=null;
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
 if(e===p&&e.vy>=0&&!e.onGround&&!(e.desce>0))for(const b of cur.jangadas||[])if(e.x+e.w>b.x&&e.x<b.x+b.w&&pb<=b.py+3&&e.y+e.h>=b.y-.5&&cabe(e.x,b.y-e.h,e.w,e.h)){e.y=b.y-e.h;e.vy=0;e.onGround=e.plat=true;e.balsa=b;break}
 const yg=chaoEm(e.x+e.w/2,e.y+e.h/2),pe=e.y+e.h;
 if(pe>yg-.01&&!(e===p&&pe-yg>6&&barranco(e,yg,pe))){if(e.vy>=0){e.vy=0;e.onGround=true;e.plat=false}e.y=yg-e.h}
 else if(antes&&!e.onGround&&e.vy>=0&&yg-pe<=6){
  // quem desliza passa ligeiro pela beirada: a pedra embaixo do pé segura antes da terra, senão ele escorregava para dentro dela e travava
  const ty=Math.floor((pe+.6)/T);let y=yg;if(ty*T<yg)for(let tx=l;tx<=r;tx++)if(firme(tx,ty))y=ty*T;
  e.y=y-e.h;e.vy=0;e.onGround=true}
}
/* barranco de terra com pedra em cima é parede: sem isso, quem encostasse nele por baixo subia para dentro da pedra */
function barranco(e,yg,pe){
 let tem=false;for(let ty=Math.floor((yg-e.h)/T);ty<=Math.floor((yg-.01)/T);ty++)for(let tx=Math.floor(e.x/T);tx<=Math.floor((e.x+e.w-.01)/T);tx++)if(firme(tx,ty))tem=true;
 if(tem)for(let k=1;k<=24;k++)for(const s of[-1,1])if(chaoEm(e.x+e.w/2+s*k,pe-e.h/2)>=pe-.01){e.x+=s*k;e.vx=0;e.wall=-s;return true}
 return false;
}
/* a beirada está quase na altura do pé, com lugar livre em cima? */
function quina(e,d){const tx=Math.floor((d>0?e.x+e.w+1:e.x-1)/T),pe=e.y+e.h,ty=Math.floor((pe-.01)/T),y=ty*T;if(pe-y>11||!firme(tx,ty)||bloco(tx,ty)==='~')return false;for(const j of[1,2])if(bloco(tx,ty-j)!=='.')return false;e.y=y-e.h-.01;e.x+=d*2.5;e.vy=Math.min(0,e.vy);e.quina=10;return true}
function degrau(e,d){const tx=Math.floor((d>0?e.x+e.w+1:e.x-1)/T),pe=e.y+e.h,ty=Math.floor((pe-.01)/T),y=ty*T;if(pe-y>8||!firme(tx,ty)||bloco(tx,ty)==='~')return false;for(const j of[1,2])if(firme(tx,ty-j)||bloco(tx,ty-j)==='^')return false;e.y=y-e.h;e.x+=d*2.5;return true}
function raspao(e,d){const tx=Math.floor((d>0?e.x+e.w+1:e.x-1)/T),ty=Math.floor(e.y/T),s=(ty+1)*T-e.y,pe=e.y+e.h+s;if(s>5||!firme(tx,ty)||chaoEm(e.x+e.w/2,e.y+e.h/2)<pe)return false;for(let j=ty+1;j<=Math.floor((pe-.01)/T);j++)if(firme(tx,j)||firme(Math.floor(e.x/T),j)||firme(Math.floor((e.x+e.w-.01)/T),j))return false;e.y+=s;e.x+=d;return true}
function naParede(e,dir){
 const tx=Math.floor(dir>0?(e.x+e.w+1)/T:(e.x-1)/T);
 for(let ty=Math.floor((e.y+2)/T);ty<=Math.floor((e.y+e.h-3)/T);ty++)if(bloco(tx,ty)==='#')return temLimo(tx,ty)?'limo':'pedra';return'';
}
/* a chifrada: parede de barro rachada logo à frente vira caco */
const RACHADA='Parede rachada! Ainda não dá para passar: falta alguma coisa dura na frente da caixa para quebrar isso.';
function rompe(){
 const tx=Math.floor((p.face>0?p.x+p.w+7:p.x-7)/T);
 for(let ty=Math.floor((p.y+1)/T);ty<=Math.floor((p.y+p.h-2)/T);ty++){
  const o=obsEm(cur,tx-cur.x,ty-cur.y),q=o&&o.k==='B'&&o.id;if(!q||quebradas.has(q))continue;
  if(!p.chifre){umaVez('rachada',RACHADA);return}
  quebradas.add(q);tremor=12;congela=5;for(let i=0;i<4;i++){poeira(tx*T+8,(ty-1+i)*T,5,p.face);cacos(tx*T+8,(ty-2+i)*T+8,9,3)}
 }
}
function espinheiro(b){
 for(let ty=Math.floor(b.y/T);ty<=Math.floor((b.y+b.h)/T);ty++)for(let tx=Math.floor(b.x/T);tx<=Math.floor((b.x+b.w)/T);tx++)
  if(bloco(tx,ty)==='^'){const l=bloco(tx-1,ty)==='.'?8:0,r=bloco(tx+1,ty)==='.'?8:0; /* as pontas da moita perdoam */if(bate(b,{x:tx*T+l,y:ty*T+7,w:T-l-r,h:9}))return true}
 return false;
}

function novoCalango(){const r=redes[cp];return{x:r.x+18,y:r.y-20,w:10,h:20,vx:0,vy:0,face:1,onGround:true,hp:5,max:5,inv:0,knock:0,atk:0,golpeDir:'s',golpeB:false,cd:0,coyote:0,buf:0,dashOk:true,wallLock:0,impT:0,goles:0,goleT:0,bufG:0,semGoleT:0,novas:0,novaT:0,gotaT:0,segurou:0,noCut:false,hasTail:true,money:0,t:0,safe:{x:r.x+18,y:r.y-20},rest:false,hit:new Set(),desce:0,fase:0,pouso:0,olha:0,puloAr:false,bateu:0,busca:false,gaveta:false,chifre:false,cola:false,cabaca:false,rojao:false,bomba:false,penas:false,guizo:false,candeeiro:false,riscada:false,afio:0,certos:0,aceso:0,carga:0,bufA:0,bufD:0,nada:false,afoga:0,estoca:0,magiaT:0,magiaK:'',quina:0,balsa:null,frente:0,
 gr:'',sent:1,travaD:0,travaT:0,fol:FOLEGO,solto:0,larga:0,faseC:0,andaC:0,sem:0,caixa:0,cT:0,cV:0,cTin:0,esperaC:0,graca:0,fogos:{b:0,r:0,m:0},semFogo:'',semFogoT:0,maisFogo:'',maisFogoT:0,dorme:0,bocaFoi:0}}
/* cada região tem bicho mais duro que a anterior; em troca, ele larga mais tostões */
const DUREZA={vila:1,serra:1.1,gruta:1.3,furna:1.5,caatinga:1.6,acude:2,brejo:2.1,engenho:2.5,olho:3};
/* quem já caiu continua caído até ele deitar na rede. Chave: o lugar do bicho em ondeBichos (os pedaços de rabo solto usam o lugar e um número) */
const derrotados=new Map();
/* sumiram no ar, na água ou na parede: estes não deixam corpo */
const SEM_CORPO=new Set(['vis','mao','mur','vag','som','tra','pir','cip']);
function poeBichos(){
 caidos=[...derrotados.values()].filter(q=>q.sala===cur.id&&q.corpo).map(q=>({...q,deitou:1,frio:1,gira:0,vida:1}));const dz=DUREZA[cur.regiao];
 const dono=CHEFE_DA[cur.id],guardada=dono&&!vencidas.has(dono.id); // sala de chefe ainda solto não tem bicho miúdo
 bichos=ondeBichos.map((d,ix)=>({...d,ix})).filter(d=>d.sala===cur.id&&!guardada&&!derrotados.has(d.ix)&&!temVizinho(d)).map((d,i)=>{const D=MOB[d.t],b=D||BICHO[d.t],pe=D?D.chao:d.t==='esc'||d.t==='gal';const e={...d,w:b.w,h:b.h,hp:D?Math.round(b.hp*dz*10)/10:b.hp,n:Math.max(1,Math.round(b.n*(.3+dz*.2))),x:d.x-b.w/2,y:pe?d.y-b.h:d.y,ox:d.x-b.w/2,oy:d.y,a:d.a+cur.x*T,b:d.b+cur.x*T,vx:0,vy:0,vivo:true,brilho:0,dir:-1,kx:0,modo:D?.modo||{mor:'dorme',car:'paira',tra:'fundo'}[d.t]||'anda',mt:0,arma:0,bote:0,merg:0,ft:i*37+(Math.random()*60|0),onGround:!!pe};D?.nasce?.(e);return e});
}
function listaOuro(){const o=[];ouroOnde.forEach(([id,x,y,abre=9,arco=2],i)=>{for(let k=0;k<3;k++){const n=i+'-'+k;if(!ouroPego.has(n))o.push({id:n,...em(id,x+(k-1)*abre-3,y-3-(k===1?arco:0)),w:6,h:6})}});return o}

function machuca(sx){
 zeraPose();fogeMosca();p.certos=0;p.aceso=0;p.hp--;aguenta();p.inv=tem('couro')?105:70;p.knock=14;p.rest=false;p.goleT=0;p.atk=0;p.carga=0;p.estoca=0;congela=6;som('dano');quebraPote();falhaPromessa('pancada');
 if(tem('mandacaru'))estouro(p.x+5,p.y+10,44,1.5,'#d8483a');
 if(lutando())fera.def.feriu?.(fera);
 p.vx=(p.x+p.w/2<sx?-1:1)*3.2;p.vy=-3.8;tremor=8;faisca(p.x+p.w/2,p.y+8,10,['#ff5a4a','#ffd2a0','#fff1d8'],2.6);
 if(p.hp<=0)folia?perdeFolia():foge(sx,false);
}
function espetou(){
 zeraPose();p.certos=0;p.aceso=0;p.estoca=0;if(p.inv<=0){som('dano');quebraPote();falhaPromessa('pancada');fogeMosca();p.hp--;aguenta();p.goleT=0;tremor=8;faisca(p.x+p.w/2,p.y+8,10,['#ff5a4a','#ffd2a0'],2.4)}
 if(p.hp<=0)return foge(p.x,true);
 p.x=p.safe.x;p.y=p.safe.y;p.vx=p.vy=0;p.atk=0;p.inv=Math.max(p.inv,50);escuro=.8;
 if(p.cola&&!CEU_ABERTO.has(cur.clima))umaVez('teto','Espinho no chão e pedra em cima? Pule segurando {cima}: ele gruda no teto e passa por cima.');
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
 zeraPose();falhaPromessa('fuga');let m='';const daFera=fogeDaFera();
 if(cauda)m=cauda.money>0?`A cauda antiga sumiu com ${cauda.money} tostões, perdidos pra sempre. `:'A cauda antiga sumiu. ';
 if(noEspinho){p.x=p.safe.x;p.y=p.safe.y;p.vx=p.vy=0}
 const longe=!noEspinho&&[-4,5,14].some(d=>caiNoEspinho(p.x+d,p.y+10)),c0=longe?p.safe:p;
 // encostado na parede, a cauda cai do lado de fora da pedra
 const ty=Math.floor((c0.y+15)/T);let tx=c0.x-2;if(firme(Math.floor(tx/T),ty))tx=(Math.floor(tx/T)+1)*T;else if(firme(Math.floor((tx+14)/T),ty))tx=Math.floor((tx+14)/T)*T-14.1;
 // quem foge devendo continua devendo, a não ser que o par Fiado com Rabo Preso esteja colado
 const deve=Math.min(0,p.money),vai=Math.max(0,p.money),fica=tem('rabo')?vai>>1:0,larga=vai-fica;som('foge');
 cauda={x:tx,y:c0.y+14,w:14,h:4,vx:0,vy:-2.5,money:larga,t:0,onGround:false};
 msg(m+(larga?`O calango fugiu e largou a cauda com ${larga} tostões.`:deve&&par('calote')?'O calango fugiu, largou a cauda e a dívida ficou com ela.':'O calango fugiu e largou a cauda.'),300);
 faisca(p.x+p.w/2,p.y+14,18,['#28b4c8','#ffd2a0','#ff7b5a'],2.6);
 p.money=deve?(par('calote')?0:deve):fica;p.hasTail=false;p.hp=0;p.atk=0;p.goleT=0;p.knock=0;p.inv=0;
 estado='foge';fugaT=0;fugaDir=daFera?daFera:noEspinho?-p.face:(p.x+p.w/2<sx?-1:1);
}
function volta(){
 const r=redes[cp];derrotados.clear();
 Object.assign(p,{x:r.x+18,y:r.y-20,vx:0,vy:0,hp:p.max,inv:60,knock:0,atk:0,rest:false,face:1,onGround:true,safe:{x:r.x+18,y:r.y-20}});encheQuartinha();encheFogos();
 estado='jogo';entraSala(SALA[r.sala],true);escuro=1;devolveCauda();
}
function entraSala(r,quieto){
 const mapaNovo=!salas.some(o=>o.regiao===r.regiao&&visitadas.has(o.id));
 cur=r;poeBichos();moedas=[];tralhas=[];tiros=[];limpaPoderes();p.balsa=null;p.nada=false;for(const o of r.soltas)o.t=o.fora=0;for(const v of r.veus)v.some=abriu(r)?1:0;portaFechada=false;portaT=0;fera=null;if(CHEFE_DA[r.id]&&!(r.id==='w6'&&feitos.has('final2'))&&!(r.id==='g4'&&voltouAPe('tucum')))novaFera();if(r.id==='w6'&&feitos.has('cantiga')&&!feitos.has('final2'))fixas.add('w7');if(sapoFica&&sapoFica!==r.regiao)sapoFica='';if(sapoFica&&!(SAPO[sapoFica][0]===r.id))sapoFica='';visitadas.has(r.id)||(quieto?0:letreiro(r.nome,mapaNovo?REGIOES[r.regiao].nome:''));visitadas.add(r.id);
 if(!quieto)escuro=Math.max(escuro,.7);
 precisa(r.id);segue(1);trocaClima(r.clima);preparaSala(r.id);entraLendas(r);andaPromessaDeSala(r);
}

function perto(){
 if(lutando())return noColo()&&Math.abs(fera.x+fera.w/2-p.x-p.w/2)<46?PORTA_CAUDAL:null;
 const c=p.x+p.w/2,f=p.y+p.h,i=redes.findIndex(r=>Math.abs(r.x-c)<26&&Math.abs(r.y-f)<8);
 if(i>=0)return{k:'rede',i};if(noColo()&&Math.abs(fera.x+fera.w/2-c)<46)return PORTA_CAUDAL;
 return coisas.find(t=>(t.perto&&(t.x=t.perto()??t.x),Math.abs(t.x-c)<(t.k==='venda'?17:t.quem==='barrica'||t.quem==='moca'?38:22))&&Math.abs(t.y-f)<8&&t.sala===cur.id&&!(t.k==='tampa'&&tampas[t.t].aberta)&&!(VENDAS[t.o]?.some&&comprados.has(t.o))&&!(t.k==='alav'&&quebradas.has(t.nome))&&!(t.so&&!t.so()))||null;
}
/* o que a rede encheu */
const encheu=()=>{const l=['vida',temQuartinha()&&'quartinha',temFogo()&&'fogos'].filter(Boolean);return l.length===1?'Vida cheia':l.length===2?`Vida e ${l[1]} chei${l[1]==='fogos'?'os':'as'}`:'Vida, quartinha e fogos cheios'};
function interage(){
 const t=perto();if(!t)return;
 if(t.faz)return t.faz(t);
 if(t.k==='rede'){const r=redes[t.i];p.rest=true;p.hp=p.max;encheQuartinha();encheFogos();falhaPromessa('rede');p.vx=0;p.x=r.x-p.w/2;p.face=1;cp=t.i;derrotados.clear();const veio=trazDonos();poeBichos();if(leva)msg(`Deitou com o pote do lado. ${encheu()}, e os bichos voltaram.`+(veio&&' '+veio));else{const n=riscaMapa();msg(`Deitou na rede. ${encheu()}, e os bichos voltaram.`+(veio?' '+veio:n>1?` ${n} lugares novos riscados no mapa.`:n?' Um lugar novo riscado no mapa.':''),veio?460:undefined)}if(achados.size)umaVez('caixa','Deitado, dá para trocar os rótulos da caixa: {aperte caixa}.');som('rede')}
 else if(t.k==='pintura')conversa('Pintura na pedra',[t.texto],'pintura');
 else if(t.k==='venda')compra(t.o);
 else if(t.k==='tampa')msg('Não abre deste lado. A tampa só levanta por baixo.');
 else msg(t.texto,300);
}

function compra(o){
 const v=VENDAS[o];let m='';
 if(!comprados.has(o)){
  const n=praEle(v.preco);if(!podePagar(n)){msg(`${v.nome}: ${v.fala}. Custa ${n} tostões, faltam ${quantoFalta(n)}.`,340);return}
  p.money-=n;comprados.add(o);faisca(p.x+p.w/2,p.y+4,14,['#ffc93c','#fff2b0'],2);
  som('moeda');if(o==='brasa'){msg('Pago na cumbuca.'+maisUm(),340);return}if(o==='candeeiro'){p.candeeiro=true;msg('Pago na cumbuca. Candeeiro aceso: no breu, ele mostra o caminho.',340);return}m='Pago na cumbuca. ';
 }
 if(v.arma){arma=arma===o?'fosforo':o;msg(m+(arma===o?`${v.nome} na mão: ${v.fala}.`:'Palito de fósforo de volta na mão.'),320)}
 else{traje=traje===o?'cangaceiro':o;msg(m+(traje===o?`${v.nome} no corpo: ${v.fala}.`:'Roupa de cangaceiro de volta.'),320)}
}
const AFIO=[1,1.4,1.8,2.2,2.6];
const forca=()=>ARMAS[arma];
/* quanto dói o golpe: arma, fio do palito, fogo aceso e rótulos colados na caixa */
const danoGolpe=()=>forca().dano*AFIO[p.afio]*(p.aceso>0?1.5:1)*(tem('bode')?1.3:1)*(tem('corisco')&&p.hp===1?1.75:1)*(dons.has('pedra')?1.2:1)*(p.golpeDir==='r'?2.5:1);
const durGolpe=()=>({fosforo:14,picole:20,espinho:11})[arma];
/* ===== onde o golpe vale =====
   exatamente onde o risco aparece (riscoVivo, em 14-efeitos.js, desenha com estes mesmos números): uma meia-lua que sai de (ox,oy)
   e vai até rx de lado e ry de altura; x,y,w,h é a caixa em volta dela. O espinho de mandacaru é uma estocada reta, sem meia-lua */
const esticaRisco=()=>(tem('sebo')?1.3:1)*(p.estoca>0&&p.golpeDir==='s'?1.2:1);
function caixaGolpe(){
 const d=p.golpeDir,f=p.face,cx=p.x+p.w/2,k=esticaRisco(),R=(forca().alcance+7)*k,oy=p.y+{s:7,u:3,d:11,r:8}[d];
 const frente=(ox,rx,ry,atras)=>({ox,oy,rx,ry,x:f>0?ox-atras:ox-rx,y:oy-ry,w:rx+atras,h:ry*2});
 if(d==='r')return frente(cx-3*f,60*k,29*k,9);
 if(arma==='espinho'){const l=R+10,a=forca().altura/2;return d==='s'?{x:f>0?cx:cx-l,y:oy-a,w:l,h:a*2}:{x:cx-a,y:d==='u'?oy-l:oy,w:a*2,h:l}}
 if(d==='s')return frente(cx+3*f,R*1.06,R*.82,5);
 const ox=cx+f,rx=R*.94,ry=R*1.06;return{ox,oy,rx,ry,x:ox-rx,y:d==='u'?oy-ry:oy-5,w:rx*2,h:ry+5};
}
/* a meia-lua g toca na caixa b? O ponto de b mais perto de onde o risco sai tem de estar dentro dela */
function pega(g,b){
 if(!bate(g,b))return false;if(!g.rx)return true;
 const x=trava(g.ox,Math.max(b.x,g.x),Math.min(b.x+b.w,g.x+g.w)),y=trava(g.oy,Math.max(b.y,g.y),Math.min(b.y+b.h,g.y+g.h));
 return((x-g.ox)/g.rx)**2+((y-g.oy)/g.ry)**2<=1;
}
function quica(){if(p.gr)return;p.vy=tem('grilo')?-7.8:-6.8;p.noCut=true;p.dashOk=true;p.puloAr=true;p.atk=Math.min(p.atk,durGolpe()/2-1|0);tremor=Math.max(tremor,2)}
function andaCalango(){
 p.t++;for(const k of['inv','desce','pouso','estoca','magiaT','bateu','quina','esperaC','cTin','solto'])if(p[k]>0)p[k]--;
 if(p.aceso>0&&--p.aceso===0)p.certos=0;
 if(p.rest){if(teclas.l||teclas.r||toques.j||toques.a||toques.dash){p.rest=false;if(tem('cochilo'))acendePalito()}else{andaPoderes();return}}
 const dir=semVolta((teclas.r?1:0)-(teclas.l?1:0)),caindo=p.vy,agua=fundaEm(p),eraChao=p.onGround;
 // botão apertado um tiquinho antes da hora também vale
 if(toques.a)p.bufA=8;else if(p.bufA>0)p.bufA--;
 if(toques.dash)p.bufD=7;else if(p.bufD>0)p.bufD--;
 botaoFogos();andaGole();andaPoderes();
 const curando=p.goleT>0;
 // dentro da caixa: fecha e desliza
 if(p.bufD>0&&p.gaveta&&!p.caixa&&p.dashOk&&p.esperaC<=0&&p.knock<=6&&!curando&&!p.nada)fechaCaixa(dir);
 if(p.gr)andaColado(dir);
 else if(p.caixa)andaCaixa(dir);
 else{
  const passo_=2.4*(tem('prea')?1.18:1)*(agua?.86:1);
  if(p.knock>0){p.knock--;p.vx*=.9}
  else if(p.estoca>0)p.vx*=.93;
  else if(p.wallLock>0)p.wallLock--;
  else if(!curando){p.vx+=(dir*passo_-p.vx)*(p.onGround||dir?.4:.22);if(dir&&p.atk<=0)p.face=dir;else if(dir&&p.atk<durGolpe()/2)p.face=dir}
  if(agua)nada(agua);
  else{
  p.nada=false;p.afoga=0;
  if(toques.j&&teclas.dn&&p.onGround&&p.plat){p.desce=8;p.y+=1;p.onGround=false;p.coyote=0;toques.j=0}
  if(toques.j)p.buf=8;else if(p.buf>0)p.buf--;
  p.coyote=p.onGround?6:p.coyote-1;
  if(p.onGround)p.puloAr=true;
  if(dir&&(!p.onGround||teclas.u)){const pega=naParede(p,dir);
   if(pega==='limo'&&p.cola)umaVez('limo',p.penas?'Limo molhado: a mão escorrega. Pule e, no ar, pule de novo.':'Limo molhado: a mão escorrega. Só passa quem pula mais alto.');
   if(pega==='pedra'&&!p.cola&&cur.id==='l'&&p.x<SALA.l.x*T+64)umaVez('lisa','Parede alta demais para pular. Calango anda em parede, mas este esqueceu como se faz.')}
  if(p.buf>0&&p.coyote>0&&!curando){p.vy=-7.6;p.buf=0;p.coyote=0;p.noCut=false;som('pulo');poeira(p.x+p.w/2,p.y+p.h,5,0)}
  // penas de carcará: um segundo pulo, já no ar
  else if(toques.j&&p.penas&&p.puloAr&&!p.onGround&&p.coyote<=0&&p.knock<=0){p.vy=-6.9;p.puloAr=false;p.buf=0;p.noCut=false;p.bateu=14;som('asa');plumas(p.x+p.w/2,p.y+p.h-4,7,1.3)}
  if(p.impT>0)p.impT--;
  else if(!teclas.j&&p.vy<-3&&!p.noCut&&p.knock<=0)p.vy=-3;
  if(p.vy>=0)p.noCut=false;
  const noAr=!p.onGround,ar=ventoEm(p);
  if(ar){p.vy=mistura(p.vy,-ar[4],.15);p.noCut=true;p.puloAr=true;p.dashOk=true}
  // no alto do pulo ele flutua um instante: dá tempo de mirar o golpe
  mover(p,ar?0:Math.abs(p.vy)<1.1&&teclas.j?.33:.45,7.5);
  tentaGrudar(dir,eraChao);pisos();
  // a correnteza leva devagar quem está com o pé na água rasa
  const ag=rasaEm(p);p.molhado=!!ag;
  if(ag){if(ag.flui&&!firme(Math.floor((p.x+p.w+ag.flui)/T),Math.floor((p.y+p.h-3)/T)))p.x+=ag.flui;if(Math.abs(p.vx)>.8&&p.t%7===0||noAr&&p.onGround)respinga(p.x+5,cur.y*T+ag.y,noAr?7:2)}
  if(noAr&&p.onGround&&caindo>2){p.pouso=7;if(caindo>5)som('pouso');poeira(p.x+p.w/2,p.y+p.h,Math.min(9,2+caindo|0),0)}
  }
 }
 if(p.onGround&&!p.caixa){p.dashOk=true;const f=p.fase;p.fase+=Math.abs(p.vx)*.21;if(Math.abs(p.vx)>1.6&&Math.floor(f/Math.PI)!==Math.floor(p.fase/Math.PI)){poeira(p.x+p.w/2-p.face*3,p.y+p.h,1,-p.face*.5);som('passo')}}
 p.olha=teclas.dn&&p.onGround&&Math.abs(p.vx)<.2?Math.min(50,p.olha+1):Math.max(0,p.olha-4);
 if(!p.caixa)golpeia(curando);
 if(toques.u&&!toques.a&&!p.gr&&!p.caixa&&(p.onGround||p.nada&&perto())&&p.atk<=0)interage();
 apanhaPremio();
 // a tampa de um poço levanta quando ele empurra por baixo
 for(const q of[tampas.s,tampas.c])if(!q.aberta&&p.vy<0&&p.y<q.y+6&&p.y+p.h>q.y&&Math.abs(p.x+p.w/2-q.x)<24){q.aberta=true;q.t=1;tremor=7;som('tampa');poeira(p.x+p.w/2,q.y,12,0);msg(q.sala==='s'?'A tampa levantou! Agora a cacimba é um atalho para o Terreiro.':'A tampa levantou! A toca da cascavel agora dá direto na cacimba.',320)}
 if(p.onGround&&!p.plat&&!fundaEm(p)){ // o fundo da água nunca é lugar seguro
  const r=Math.floor((p.y+p.h+1)/T);let ok=true;for(let tx=Math.floor((p.x-12)/T);tx<=Math.floor((p.x+p.w+12)/T);tx++)if(bloco(tx,r-1)==='^'||bloco(tx,r)==='^'||bloco(tx,r)==='T')ok=false;
  const sx=p.x+p.w/2-5,sy=p.y+p.h-20; // vale para um calango em pé: na fresta, só se der para abrir ali
  if(ok&&!rasaEm(p)&&!perigoAqui(p)&&(!p.caixa||cabe(sx,sy)))p.safe={x:sx,y:sy};
 }
 if(espinheiro(p))return espetou();
 if(p.chega>0)p.chega--;
 if(p.caixa&&estado==='jogo'){if(!(p.chega>0))aparaNaCaixa();return dicasDoCaminho()}
 if(p.inv<=0&&!(p.chega>0)&&!(p.graca>0)){
  for(const e of bichos)if(e.vivo&&fere(e)&&(bate(p,e)||(e.ferrao&&bate(p,e.ferrao)))){if(e.t==='car'){e.modo='sobe';e.mt=0}machuca(e.x+e.w/2);return}
  if(perigoFera().some(b=>bate(p,b))){machuca(fera.x+fera.w/2);return}
  for(const q of tralhas)if(q.fere&&!q.meu&&bate(p,q)){q.pegou=1;machuca(q.x+q.w/2-(q.vx||0)*4);return}
  const h=perigoAqui(p);if(h){machuca(h.x+h.w/2);return}
 }
 dicasDoCaminho();lembraDoGole();
}
/* bicho que machuca só de encostar: o que dorme, o que está escondido e o que é manso não. Nem quem recua do guizo, enquanto ele bebe */
const fere=e=>e.modo!=='dorme'&&e.modo!=='fundo'&&!e.manso&&!e.calmo&&!(p.guizo&&p.goleT>0);
/* ===== o golpe =====
   três golpes certos seguidos, sem apanhar, acendem o palito: aí ele dói mais e deixa rastro de fogo */
function golpeia(curando){
 const livre=!curando&&p.magiaT<=8;
 if(p.riscada&&!p.gr){if(teclas.a){p.carga++;if(p.carga===40){som('pronta');faisca(p.x+5+p.face*12,p.y+8,10,['#fff1c1','#ffb03a'],1.6)}}else{if(p.carga>=40&&livre){p.golpeDir='r';p.atk=durGolpe()+2;p.pesa=0;p.cd=22;p.hit.clear();p.estoca=5;p.vx=p.face*3.6;som('riscada')}p.carga=0}}
 if(p.bufA>0&&p.cd<=0&&livre&&levaBomba()){p.bufA=0;p.cd=18;jogaBomba()}
 if(p.bufA>0&&p.cd<=0&&livre){p.bufA=0;p.golpeDir=teclas.u&&p.gr!=='t'?'u':(teclas.dn&&!p.onGround?'d':'s');p.atk=durGolpe();p.pesa=forca().preparo||0;p.cd=forca().ritmo;p.golpeB=!p.golpeB;p.hit.clear();if(!p.pesa)som(p.aceso?'golpeFogo':'golpe')}
 if(p.cd>0)p.cd--;
 if(p.atk<=0){p.pesa=0;return}
 if(p.pesa>0){if(!--p.pesa)som(p.aceso?'golpeFogo':'golpe');return} // arma pesada: o braço sobe, e só depois o golpe sai
 p.atk--;if(p.atk<durGolpe()*.42)return; // vale enquanto o risco está aceso na tela
 const g=caixaGolpe(),de=p.golpeDir,recua=(v,n)=>{if(de==='s'&&!p.gr){p.vx=-p.face*(tem('grilo')?v*.3:v);p.knock=n;p.estoca=0}};
 // rebate o que vier voando
 for(const q of tralhas)if(q.rebate&&!q.meu&&q.fere&&pega(g,q)){q.meu=1;q.vida=90;q.vx=de==='u'||de==='d'?q.vx*.3:p.face*Math.max(5,Math.abs(q.vx)*1.5);q.vy=de==='u'?-5.4:de==='d'?5.4:-.5;q.g=(q.g||0)*.4;som('rebate');congela=3;faisca(q.x+q.w/2,q.y+q.h/2,10,['#fff8dc','#ffc93c'],2.6);if(de==='d')quica()}
 for(const e of bichos)if(e.vivo&&alcanca(e)&&!p.hit.has(e)){
  if(tocaEm(g,e)){p.hit.add(e);const duro=acerta(e);if(duro){recua(3.2,7);if(de==='d')quica();continue}acertou();if(de==='d')quica();else recua(1.8,3)}
  // arma com arma: os dois recuam e ninguém se machuca
  else if(e.ferrao&&pega(g,e.ferrao)){p.hit.add(e);e.ferrao=null;e.modo='cansa';e.mt=0;e.kx=p.face*2.4;p.inv=Math.max(p.inv,14);som('tinido');congela=4;faisca(p.x+5+p.face*18,p.y+8,12,['#ffffff','#ffe08a'],3);recua(2.8,6)}
 }
 if(fera&&!p.hit.has(fera)){const b=tocaFera(g),c=!b&&!p.hit.has('casca')&&cascaFera(g);
  if(b){p.hit.add(fera);const duro=acertaFera(undefined,undefined,b);if(!duro)acertou();if(de==='d')quica();else recua(duro?3.4:1.8,duro?8:3)}
  else if(c){p.hit.add('casca');bateNaCasca(c);if(de==='d')quica();else recua(2.4,5)}}
 if(de==='d'&&espinheiro({x:p.x+p.w/2-14,y:p.y+16,w:28,h:g.y+g.h-p.y-16})){faisca(p.x+p.w/2,p.y+p.h+12,6,['#f6e3bd','#e2402c'],1.4);quica()}
 bateEmCoisa(g);
}
/* golpe que pegou em cheio conta para acender o palito. Com Brasa Dormida, a cada três com ele aceso volta um fogo */
function acendePalito(){const n=tem('palha')?2:3;p.certos=Math.max(p.certos,n);if(!p.aceso)som('acende');p.aceso=tem('palha')?420:270}
function acertou(){
 if(p.aceso>0&&tem('dormida')&&++p.dorme>=3){p.dorme=0;devolveFogo()}
 p.certos++;if(p.aceso>0||p.certos>=(tem('palha')?2:3)){if(!p.aceso)umaVez('aceso','Três golpes certos seguidos: o palito acendeu! Enquanto queima, dói mais.');acendePalito()}
}

/* devolve true quando o bicho aparou o golpe */
function acerta(e,dano,lado,mudo){
 const D=MOB[e.t],a=dano??danoGolpe(),de=lado===undefined?p.golpeDir:'s',kd=de==='u'?0:lado??p.face,cx=e.x+e.w/2,cy=e.y+e.h/2,forte=a>=2.4;
 if(D?.guarda?.(e,de,kd)){e.brilho=2;som('tinido');congela=Math.max(congela,3);estalo(cx-kd*e.w*.45,cy,.6,'#e8eef0',.8);faisca(cx-kd*e.w*.4,cy,8,['#efe6da','#b9aa98','#8d8078'],2.4);D.aparou?.(e,kd);return true}
 e.hp-=a;e.brilho=9;if(!mudo){congela=Math.max(congela,forte?4:3);tremor=Math.max(tremor,forte?5:2.5);som(p.aceso>0?'pegaFogo':'pega')}
 if(e.t==='esc')e.kx=kd*3.5;else if(e.t==='gal'){e.vx=kd*2.6;e.vy=-2.6;e.onGround=false;e.modo='cansa';e.mt=8}else if(e.t==='tra'){e.vx=kd*1.6;e.vy=-2.4}
 else if(D){if(D.apanha)D.apanha(e,kd,de);else{e.kx=kd*(D.peso||3);if(!D.chao)e.vy=de==='u'?-2.4:de==='d'?2.6:e.vy}}
 else{e.vx=kd*3.2;e.vy=de==='u'?-3:de==='d'?3:-1.5;e.modo=e.t==='mor'?'voa':'sobe';e.mt=0;e.tonto=22}
 faisca(cx,cy,9,p.aceso>0?['#fff3c4','#ffb03a','#ff5a1a']:['#fff3c4','#ffc93c','#ff8a2a'],3);
 if(!mudo)estalo(mistura(cx,p.x+p.w/2,de==='s'?.25:0),cy,forte?1.35:.85,p.aceso>0?'#ffd08a':'#fff6d8',de==='s'?(p.golpeB?.5:-.5):1.57);
 if(e.hp<=0)morre(e,kd);return false;
}
/* onde o corpo vai parar, para quem sair da sala antes de ele cair */
function ondeCai(e){const x=e.x+e.w/2;let y=e.y+e.h/2;for(let i=0;i<4&&firme(Math.floor(x/T),Math.floor(y/T));i++)y+=T;y=pisoAbaixo(x,y,60);return y<(cur.y+cur.h)*T?{y:y-e.h}:{corpo:false}}
function morre(e,kd=p.face){
 const D=MOB[e.t];e.vivo=false;congela=Math.max(congela,5);som('morre');const c={...e,vx:(kd||p.face)*2.6,vy:-4.2,gira:0,vida:46,corpo:!SEM_CORPO.has(e.t)&&!(e.t==='rab'&&e.k>=1)&&!e.chamado};caidos.push(c);if(!e.chamado)derrotados.set(e.ix,{...c,...ondeCai(c)});matou[e.t]=(matou[e.t]||0)+1;
 for(let i=0,n=e.n*(tem('cabracega')?2:1);i<n;i++)moedas.push({x:e.x+e.w/2,y:e.y,w:5,h:5,vx:(Math.random()-.5)*3,vy:-2-Math.random()*2.4,t:i*3,onGround:false});
 faisca(e.x+e.w/2,e.y+e.h/2,16,D?.cores||{esc:['#e9c35a','#5a3a1c'],tra:['#8fb0a8','#dff0ea']}[e.t]||['#3a2418','#efe6d2'],2.8);if(e.t==='gal'||D?.barro)cacos(e.x+e.w/2,e.y+e.h/2,16,2.6);D?.morre?.(e);
}
function andaBichos(){
 const px=p.x+p.w/2,py=p.y+p.h/2,vale=estado==='jogo'&&!p.rest&&!(p.chega>0)&&!naNuvem(),x0=cur.x*T+4,x1=(cur.x+cur.w)*T-4;
 for(const e of bichos){
  if(!e.vivo)continue;if(e.brilho>0)e.brilho--;e.ft++;e.mt++;e.ferrao=null;
  const cx=e.x+e.w/2,cy=e.y+e.h/2,dx=px-cx,dy=py-cy;
  if(MOB[e.t]){MOB[e.t].anda(e,{cx,cy,dx,dy,vale:vale&&p.inv<=0,vivo:vale,d:Math.hypot(dx,dy)})}
  else if(e.t==='esc'){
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
  if(e.sumiu){e.vivo=false;continue}
  if(e.x<x0){e.x=x0;e.vx=Math.abs(e.vx)}if(e.x+e.w>x1){e.x=x1-e.w;e.vx=-Math.abs(e.vx)}
 }
 if(nascendo.length)bichos.push(...nascendo.splice(0));
 for(const e of caidos){
  if(e.deitou){e.gira*=.7;e.frio=Math.min(1,e.frio+.05);continue}
  const x=e.x;e.vy=Math.min(e.vy+.4,9);e.x+=e.vx;e.y+=e.vy;e.gira+=e.vx*.09;if(!e.corpo){e.vida--;continue}
  const q=derrotados.get(e.ix),dentro=(x,y)=>firme(Math.floor(x/T),Math.floor(y/T));let cx=e.x+e.w/2;
  if(e.vy<0&&dentro(cx,e.y+1)){e.y-=e.vy;e.vy=0}
  if(dentro(cx,e.y+e.h/2)){e.x=x;e.vx*=-.3;cx=x+e.w/2}
  if(e.y>(cur.y+cur.h)*T){e.vida=0;if(q)q.corpo=false;continue}
  const pe=e.y+e.h-e.vy-2,y=e.vy>0&&!dentro(cx,pe)?pisoAbaixo(cx,pe,3):1e6;if(e.y+e.h<y)continue;e.y=y-e.h;
  if(!e.quicou){e.quicou=1;e.vy=-2;e.vx*=.45;poeira(cx,y,4,0)}else{e.deitou=1;e.frio=0;e.vx=e.vy=0;e.gira=Math.atan2(Math.sin(e.gira),Math.cos(e.gira));if(q){q.x=e.x;q.y=e.y;q.corpo=true}}
 }
 caidos=caidos.filter(e=>e.vida>0);
}
function andaTostoes(){
 for(const c of moedas){
  c.t++;const dx=p.x+p.w/2-c.x-2,dy=p.y+10-c.y;
  // perto, elas correm para a mão dele; depois de um instante vêm de onde estiverem, até do meio do espinheiro
  if(c.t>(tem('ima')?10:28)&&estado==='jogo'&&(c.t>(tem('ima')?16:75)||Math.hypot(dx,dy)<54)){c.x+=dx*.18;c.y+=dy*.18}else{const v=c.vy;mover(c,.3,5);if(c.onGround){c.vx*=.85;if(v>1.6)c.vy=-v*.42}}
  if(estado==='jogo'&&c.t>12&&bate(c,p)){c.fim=1;p.money++;faisca(c.x+2,c.y+2,4,['#ffc93c','#fff2b0'],1.2)}
 }
 moedas=moedas.filter(c=>!c.fim);
 if(estado==='jogo')for(const o of ouro)if(!o.got&&o.sala===cur.id&&bate(tem('ima')?{x:p.x-34,y:p.y-24,w:78,h:68}:p,o)){o.got=1;ouroPego.add(o.id);p.money+=VALE_OURO;faisca(o.x+3,o.y+3,7,['#ffc93c','#fff2b0'],1.6)}
 if(cauda){
  cauda.t++;mover(cauda,.3,5);cauda.vx*=.9;
  if(estado==='jogo'&&bate(p,{x:cauda.x-3,y:cauda.y-10,w:20,h:16})){
   p.money+=cauda.money;p.hasTail=true;msg(cauda.money?`Pegou a cauda de volta: +${cauda.money} tostões.`:'Pegou a cauda de volta!');
   faisca(cauda.x+7,cauda.y,22,['#28b4c8','#ffc93c','#fff2b0'],3);cauda=null;
  }
 }
}
/* quem sobe por um buraco ganha um impulso e sai inteiro do outro lado, sem ficar preso na beira */
function salta(){p.vy=-7.6;p.noCut=true}
/* saiu pela borda da sala? Acha a porta e aparece na porta do outro lado, na mesma altura em que estava */
function atravessa(){
 const cx=p.x+p.w/2,cy=p.y+p.h/2,x0=cur.x*T,y0=cur.y*T,x1=x0+cur.w*T,y1=y0+cur.h*T,lado=cx<x0?'e':cx>=x1?'d':cy<y0?'c':cy>=y1?'b':'';
 if(!lado)return false;
 const deLado=lado==='e'||lado==='d',u=deLado?cy/T-cur.y:cx/T-cur.x;let q=null,m=1e9;
 for(const o of Object.values(cur.portas))if(o.lado===lado&&o.para){const d=Math.max(0,o.a-u,u-o.a-o.n);if(d<m){m=d;q=o}}
 if(!q){p.x=trava(p.x,x0-p.w/2,x1-p.w/2-.01);p.y=trava(p.y,y0-p.h/2,y1-p.h/2-.01);if(lado==='b'){p.x=p.safe.x;p.y=p.safe.y;p.vy=0}return false}
 const r=SALA[q.para.sala],o=q.para.porta,sobe=lado==='c'&&(p.vy<0||!!p.gr);let x,y;if(lado!=='e'&&lado!=='d'||p.gr!=='t')zeraPose();
 if(deLado){y=r.y*T+Math.min(o.piso,1e6)-(y0+q.piso-(p.y+p.h))-p.h;y=p.gr==='t'?(r.y+o.a)*T:trava(y,(r.y+o.a)*T,r.y*T+o.piso-p.h);x=lado==='d'?r.x*T+(cx-x1)-p.w/2:(r.x+r.w)*T-(x0-cx)-p.w/2-.01}
 else{x=(r.x+o.a+trava((cx/T-cur.x-q.a)/q.n,0,1)*o.n)*T-p.w/2;x=trava(x,(r.x+o.a)*T,(r.x+o.a+o.n)*T-p.w);y=lado==='b'?r.y*T+(cy-y1)-p.h/2:(r.y+r.h)*T-(y0-cy)-p.h/2-.01}
 p.x=p.px=x;p.y=p.py=y;p.nada=q.nada=false;vis.rastro=[];faiscas.length=0;p.safe={x,y};if(deLado){const sx=trava(x+(lado==='d'?14:-14),r.x*T+4,(r.x+r.w)*T-14),sy=r.y*T+o.piso-20;p.safe={x:cabe(sx,sy-.5)?sx:x,y:sy}}
 entraSala(r);p.chega=48;if(sobe)salta();return true;
}
/* um passo do jogo: 60 por segundo, sempre */
function passo(){
 if(estado==='filme'){quadro++;passoFilme();return}
 if(estado==='titulo'||pausado||estado==='espera'){limpaToques();if(estado==='titulo'){quadro++;p.t++;andaClima()}return}
 quadro++;
 if(congela>0){congela--;andaFaiscas();return}
 for(const e of[p,...bichos,...moedas,...tralhas,...tiros,cauda,fera])if(e){e.px=e.x;e.py=e.y}
 camAX=camX;camAY=camY;
 if(estado==='foge'){
  fugaT++;p.face=fugaDir;p.vx=fugaDir*4.2;p.t++;p.fase+=.62;mover(p,.45,7.5);if(p.wall&&p.onGround)p.vy=-7;
  if(fugaT%6===0&&p.onGround)poeira(p.x+p.w/2,p.y+p.h,2,-fugaDir);
  if(fugaT>66)escuro=Math.min(1,(fugaT-66)/30);if(fugaT>100)volta();
 }else if(estado==='pega'){
  pegaT++;p.t++;mover(p,.45,7.5);if(pegaT%5===0)brasa(p.x+5+(Math.random()-.5)*26,p.y-20+(Math.random()-.5)*20,0,-.4);
  if(pegaT>=110){estado='jogo';msg(pegaDiz,460);const f=depoisDoPremio;depoisDoPremio=null;f&&f()}
 }else if(estado==='cena'){p.t++;p.vx*=.7;if(p.inv>0)p.inv--;mover(p,.45,7.5);if(fera)p.face=fera.x+fera.w/2>p.x+p.w/2?1:-1
 }else if(estado==='apaga')andaApaga();
 else if(estado==='saco')andaSaco();
 else if(estado==='fala'){p.t++;p.vx=0;if(toques.u||toques.a||toques.j)avancaFala()}
 else if(estado==='viagem')andaCarona();
 else{jogado++;andaFase();andaFolia();andaCalango();andaTiros();andaLendas();andaPromessa();if(escuro>0)escuro=Math.max(0,escuro-.045)}
 if(estado==='filme')return;
 if(estado!=='foge'&&estado!=='viagem'&&estado!=='apaga'&&estado!=='saco')atravessa();
 for(const q of[tampas.s,tampas.c])if(q.t>0&&q.t<60)q.t++;
 andaPortao();andaDescida();andaBichos();andaFera();andaTralhas();andaTostoes();andaFaiscas();andaClima();segue(.12);
 tremor=tremor>.3?tremor*.85:0;limpaToques();
}
const limpaToques=()=>{for(const k in toques)delete toques[k]};
let camX=0,camY=0,camAX=0,camAY=0,camVX=0,camVY=0,camRY=0;
function segue(k){
 const x0=cur.x*T,x1=Math.max(x0,(cur.x+cur.w)*T-VW),y0=cur.y*T,y1=Math.max(y0,(cur.y+cur.h)*T-VH);
 p.frente=k===1?p.face*24:mistura(p.frente,p.face*(Math.abs(p.vx)>1.4?40:24),.05);
 if(k===1||p.onGround||p.gr||p.nada)camRY=p.y;else if(p.y>camRY+20)camRY=p.y-20;else if(p.y<camRY-52)camRY=p.y+52;
 const alvo=estado==='foge'&&cauda&&fugaT<100?{x:cauda.x+7,y:cauda.y-14,f:0}:{x:p.x+p.w/2,y:camRY,f:p.frente};
 // na luta a câmera para no meio da arena, com os dois lados à vista
 const luta=lutando()||fera&&(fera.modo==='cai'||fera.modo==='volta');
 // arena maior que a tela: a câmera vai com ele, puxada um pouco para o lado (e para cima) de onde o chefe está
 let meio=ARENA?.meio,sobe=0;if(luta&&estado!=='foge'){const fx=fera.x+fera.w/2;if(ARENA.x1-ARENA.x0>VW-30)meio=trava(alvo.x+trava((fx-alvo.x)*.45,70-VW/2,VW/2-70),Math.min(ARENA.meio,ARENA.x0-20+VW/2),Math.max(ARENA.meio,ARENA.x1+20-VW/2));if(!ARENA.cam)sobe=trava((alvo.y-fera.y-fera.h/2-60)*.4,0,48)}
 const tx=trava((luta&&estado!=='foge'?meio:alvo.x+alvo.f)-VW/2,x0,x1),ty=trava(luta&&ARENA.cam?ARENA.cam:alvo.y-VH*.56-sobe+(p.olha>24?Math.min(1,(p.olha-24)/20)*62:0),y0,y1);
 if(k===1){camX=camAX=tx;camY=camAY=ty;camVX=camVY=0;return}
 const m=.13,n=p.vy>5?.2:.14;camVX+=(tx-camX)*m*m-camVX*m*2;camVY+=(ty-camY)*n*n-camVY*n*2;camX+=camVX;camY+=camVY;
}
