/* ---------- as lutas: o que vale para qualquer chefe. Cada um tem o seu arquivo (13c a 13f) e se inscreve em CHEFES ---------- */
/* a arena de um chefe: sala, primeiro e último bloco, e onde ficam as passagens que se fecham (em unidades da sala) */
const arenaDe=(id,a,b,mais={})=>({x0:(SALA[id].x+a)*T,x1:(SALA[id].x+b)*T,meio:(SALA[id].x+(a+b)/2)*T,...mais});
const CHEFES={},CHEFE_DA={}; // por nome e por sala
const inscreve=d=>{CHEFES[d.id]=d;CHEFE_DA[d.sala]=d};
const vencidas=new Set(),lutas={}; // quem já foi vencido e quantas vezes cada luta começou
let fera=null,ARENA=null,portaT=0,levaCauda=null,tralhas=[];
/* o chefe já vencido descansa na arena dele */
const emPaz=id=>vencidas.has(id)&&!!fera&&fera.id===id&&fera.modo==='calma';
const lutando=()=>!!fera&&cur.id===fera.def.sala&&!fera.def.quieta.has(fera.modo);

function novaFera(){
 const d=CHEFE_DA[cur.id],v=vencidas.has(d.id);ARENA=d.arena;tralhas=[];
 fera={def:d,id:d.id,vx:0,vy:0,dir:v?1:-1,hp:d.vida,max:d.vida,modo:v?'calma':d.espera,mt:0,ft:0,fase:.8,plana:0,brilho:0,onGround:false,wall:0,desce:99,ult:'',rep:0,n:0,dois:false,cena:false,entrada:false,espera:0,veio:-1,roteiro:[...d.roteiro],atinge:null,pose:null};
 Object.assign(fera,d.nova(v));
}
function comecaLuta(){
 const e=fera,d=e.def,n=lutas[d.id]=(lutas[d.id]||0)+1;e.modo='desperta';e.mt=0;e.cena=n===1;e.entrada=true;e.veio=p.x+p.w/2<ARENA.meio?-1:1;portaFechada=true;tremor=6;som('portao');p.face=e.x+e.w/2>p.x+p.w/2?1:-1;
 for(const x of ARENA.portas)poeira(cur.x*T+x,cur.y*T+cur.chao[x],8,0);
 msgT=Math.min(msgT,24); // aviso nenhum fica na frente da luta
 if(e.cena){zeraPose();estado='cena';p.vx=0;p.atk=0;p.goleT=0}
 p.bocaFoi=0;p.jejum=1;if(p.onGround)p.safe={x:p.x,y:p.y}; // a porteira pode ter se fechado em cima do último lugar seguro
}
/* o miolo do chefe: de onde saem faísca, moeda e tremor */
const caixaFera=()=>fera.def.caixa(fera);
/* ===== o corpo do chefe que apanha =====
   regra da casa: o que se vê, apanha. Cada caixa é [de trás, de cima, até a frente, até embaixo], contada do meio do pé dele olhando para a frente.
   Foram medidas no desenho, pose por pose ("_" vale para as poses que não estão na lista). Chefe de corpo mole traz a conta dele em corpoTodo */
const CORPO_DE={
 onca:{_:[[-26,-38,50,0],[22,-45,43,-38],[-55,-37,-26,-27],[-60,-50,-52,-33]]},
 boi:{_:[[-26,-48,54,2],[31,-63,53,-48],[-44,-32,-26,-12]],preso:[[-32,-49,50,2],[28,-67,52,-49],[-54,-32,-32,-14]],solta:[[-32,-49,50,2],[28,-64,51,-49],[-54,-32,-32,-14]]},
 rei:{_:[[-24,-39,31,-2],[-39,-31,36,-14],[-12,-2,2,10]],paira:[[-36,-40,30,2],[-35,2,-3,13]],mira:[[-36,-42,29,2],[-35,-58,14,-42],[-35,2,-3,14]],mergulha:[[-21,-36,34,-8],[-35,-38,-14,-29]],cravado:[[-23,-50,30,-15],[-39,-38,35,-26],[-8,-15,2,4]]},
 ursa:{_:[[-20,-69,23,2],[-22,-32,38,-13],[-8,-83,5,-69]],rola:[[-18,-36,18,3]]},
 tatu:{_:[[-20,-27,23,4],[16,-18,37,-6],[-35,-10,-20,1]],rola:[[-15,-30,15,4]],salto:[[-17,-29,17,3]],tonta:[[-25,-29,20,1],[-35,-22,25,-9]]},
 aranha:{_:[[-34,-34,27,-6],[-30,-41,-2,-34],[14,-20,38,-3],[-34,-8,-22,0],[-10,-6,10,6]]},
 cabra:{_:[[-24,-47,38,2],[-3,-61,21,-47],[36,-34,46,-20]]},
 bibi:{_:[[-14,-35,16,2],[14,-30,20,-17],[-30,-18,-14,-6]]},
 coronel:{_:[[-15,-75,17,3],[16,-63,39,-44],[-50,-13,-14,1]],garrucha:[[-15,-75,17,3],[16,-63,39,-22],[-50,-13,-14,1]]},
 rasga:{_:[[-35,-58,13,22],[-24,-49,21,-21]],rasante:[[-37,-62,12,24],[-24,-49,21,-20]],urra:[[-35,-78,12,22],[-24,-49,21,-21]],cansa:[[-33,-53,13,9],[12,-46,21,-21]]},
 quibungo:{_:[[-64,-92,58,2],[-44,-110,30,-92],[58,-86,82,-42]]},
 fulo:{_:[[-22,-42,11,2],[10,-38,15,-22],[-32,-28,-22,-8]],cansa:[[-22,-42,11,2],[10,-38,15,-22],[-37,-64,-22,-40]]},
 medo:{_:[[-11,-38,12,2],[-26,-20,-10,-6]]}
};
function corpoFera(){
 const e=fera,d=e.def;if(d.corpoTodo)return d.corpoTodo(e);const q=CORPO_DE[e.id];if(!q)return[caixaFera()];
 const k=e.k||1,cx=e.x+e.w/2,pe=e.y+e.h,teto=(e.teto||0)>.5; // no teto, de cabeça para baixo
 return(q[e.modo]||q._).map(([a,b,c,f])=>({x:cx+(e.dir<0?-c:a)*k,y:teto?pe-e.h-f*k:pe+b*k,w:(c-a)*k,h:(f-b)*k}));
}
const podeBater=()=>!!fera&&cur.id===fera.def.sala&&fera.plana<.5&&!fera.def.longe.has(fera.modo)&&!fera.entrada;
/* a coisa g (risco ou magia) pegou nele? Devolve o pedaço do corpo em que bateu */
const tocaFera=g=>podeBater()?corpoFera().find(b=>pega(g,b)):undefined;
/* o que aparece e não sente: chefe parado antes da luta ou ainda acordando, e as partes que o chefe diz em casca (cauda solta, corpo de fogo, guizo) */
function cascaFera(g){
 const e=fera;if(!e||cur.id!==e.def.sala||e.plana>=.5||['calma','cai','volta','vence'].includes(e.modo))return;
 return e.def.casca?.(e).find(b=>pega(g,b))||(e.entrada||e.modo===e.def.espera?corpoFera().find(b=>pega(g,b)):undefined);
}
/* o ponto do corpo b em que o risco encosta */
const ondeBateu=(b,x)=>{const mx=Math.min(6,b.w/2),my=Math.min(4,b.h/2);return[trava(x??p.x+p.w/2+(p.golpeDir==='s'?p.face*18:0),b.x+mx,b.x+b.w-mx),trava(p.y+(p.golpeDir==='d'?24:p.golpeDir==='u'?-10:8),b.y+my,b.y+b.h-my)]};
/* golpe que não dói, mas responde: tinido, faísca, e uma vez o jogo explica */
function bateNaCasca(b){
 const e=fera,[x,y]=ondeBateu(b),d=e.def;som(d.somCasca||'tinido');congela=Math.max(congela,2);estalo(x,y,.6,'#e8eef0',p.golpeB?.5:-.5);faisca(x,y,7,d.corCasca||['#efe6da','#b9aa98','#8d8078'],2.2);if(d.dizCasca&&!e.entrada&&e.modo!==d.espera)umaVez('casca-'+e.id,d.dizCasca);
}
/* o que machuca nele neste instante */
function perigoFera(){
 const e=fera;if(!e||cur.id!==e.def.sala||e.plana>.5||e.def.mansa.has(e.modo)||e.def.quieta.has(e.modo)||e.entrada)return[];
 return e.def.perigo(e);
}
/* devolve se o golpe pegou no duro: aí tira pouquinho e empurra o calango para trás */
function acertaFera(dano,deX,onde){
 const e=fera,a=dano??danoGolpe(),b=caixaFera(),cx=b.x+b.w/2,duro=!!e.def.duro?.has(e.modo)||!!e.def.apara?.(e,deX??p.x+p.w/2);e.hp-=duro?a*.15:a;e.brilho=duro?3:9;congela=Math.max(congela,a>=2.4?5:3);tremor=Math.max(tremor,a>=2.4?5:3);som(duro?'tinido':p.aceso>0?'pegaFogo':'pega');
 const[gx,gy]=ondeBateu(onde||b,deX);
 estalo(gx,gy,duro?.6:a>=2.4?1.6:1,duro?'#e8eef0':p.aceso>0?'#ffd08a':'#fff6d8',p.golpeB?.5:-.5);
 if(duro){faisca(gx,gy,7,['#efe6da','#b9aa98','#8d8078'],2.4);if(e.def.dizDuro)umaVez('duro-'+e.id,e.def.dizDuro)}
 else{faisca(gx,gy,9,['#fff3c4','#ffc93c','#ff8a2a'],3);e.def.lasca(gx,gy,7,1.6)}
 if(e.hp<=0){vence();return duro}
 e.def.apanha?.(e);
 // metade da vida: muda o jeito de lutar
 if(!e.dois&&e.hp<=e.max/2){e.dois=true;e.def.metade(e,cx)}
 return duro;
}
function vence(){
 const e=fera,b=caixaFera(),cx=b.x+b.w/2;vencidas.add(e.id);venceuEmJejum();som('vence');e.hp=0;e.modo='cai';e.mt=0;e.vx=0;e.plana=0;if(e.sumida)e.sumida=0;congela=16;tremor=12;msgT=1;abala(cx,b.y+b.h/2,1.6);for(const q of tralhas)q.fim=1;
 faisca(cx,b.y+b.h/2,26,['#fff3c4','#ffc93c','#ff8a2a'],4);e.def.lasca(cx,b.y+b.h/2,34,3);
 for(let i=0;i<e.def.tostoes;i++)moedas.push({x:cx,y:b.y+4,w:5,h:5,vx:(Math.random()-.5)*5.4,vy:-2.4-Math.random()*3.4,t:-i,onGround:false});
}
function andaFera(){
 portaT=trava(portaT+(portaFechada?.1:-.045),0,1);
 const e=fera;if(!e||cur.id!==e.def.sala)return;
 e.ft++;e.mt++;if(e.brilho>0)e.brilho--;e.atinge=null;
 // espera o calango chegar ao ponto certo, em pé no chão e fora da rede
 if(e.modo===e.def.espera){if(estado==='jogo'&&!p.rest&&e.def.perto(p.x+p.w/2))comecaLuta();return}
 e.def.anda(e);
}
/* o que os chefes jogam: onda no chão, pote, pena, veneno */
function andaTralhas(){
 for(const q of tralhas){
  q.t++;if(q.pegou&&q.k!=='onda'&&q.k!=='poca'){q.fim=1;if(q.k==='pote')cacos(q.x+7,q.y+7,12,2.2);if(q.k==='solto'&&!q.some)q.fim=0}
  if(q.espera>0){q.t=0;if(--q.espera%4===0)poeira(q.x+q.w/2,q.y+q.h,2,0);if(!q.espera)q.fere=1;continue}
  if(q.k==='onda'){q.x+=q.vx;const y=chaoEm(q.x+q.w/2,q.y);if(y<1e5)q.y=y-q.h;if(q.t%4===0)poeira(q.x+q.w/2,q.y+q.h,2,-Math.sign(q.vx));if(q.x<ARENA.x0+2||q.x+q.w>ARENA.x1-2||q.t>150)q.fim=1}
  else if(q.k==='pote'){if(q.t<q.avisa){if(q.t%6===0)poeira(q.x+q.w/2,q.y+q.h,1,0)}else{q.fere=1;q.vy=Math.min(q.vy+.32,6.4);q.y+=q.vy;if(q.y+q.h>=chaoEm(q.x+q.w/2,q.y)-1){q.fim=1;tremor=Math.max(tremor,3);cacos(q.x+q.w/2,q.y+q.h-4,14,2.4);poeira(q.x+q.w/2,q.y+q.h,5,0)}}}
  else if(q.k==='pena'){if(q.presa){if(--q.presa<=0)q.fim=1}else{q.x+=q.vx;q.y+=q.vy;if(q.y+q.h>=chaoEm(q.x+q.w/2,q.y)-1){q.fere=0;q.presa=46}else if(q.x<ARENA.x0-30||q.x>ARENA.x1+30)q.fim=1}}
  else if(q.k==='gota'){q.vy+=.2;q.x+=q.vx;q.y+=q.vy;if(q.y+q.h>=chaoEm(q.x+q.w/2,q.y)-1){q.fim=1;respinga(q.x+q.w/2,q.y+q.h,6,'#b8e05a');tralhas.push({k:'poca',x:q.x+q.w/2-13,y:chaoEm(q.x+q.w/2,q.y)-5,w:26,h:5,vx:0,vy:0,t:0,fere:1})}}
  else if(q.k==='poca'){if(q.t>96)q.fere=0;if(q.t>120)q.fim=1}
  else if(q.k==='solto')q.anda(q);
  else if(q.k==='bala'){
   if(!q.meu)q.passo?.(q);q.vy+=q.g;q.x+=q.vx;q.y+=q.vy;const cx=q.x+q.w/2,cy=q.y+q.h/2;
   if(q.meu){
    for(const e of bichos)if(e.vivo&&alcanca(e)&&tocaEm(q,e)){q.fim=1;acerta(e,1.6*AFIO[p.afio],Math.sign(q.vx)||1);break}
    const b=!q.fim&&tocaFera(q);if(b){q.fim=1;acertaFera(1.6*AFIO[p.afio],cx,b)}
   }
   if(!q.passa&&(firme(Math.floor(cx/T),Math.floor(cy/T))||chaoEm(cx,cy)<cy+3))q.fim=1;
   if(q.t>q.vida)q.fim=1;if(q.fim){estilhaca(q);q.cai?.(q)}
  }
  else if(q.k==='estrondo'&&q.t>q.vida)q.fim=1;
 }
 tralhas=tralhas.filter(q=>!q.fim);
}
/* a coisa jogada bateu: pedra vira caco, fruta respinga, bolha estala */
function estilhaca(q){const x=q.x+q.w/2,y=q.y+q.h/2,c={pedra:['#b9aa98','#8d8078'],fruta:['#e8b03a','#c9542a'],bolha:['#d8f4f4','#8fd0d8'],lanca:['#8e2f1c','#e8b35a'],fogo:['#ffb03a','#ff6a24']}[q.tipo]||['#efe6da','#b9aa98'];faisca(x,y,8,c,1.8);if(q.tipo==='fogo')poeira(x,y+4,2,0)}
/* perdeu para um chefe: as passagens se abrem, e a cauda dele vai parar do lado de fora, por onde ele entrou */
function fogeDaFera(){if(!lutando())return 0;const e=fera;portaFechada=false;e.modo='vence';e.mt=0;e.vx=0;e.plana=0;levaCauda={d:e.def,lado:e.veio};return e.veio}
function devolveCauda(){if(!levaCauda)return;const{d,lado}=levaCauda;levaCauda=null;if(!cauda)return;const q=lado<0?d.fora[0]:d.fora[1];cauda.x=q.x-7;cauda.y=q.y-8;cauda.vx=0;cauda.vy=0;const dica=d.dicas[(lutas[d.id]||1)-1];msg(d.id==='medo'?'A tua cauda ficou lá dentro dele, logo na entrada.':dica?'A tua cauda ficou do lado de fora da arena. '+dica:d.nome+' jogou a tua cauda pra fora. Dá para pegar antes de lutar de novo.',520)}
