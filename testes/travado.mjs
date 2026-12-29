// ninguém fica preso, em ordem nenhuma: para cada combinação dos poderes que mudam o jeito de andar, quais salas se alcançam e de que lugar delas não se sai.
// node travado.mjs [parte/de] [--t=8] [--porsala=3]   A pessoa pode pular um chefe e ir longe sem o poder dele: por isso testa todas as faltas, e não só a ordem boa.
// O "?" na frente de um lugar quer dizer que a busca ficou sem tempo, mesmo repetindo com prazo maior: quase sempre é computador ocupado. Rode uma parte de cada vez.
// Só valem as portas por onde ele consegue chegar com aquilo que tem. Cada combinação roda duas vezes: com tudo o que daria para ter, e só com os poderes de andar (parede rachada, candeia e assoalho ainda fechados).
import {mina} from './mina.mjs';import {novo} from './jogador.mjs';import os from 'node:os';
try{os.setPriority(os.constants.priority.PRIORITY_LOW)}catch{}
const J=novo(),args=process.argv.slice(2),[a,b]=(args.find(x=>!x.startsWith('--'))||'1/1').split('/').map(Number),opc=(k,d)=>+(args.find(x=>x.startsWith('--'+k+'='))||'='+d).split('=')[1],PORSALA=opc('porsala',3)*1000,PR=opc('t',8)*1000,FOLEGO=.85,M=mina(Math.max(2,Math.min(8,os.cpus().length>>1))),t0=Date.now();
const PODER=['busca','gaveta','chifre','cola','rojao','bomba','penas','cabaca','guizo','candeeiro','riscada'],ANDA=['gaveta','cola','penas','cabaca'],DA={'v3 npc':'busca'};
/* até onde dá para ir sem os poderes de "fora" */
async function alcance(fora){
 const S={s:[{x:386,y:J.SALA.s.chao[386]}]},ab=[],tem=new Set(),feito={},pego=new Set();
 for(;;){let mudou=true;
  while(mudou){const f0=Object.values(S).reduce((n,s)=>n+s.length,0)+ab.length*1000;
   await Promise.all(Object.keys(S).map(async id=>{const n=S[id].length,eu=[...tem].sort().join()+'|'+n+'|'+(J.SALA[id].obs.length?ab.length:0);if(feito[id]===eu||feito[id]==='tudo'+n)return;feito[id]=eu;
    const v=await M.pede({sala:id,entradas:S[id].slice(0,n),poderes:[...tem],abertas:ab,cedo:1,prazo:PORSALA,folego:FOLEGO,tampa:0});if(v.erro)return console.log(id,v.erro);
    for(const o of v.abertas)if(!ab.includes(o))ab.push(o);for(const q of v.pegos)pego.add(id+' '+q);if(!v.semSaida.length&&!v.faltou.length)feito[id]='tudo'+n;
    for(const o of v.saidas){const q=J.SALA[id].portas[o].para,z=S[q.sala]||(S[q.sala]=[]);if(!z.includes(q.porta.nome))z.push(q.porta.nome)}}));
   mudou=Object.values(S).reduce((n,s)=>n+s.length,0)+ab.length*1000!==f0}
  let novo_=0;for(const k of pego){const[sala,q]=k.split(' '),d=DA[sala+' '+q.split('@')[0]]||q;if(PODER.includes(d)&&!tem.has(d)&&!fora.includes(d)){tem.add(d);novo_=1}}
  if(!ab.includes('carrancas')&&[1,2,3].every(i=>[...pego].some(k=>k.endsWith(' carranca'+i)))){ab.push('carrancas');novo_=1}
  if(!novo_)return{salas:Object.keys(S),por:S,tem:[...tem],ab}}}
const sei=new Map(); // o que já se sabe de cada sala: a cabaça só importa onde tem água, e os outros só onde tem o que abrir
async function presos(salas,kit,abertas,por){const ruim=[];
 await Promise.all(salas.map(async id=>{const r=J.SALA[id],chave=id+' '+kit.filter(k=>ANDA.includes(k)&&(k!=='cabaca'||r.agua)||r.obs.length&&['busca','chifre','bomba'].includes(k)).sort().join()+' '+por[id].map(e=>e.x?'i':e).sort().join();if(sei.has(chave)){const v=sei.get(chave);if(v)ruim.push(v);return}sei.set(chave,'');const portas=por[id],v=await M.pede({sala:id,entradas:portas,poderes:kit,abertas,presos:1,folego:FOLEGO,prazo:PR,tampa:0});if(v.erro)return console.log(id,'ERRO',v.erro);
  const maus=[];await Promise.all(v.presos.filter(q=>q.t==='c').map(async q=>{const busca=prazo=>M.pede({sala:id,entradas:[{x:q.x,y:q.y}],poderes:kit,fuga:1,folego:FOLEGO,prazo,tampa:0,abertas:[...(abertas||[]),...v.abertas]});let w=await busca(9000);if(!w.fugiu&&w.estourou)w=await busca(45000);if(!w.fugiu)maus.push((w.estourou?'?':'')+(q.x/16|0)+','+((q.y-1)/16|0))}));
  if(maus.length){const v=id+' '+(maus.length>8?maus.slice(0,8).join(' ')+` +${maus.length-8}`:maus.join(' '));sei.set(chave,v);ruim.push(v)}}));return ruim}
const so=args.find(x=>x.startsWith('--fora='));const combos=[];for(let i=0;i<16;i++)combos.push(ANDA.filter((k,j)=>i>>j&1));combos.sort((x,y)=>y.length-x.length);const ja=new Set();let erros=0;
for(const fora of combos.filter((c,i)=>i%b===a-1)){const v=await alcance(fora),assina=v.tem.sort().join();if(ja.has(assina))continue;ja.add(assina);
 const anda=v.tem.filter(k=>ANDA.includes(k)),r1=await presos(v.salas,v.tem,[],v.por),r2=await presos(v.salas.filter(id=>J.SALA[id].obs.length),anda,[],v.por); // sem porta nem parede para abrir, as duas vezes dariam no mesmo
 erros+=r1.length;
 console.log(`sem ${fora.join(', ')||'falta nenhuma'} → ${v.salas.length} salas, com ${v.tem.join(' ')||'nada'} · ${((Date.now()-t0)/1000).toFixed(0)}s`);
 if(r1.length)console.log('   PRESO: '+r1.join(' | '));const so2=r2.filter(q=>!r1.some(w=>w.split(' ')[0]===q.split(' ')[0]));if(so2.length)console.log('   só com os poderes de andar: '+so2.join(' | '))}
console.log('fim',a+'/'+b,erros?erros+' salas com lugar sem saída':'ninguém fica preso',((Date.now()-t0)/1000).toFixed(0)+'s');process.exit(erros?1:0);
