// cada golpe dos chefes dá para desviar? para cada situação, procura uma saída simples e mede a folga dela em quadros.
// uso: golpes.mjs chefe [golpe,golpe] [reflexo]
import {regras} from './regras.mjs';
const testa=regras(`
 const lig=s=>{for(const k of['l','r','u','dn','j','a','dash','h','f'])teclas[k]=0;for(const k of s)teclas[k]=1};
 cauda=null;arma='fosforo';p=novoCalango();ouro=[];vistos.add('falsa');
 return function(o){
  const d=CHEFES[o.chefe];vencidas.clear();lutas[d.id]=2;cur=SALA[d.sala];p=Object.assign(novoCalango(),{gaveta:true,rest:false,inv:0});estado='jogo';entraSala(cur,true);escuro=0;congela=0;
  const px=ARENA.x0+o.px,chao=x=>cur.y*T+cur.chao[x-cur.x*T|0];p.x=px-5;p.y=chao(px)-20;p.onGround=true;moedas=[];tralhas=[];
  const e=fera;portaFechada=true;portaT=1;e.entrada=e.cena=false;e.dois=!!o.dois;e.hp=o.dois?e.max/2-1:e.max;e.espera=1e9;e.n=0;e.roteiro=[];
  const prep=new Function('e','o','A','T0','px','chao','p',o.prep);prep(e,o,ARENA,typeof TOCAS==='undefined'?[]:TOCAS,px,chao,p);
  let t=0;const pl=o.plano,h0=p.hp;
  for(;t<(o.dura||230);t++){
   const n=t-o.ini;let k=[];
   // passada a primeira reação, ele pula a onda que vem chegando
   if(n>24&&p.onGround&&tralhas.some(q=>q.k==='onda'&&!q.espera&&(p.x+5-q.x-8)*q.vx>0&&Math.abs(p.x+5-q.x-8)<34)){toques.j=1}
   if(n>24&&p.vy<0)k.push('j');
   if(n>=0){if(pl.d)k.push(pl.d);
    if(pl.pula){if(n===0)toques.j=1;if(n<14)k.push('j')}
    if(pl.dash&&n===(pl.pula?6:0))toques.dash=1;
    if(pl.para&&n>pl.para)k=k.filter(x=>x!==pl.d)}
   lig(k);if(o.semPote)tralhas=tralhas.filter(q=>q.k!=='pote');passo();
   if(o.fim.includes(e.modo))e.mt=2; // o golpe acabou: ele espera, para medir só este golpe
   if(p.hp<h0)return{ok:false,t,modo:e.modo};
   if(o.fim.includes(e.modo)&&!tralhas.length&&t>o.ini+30&&t>12)break;
  }
  return{ok:true,t};
 }`)();
const planos={'correr para longe':{d:-1},'correr para o lado dele':{d:1},'andar um pouco para longe':{d:-1,para:14},'andar um pouco para perto':{d:1,para:14},'pular parado':{pula:1},'pular para longe':{d:-1,pula:1},'pular para o lado dele':{d:1,pula:1},'na caixa, para longe':{d:-1,dash:1},'na caixa, para o lado dele':{d:1,dash:1},'pula e fecha a caixa por cima dele':{d:1,pula:1,dash:1},'pula e fecha a caixa para longe':{d:-1,pula:1,dash:1}};
const chaoCom="e.x=px+o.lado*o.d-e.w/2;e.y=chao(px+o.lado*o.d)-e.h;e.onGround=true;e.dir=-o.lado;e.mt=0;";
const ar="e.x=px+o.lado*o.d-e.w/2;e.y=A.chao-116-e.h/2;e.dir=-o.lado;e.mt=0;";
const G={
 boi:{
  marrada:{semPote:1,ds:[62,80,110,150,200,250],fimIni:120,prep:chaoCom+"e.modo='raspa';e.mt=1;e.sorte=.9;",fim:['preso','solta','ronda'],dois:[0,1]},
  marradaVolta:{semPote:1,ds:[80,120,160],fimIni:120,prep:chaoCom+"e.modo='raspa';e.volta1=true;",fim:['preso','solta','ronda'],dois:[1]},
  chifrada:{semPote:1,ds:[30,38,46,54],fimIni:42,prep:chaoCom+"e.modo='chifra';",fim:['cansa','ronda'],dois:[0,1]},
  pisao:{semPote:1,ds:[34,44,56,70,90,120,160,220],fimIni:90,prep:chaoCom+"e.modo='empina';",fim:['cansa','ronda'],dois:[0,1]}},

 rei:{
  mergulho:{ds:[0,40,80],fimIni:70,prep:ar+"e.modo='mira';",fim:['cravado'],dois:[0,1]},
  rasante:{ds:[0,60],fimIni:190,dura:300,prep:ar+"e.modo='lado';e.dois=false;",fim:['sobe','paira'],dois:[0]},
  rasanteDaVolta:{ds:[0],fimIni:110,dura:260,prep:"e.canto=o.lado;e.dir=-o.lado;e.x=A.meio+o.lado*158-e.w/2;e.y=A.chao-96-e.h/2;e.seguida=true;e.modo='plana';e.mt=0;",fim:['sobe','paira'],dois:[1]},
  leque:{ds:[60,100,140],fimIni:120,dura:260,prep:ar+"e.modo='leque';",fim:['paira'],dois:[0,1]}},
 cobra:{
  bote:{tocas:[0,1,2],fimIni:86,prep:"e.toca=o.toca;e.golpe='bote';e.modo='treme';e.mt=0;e.x=T0[o.toca].x-13;e.y=T0[o.toca].y;",fim:['estirada','desce'],dois:[0,1]},
  boteEmendado:{tocas:[0,1,2],fimIni:70,prep:"e.toca=o.toca;e.golpe='bote';e.emenda=true;e.modo='treme';e.mt=0;e.x=T0[o.toca].x-13;e.y=T0[o.toca].y;",fim:['estirada','desce'],dois:[1]},
  botePilar:{tocas:[3,4],fimIni:86,prep:"e.toca=o.toca;e.golpe='bote';e.modo='treme';e.mt=0;e.x=T0[o.toca].x-13;e.y=T0[o.toca].y;",fim:['estirada','desce'],dois:[0,1]},
  cuspe:{tocas:[0,1,2],longe:66,fimIni:190,dura:340,prep:"e.toca=o.toca;e.golpe='cuspe';e.modo='treme';e.mt=0;e.x=T0[o.toca].x-13;e.y=T0[o.toca].y;",fim:['desce','some'],dois:[0,1]}}
};
const [,,chefe,quais,ref]=process.argv,REF=+ref||15,L=352,PX=[8,30,60,110,176,242,292,322,344];
const T0X=[48,176,304,0,352];
for(const nome of(quais&&quais!=='todos'?quais.split(','):Object.keys(G[chefe]))){
 const g=G[chefe][nome],pior=[],quem={};let n=0,parado=0;
 const casos=[];for(const dois of g.dois)for(const px of PX){if(g.tocas){for(const toca of g.tocas){const d=Math.abs(T0X[toca]-px);if(g.longe?d<g.longe:toca>2?d<50||d>190:d<38||d>150)continue;casos.push({dois,px,toca,lado:T0X[toca]>px?1:-1,d})}}else for(const lado of[1,-1])for(const d of g.ds){const x=px+lado*d;if(chefe==='boi'&&(x<32||x>L-32))continue;if(chefe==='rei'&&nome!=='rasanteDaVolta'&&(x<20||x>L-20))continue;casos.push({dois,px,lado,d})}}
 for(const c of casos){n++;const base={chefe,...c,prep:g.prep,fim:g.fim,dura:g.dura,semPote:g.semPote};const s=testa({...base,plano:{},ini:0});if(s.ok)parado++;
  let melhor={j:0,nome:'—'};
  for(const nm in planos){const q=planos[nm],pl={...q,d:q.d?(q.d*c.lado>0?'r':'l'):0};let j=0,m=0,ate=0;for(let i=REF;i<=g.fimIni;i+=3){if(testa({...base,plano:pl,ini:i}).ok){j+=3;if(j>m){m=j;ate=i}}else j=0}(quem[nm]??=[]).push(m);if(m>melhor.j)melhor={j:m,nome:nm,ate}}
  if(!s.ok)pior.push({j:melhor.j,t:(c.dois?'2ª metade, ':'')+'calango em '+c.px+(c.toca!==undefined?', toca '+c.toca:', chefe a '+c.lado*c.d),p:melhor.nome});
 }
 pior.sort((a,b)=>a.j-b.j);const ruins=pior.filter(x=>x.j<12);
 console.log((ruins.length?'FALHA ':'ok    ')+chefe+' '+nome+': '+n+' situações; parado escapa de '+parado+'; folga da melhor saída: pior '+(pior[0]?.j??'-')+' quadros, mediana '+(pior[pior.length>>1]?.j??'-')+(ruins.length?' | apertadas ('+ruins.length+'): '+ruins.slice(0,8).map(x=>x.t+' → '+x.p+' '+x.j).join('; '):''));
 console.log('        saídas com folga ≥ 12 quadros: '+Object.entries(quem).map(([k,l])=>k+' '+Math.round(l.filter(x=>x>=12).length/l.length*100)+'%').join(', '));
}
process.exit(0);
