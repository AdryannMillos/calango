// bolso sem volta: um grupo de salas onde ele entra e de onde, com o que tem, não consegue mais voltar ao Terreiro.
// O travado.mjs confere se de cada lugar se chega a uma porta; aqui a pergunta é outra: as portas a que se chega levam para fora do grupo?
//   node testes/bolsos.mjs                      o começo do jogo: sem nada, com busca-pé, com a caixa, com o chifre (1/2 e 2/2 dividem em duas partes)
//   node testes/bolsos.mjs tudo 1/4             todas as misturas dos poderes que mudam o jeito de andar
//   node testes/bolsos.mjs sem=cabaca,bomba --t=30   só essa mistura, com mais tempo em cada sala (para tirar a dúvida quando houver buscas cortadas)
//   PULO=.96 node testes/bolsos.mjs             o mesmo com um pulo mais fraco: acha a saída que só existe no pulo perfeito
import {mina} from './mina.mjs';import {novo} from './jogador.mjs';import os from 'node:os';
try{os.setPriority(os.constants.priority.PRIORITY_LOW)}catch{}
const J=novo(),args=process.argv.slice(2),TUDO=args.includes('tudo'),[a,b]=(args.find(x=>/^\d+\/\d+$/.test(x))||'1/1').split('/').map(Number),opc=(k,d)=>+(args.find(x=>x.startsWith('--'+k+'='))||'='+d).split('=')[1],PRAZO=opc('t',6)*1000,FOLEGO=.85,M=mina(Math.max(2,Math.min(6,os.cpus().length>>1))),t0=Date.now();
const PODER=['busca','gaveta','chifre','cola','rojao','bomba','penas','cabaca','guizo','candeeiro','riscada'],ANDA=['gaveta','chifre','cola','penas','cabaca','bomba'],DA={'v3 npc':'busca'},poderDe=(sala,q)=>{const d=DA[sala+' '+q.split('@')[0]]||q;return PODER.includes(d)?d:null};
/* por onde se sai de uma sala entrando por UMA porta só. Porta nova aberta por dentro (parede, assoalho) vale daí em diante */
const sei=new Map();
const vai=(sala,ent,kit,ab)=>{const r=J.SALA[sala],meu=ab.filter(o=>o==='carrancas'||r.obs.some(q=>q.id===o)).sort(),usa=kit.filter(k=>['cola','penas','gaveta'].includes(k)||k==='cabaca'&&r.agua||r.obs.length&&['busca','chifre','bomba'].includes(k)).sort(),chave=sala+'.'+ent+'|'+usa+'|'+meu;
 if(!sei.has(chave))sei.set(chave,M.pede({sala,entradas:[ent==='inicio'?{x:386,y:r.chao[386]}:ent],poderes:usa,abertas:meu,cedo:1,prazo:PRAZO,folego:FOLEGO,tampa:0}).then(v=>{if(v.erro)console.log(sala,'ERRO',v.erro);return v}));return sei.get(chave)};
/* tudo a que se chega partindo de alguns pontos, pegando pelo caminho os poderes que não estão em "fora" */
async function espalha(comeca,kit0,ab0,fora){
 const kit=new Set(kit0),ab=new Set(ab0),nos=new Set(comeca),carr=new Set();let cortou=0;
 for(;;){let fila=[...nos],feito=new Set(),mudou=false;
  while(fila.length){const lote=fila.splice(0);await Promise.all(lote.map(async n=>{if(feito.has(n))return;feito.add(n);const[sala,ent]=n.split('.'),v=await vai(sala,ent,[...kit],[...ab]);if(v.erro)return;if(v.estourou)cortou++;
    for(const o of v.abertas)if(!ab.has(o)){ab.add(o);mudou=true}
    for(const q of v.pegos){const d=poderDe(sala,q);if(d&&!kit.has(d)&&!fora.includes(d)){kit.add(d);mudou=true}if(/^carranca/.test(q))carr.add(q)}
    for(const o of v.saidas){const q=J.SALA[sala].portas[o].para,z=q.sala+'.'+q.porta.nome;if(!nos.has(z)){nos.add(z);fila.push(z)}}}))}
  if(carr.size===3&&!ab.has('carrancas')){ab.add('carrancas');mudou=true}
  if(!mudou)return{nos,kit:[...kit],ab:[...ab],cortou}}}
const nome=n=>{const[s,p]=n.split('.');return`${s} ${J.SALA[s].nome} (entrando por ${p})`};
/* fora: os poderes que a pessoa ainda não tem, porque pulou quem dá */
async function confere(titulo,fora){
 const tudo=await espalha(['s.inicio'],[],[],fora),ruins=[];
 for(const n of tudo.nos)if(!n.startsWith('s.')){const v=await espalha([n],tudo.kit,tudo.ab,fora);if(![...v.nos].some(q=>q.startsWith('s.')))ruins.push([n,[...new Set([...v.nos].map(q=>q.split('.')[0]))]])}
 const g=new Map();for(const[n,l]of ruins){const k=l.sort().join(' ');if(!g.has(k))g.set(k,[]);g.get(k).push(n)}
 console.log(`${ruins.length?'FALHA':'ok   '} ${titulo}: ${new Set([...tudo.nos].map(q=>q.split('.')[0])).size} salas, com ${tudo.kit.join(' ')||'nada'}${tudo.cortou?' · '+tudo.cortou+' buscas cortadas pelo tempo':''} · ${((Date.now()-t0)/1000).toFixed(0)} s`);
 for(const[k,l]of g)console.log('      sem volta ao Terreiro: '+k+'\n         '+l.map(nome).join('\n         '));return ruins.length}
let mal=0;const sem=args.find(x=>x.startsWith('sem='));
if(sem){const fora=sem.slice(4).split(',').filter(k=>PODER.includes(k));mal+=await confere('sem '+(fora.join(', ')||'falta nenhuma'),fora)}
else if(!TUDO){const T_=PODER;for(const[t,tem]of[['sem nada',[]],['só com o busca-pé',['busca']],['com a caixa',['busca','gaveta']],['com a caixa e o chifre',['busca','gaveta','chifre']]].filter((_,i)=>i%b===a-1))mal+=await confere(t,T_.filter(k=>!tem.includes(k)))}
else{const combos=[];for(let i=0;i<1<<ANDA.length;i++)combos.push(ANDA.filter((k,j)=>i>>j&1));combos.sort((x,y)=>y.length-x.length);const ja=new Set();
 for(const fora of combos.filter((c,i)=>i%b===a-1)){const tem=(await espalha(['s.inicio'],[],[],fora)).kit.sort().join();if(ja.has(tem))continue;ja.add(tem);mal+=await confere('sem '+(fora.join(', ')||'falta nenhuma'),fora)}}
console.log(mal?`${mal} entradas sem volta`:'de todo lugar se volta',((Date.now()-t0)/1000).toFixed(0)+' s');process.exit(mal?1:0);
