// jogador automático: busca em largura com a física real
import {regras} from './regras.mjs';
const roda=regras(`
return function(o){
 const G=o.passo||8,MAX=o.max||260000,ok=new Set(o.salas);let fim=0;
 espetou=()=>{fim=1};machuca=()=>{fim=1};interage=()=>{};
 estado='jogo';bichos=[];garrasItem.got=true;tampaAberta=!!o.tampa;cur=SALA[o.salas[0]];p=novoCalango();p.garras=!!o.garras;
 const C=['x','y','vx','vy','face','onGround','plat','coyote','buf','dashT','dashOk','wallDir','wallT','wallLock','impT','noCut','desce','cd','atk','knock','pouso','liso','j'],NC=C.length,S=new Float64Array(MAX*NC),vista=new Map(),de=[],para=[];
 let n=0;const guarda=()=>{let k=n*NC;for(const c of C)S[k++]=+p[c]||0;return n++};
 const pega=i=>{let k=i*NC;for(const c of C)p[c]=S[k++];for(const c of['onGround','plat','dashOk','noCut','liso'])p[c]=!!p[c];p.golpeDir='d';p.inv=0;p.hp=5;p.rest=false;p.hit.clear();cur=salaEm(Math.floor((p.x+5)/T),Math.floor((p.y+10)/T))};
 const chave=()=>((((((p.x/G|0)*400+(p.y/G|0))*8+Math.round((p.vx+6.4)/2))*12+Math.round((p.vy+8)/1.5))*2+(p.onGround?1:0))*2+(p.dashOk?1:0))*4+(p.wallT>0?2:0)+(p.j?1:0);
 const saida=new Map(),pisou=new Set(),pego=new Set(),chegou=new Map();let tampa=0;
 const alvos=ouroOnde.map(([id,x,y],i)=>({n:id+' '+x+','+y,b:{x:SALA[id].x*T+x-3,y:SALA[id].y*T+y-3,w:6,h:6},id})).filter(a=>ok.has(a.id));
 if(ok.has('a'))alvos.push({n:'GARRAS',b:{x:garrasItem.x-9,y:garrasItem.y-14,w:18,h:32}});for(const r of redes)if(ok.has(r.sala))alvos.push({n:'REDE '+r.sala,b:{x:r.x-10,y:r.y-16,w:20,h:16},rede:1});
 for(const[id,x,y]of o.inicio){cur=SALA[id];Object.assign(p,novoCalango(),{garras:!!o.garras,x:cur.x*T+x-5,y:cur.y*T+(y===undefined?cur.chao[x]:y)-20,j:0});vista.set(chave(),n);guarda()}
 const espeto=()=>{for(let k=1;k<6;k++)for(const d of[-1,0,1])if(bloco(Math.floor((p.x+5)/T)+d,Math.floor((p.y+20)/T)+k-1)==='^')return true;return false};
 const ini=n;let rejeita=0;const volta=new Set();
 for(let i=0;i<n&&n<MAX-20;i++){
  pega(i);const acoes=[],jj=p.j;
  for(const d of[-1,0,1]){acoes.push([d,0,0,0]);acoes.push([d,1,0,0])}
  if(p.dashOk&&p.dashT<=0&&!o.semDash)acoes.push([-1,jj,1,0],[1,jj,1,0]);
  if(!p.onGround&&p.cd<=0&&espeto())acoes.push([-1,jj,0,1],[0,jj,0,1],[1,jj,0,1]);
  if(p.onGround&&p.plat)acoes.push([0,1,0,2]);
  for(const[d,j,ds,x]of acoes){
   pega(i);fim=0;
   for(let f=0;f<4&&!fim;f++){
    teclas.l=d<0;teclas.r=d>0;teclas.j=j;teclas.dn=x>0;teclas.u=0;teclas.h=0;for(const k in toques)delete toques[k];
    if(!f){if(j&&!p.j)toques.j=1;if(ds)toques.dash=1;if(x===1)toques.a=1}
    andaCalango();if(tampaAberta!==!!o.tampa){tampa=1;tampaAberta=!!o.tampa}
    const r=salaEm(Math.floor((p.x+5)/T),Math.floor((p.y+10)/T));if(!r){fim=2;break}
    if(r!==cur){if(!ok.has(r.id)){const k=cur.id+'>'+r.id;saida.set(k,(saida.get(k)||0)+1);volta.add(i);fim=3;break}{const sobe=subindoDe(r);cur=r;if(sobe)salta()}}
    for(const a of alvos)if(!pego.has(a.n)&&bate(p,a.b))pego.add(a.n);
   }
   p.j=j;if(fim===2){rejeita++;continue}if(fim)continue;
   if(p.onGround)pisou.add(cur.id+':'+Math.floor((p.x+5)/T-cur.x)+','+Math.floor((p.y+19)/T-cur.y));
   const k=chave();let q=vista.get(k);if(q===undefined){vista.set(k,q=guarda());if(n>=MAX-20)break}
   de.push(i);para.push(q);
  }
  for(const a of alvos)if(a.rede){pega(i);if(p.onGround&&bate(p,a.b))volta.add(i)}
  if(o.soSaida&&volta.size)break;
 }
 // de onde não dá mais para voltar a uma rede ou a uma porta
 const cab=new Int32Array(n).fill(-1),prox=new Int32Array(de.length);for(let e=0;e<de.length;e++){prox[e]=cab[para[e]];cab[para[e]]=e}
 const bom=new Uint8Array(n),pilha=[...volta];for(const i of pilha)bom[i]=1;while(pilha.length){const i=pilha.pop();for(let e=cab[i];e>=0;e=prox[e])if(!bom[de[e]]){bom[de[e]]=1;pilha.push(de[e])}}
 const presos=new Map(),exatos=new Map();for(let i=0;i<n;i++)if(!bom[i]){pega(i);if(p.onGround){const k=cur.id+':'+Math.floor((p.x+5)/T-cur.x)+','+Math.floor((p.y+19)/T-cur.y);presos.set(k,(presos.get(k)||0)+1);if(!exatos.has(k))exatos.set(k,[cur.id,p.x+5-cur.x*T,p.y+20-cur.y*T])}}
 return{nome:o.nome,estados:n,cheio:n>=MAX-20,saidas:[...saida.keys()],pegos:[...pego],faltou:alvos.map(a=>a.n).filter(x=>!pego.has(x)),tampaPorBaixo:!!tampa,lugaresPisados:pisou.size,foraDoMapa:rejeita,presos:[...presos].length,exatos:[...exatos.values()],achouSaida:volta.size>0};
}`)();
const casos={
 semGarras:{nome:'Terreiro+Lajedo+Lajedo alto SEM garras',salas:['s','l','a'],inicio:[['s',386]],max:420000},
 chamine:{nome:'Lajedo SEM garras, malha fina na chaminé',salas:['l'],inicio:[['l',120],['l',600]],passo:4,max:420000},
 lajedo:{nome:'Lajedo com garras, vindo da direita',salas:['l'],inicio:[['l',612]],garras:1},
 alto:{nome:'Lajedo alto com garras',salas:['a'],inicio:[['a',376,384]],garras:1},
 grutaCima:{nome:'Boca da gruta com garras, entrando por cima',salas:['g'],inicio:[['g',466,96]],garras:1},
 grutaBaixo:{nome:'Boca da gruta com garras, entrando por baixo',salas:['g'],inicio:[['g',466]],garras:1},
 salao:{nome:'Salão com garras, tampa fechada',salas:['p'],inicio:[['p',12]],garras:1},
 salaoSem:{nome:'Salão SEM garras, tampa fechada',salas:['p'],inicio:[['p',12]]},
 cacimbaDesce:{nome:'Tampa aberta: do Terreiro ao Salão',salas:['s','p'],inicio:[['s',386]],garras:1,tampa:1,max:420000},
 cacimbaSobe:{nome:'Tampa aberta: do Salão ao Terreiro',salas:['p','s'],inicio:[['p',12]],garras:1,tampa:1,max:420000}
};
Object.assign(casos,{
 tampaBaixo:{nome:'Tampa FECHADA, vindo do Salão',salas:['p','s'],inicio:[['p',12]],garras:1,max:420000},
 tampaCima:{nome:'Tampa FECHADA, vindo do Terreiro',salas:['s','p'],inicio:[['s',386]],garras:1,max:420000}
});
for(const k of process.argv.slice(2)){
 // um ponto só, com busca grande: ponto:caso:sala:x:y → acha uma rede ou uma porta?
 if(k.startsWith('ponto:')){const[,nome,id,x,y]=k.split(':'),t=Date.now(),q=roda({...casos[nome],inicio:[[id,+x,+y]],soSaida:1,passo:8,max:420000});console.log(nome,id,x,y,q.achouSaida?'SAI':q.cheio?'busca acabou sem resposta':'PRESO',q.estados+' estados',Date.now()-t+' ms');continue}
 const t=Date.now(),c=casos[k],r=roda(c);let presosDeVerdade=[],semResposta=[];
 for(const[id,x,y]of r.exatos){const q=roda({...c,inicio:[[id,x,y]],soSaida:1,passo:6,max:60000});if(!q.achouSaida)(q.cheio?semResposta:presosDeVerdade).push([id,x|0,y|0])}
 console.log(r.nome,'|',r.estados,'estados | saídas',r.saidas.join(' ')||'nenhuma','| faltou',r.faltou.join('; ')||'nada','| tampa levantou por baixo:',r.tampaPorBaixo,'| suspeitos',r.presos,'| presos de verdade',JSON.stringify(presosDeVerdade),'| sem resposta',JSON.stringify(semResposta),'|',Date.now()-t,'ms');
}
process.exit(0);
