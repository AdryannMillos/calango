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
 const e=fera,d=e.def,n=lutas[d.id]=(lutas[d.id]||0)+1;e.modo='desperta';e.mt=0;e.cena=n===1;e.entrada=true;e.veio=p.x+p.w/2<ARENA.meio?-1:1;portaFechada=true;tremor=6;p.face=e.x+e.w/2>p.x+p.w/2?1:-1;
 for(const x of ARENA.portas)poeira(cur.x*T+x,cur.y*T+cur.chao[x],8,0);
 msgT=Math.min(msgT,24); // aviso nenhum fica na frente da luta
 if(e.cena){estado='cena';p.vx=0;p.atk=0;p.healT=0;p.dashT=0}
}
/* onde o golpe do calango acerta */
const caixaFera=()=>fera.def.caixa(fera);
const podeBater=()=>!!fera&&cur.id===fera.def.sala&&fera.plana<.5&&!fera.def.longe.has(fera.modo)&&!fera.entrada;
/* o que machuca nele neste instante */
function perigoFera(){
 const e=fera;if(!e||cur.id!==e.def.sala||e.plana>.5||e.def.mansa.has(e.modo)||e.def.quieta.has(e.modo)||e.entrada)return[];
 return e.def.perigo(e);
}
/* devolve se o golpe pegou no duro: aí tira pouquinho e empurra o calango para trás */
function acertaFera(){
 const e=fera,a=forca(),b=caixaFera(),cx=b.x+b.w/2,duro=!!e.def.duro?.has(e.modo);e.hp-=duro?.2:a.dano;e.brilho=duro?3:9;congela=a.dano>1?6:4;tremor=Math.max(tremor,a.dano>1?5:3);
 const gx=trava(p.x+p.w/2+(p.golpeDir==='s'?p.face*18:0),b.x+6,b.x+b.w-6),gy=trava(p.y+(p.golpeDir==='d'?24:p.golpeDir==='u'?-10:8),b.y+4,b.y+b.h-4);
 if(duro){faisca(gx,gy,7,['#efe6da','#b9aa98','#8d8078'],2.4);umaVez('duro-'+e.id,e.def.dizDuro)}
 else{faisca(gx,gy,9,['#fff3c4','#ffc93c','#ff8a2a'],3);e.def.lasca(gx,gy,7,1.6)}
 if(e.hp<=0){vence();return duro}
 e.def.apanha?.(e);
 // metade da vida: muda o jeito de lutar
 if(!e.dois&&e.hp<=e.max/2){e.dois=true;e.def.metade(e,cx)}
 return duro;
}
function vence(){
 const e=fera,b=caixaFera(),cx=b.x+b.w/2;vencidas.add(e.id);e.hp=0;e.modo='cai';e.mt=0;e.vx=0;congela=16;tremor=12;msgT=1;for(const q of tralhas)q.fim=1;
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
  q.t++;if(q.pegou&&q.k!=='onda'&&q.k!=='poca'){q.fim=1;if(q.k==='pote')cacos(q.x+7,q.y+7,12,2.2)}
  if(q.espera>0){q.t=0;if(--q.espera%4===0)poeira(q.x+q.w/2,q.y+q.h,2,0);if(!q.espera)q.fere=1;continue}
  if(q.k==='onda'){q.x+=q.vx;const y=chaoEm(q.x+q.w/2,q.y);if(y<1e5)q.y=y-q.h;if(q.t%4===0)poeira(q.x+q.w/2,q.y+q.h,2,-Math.sign(q.vx));if(q.x<ARENA.x0+2||q.x+q.w>ARENA.x1-2||q.t>150)q.fim=1}
  else if(q.k==='pote'){if(q.t<q.avisa){if(q.t%6===0)poeira(q.x+q.w/2,q.y+q.h,1,0)}else{q.fere=1;q.vy=Math.min(q.vy+.32,6.4);q.y+=q.vy;if(q.y+q.h>=chaoEm(q.x+q.w/2,q.y)-1){q.fim=1;tremor=Math.max(tremor,3);cacos(q.x+q.w/2,q.y+q.h-4,14,2.4);poeira(q.x+q.w/2,q.y+q.h,5,0)}}}
  else if(q.k==='pena'){if(q.presa){if(--q.presa<=0)q.fim=1}else{q.x+=q.vx;q.y+=q.vy;if(q.y+q.h>=chaoEm(q.x+q.w/2,q.y)-1){q.fere=0;q.presa=46}else if(q.x<ARENA.x0-30||q.x>ARENA.x1+30)q.fim=1}}
  else if(q.k==='gota'){q.vy+=.2;q.x+=q.vx;q.y+=q.vy;if(q.y+q.h>=chaoEm(q.x+q.w/2,q.y)-1){q.fim=1;respinga(q.x+q.w/2,q.y+q.h,6,'#b8e05a');tralhas.push({k:'poca',x:q.x+q.w/2-13,y:chaoEm(q.x+q.w/2,q.y)-5,w:26,h:5,vx:0,vy:0,t:0,fere:1})}}
  else if(q.k==='poca'){if(q.t>96)q.fere=0;if(q.t>120)q.fim=1}
 }
 tralhas=tralhas.filter(q=>!q.fim);
}
/* perdeu para um chefe: as passagens se abrem, e a cauda dele vai parar do lado de fora, por onde ele entrou */
function fogeDaFera(){if(!lutando())return 0;const e=fera;portaFechada=false;e.modo='vence';e.mt=0;e.vx=0;e.plana=0;levaCauda={d:e.def,lado:e.veio};return e.veio}
function devolveCauda(){if(!levaCauda)return;const{d,lado}=levaCauda;levaCauda=null;if(!cauda)return;const q=lado<0?d.fora[0]:d.fora[1];cauda.x=q.x-7;cauda.y=q.y-8;cauda.vx=0;cauda.vy=0;const dica=d.dicas[(lutas[d.id]||1)-1];msg(dica?'A tua cauda ficou do lado de fora da arena. '+dica:d.nome+' jogou a tua cauda pra fora. Dá para pegar antes de lutar de novo.',520)}
