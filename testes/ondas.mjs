// a ordem do jogo, provada: começa sem poder nenhum, anda por tudo o que dá, pega os poderes que achou, e repete até não haver mais nada novo.
// ondas.mjs [troca=novo,…] [--fora=poder,…] [--ja=poder,…] [--prazo=s] [--porsala=s] [--saida=nome] · as três carrancas juntas abrem o portão
//   troca: onde estava um prêmio passa a ter outro ("rot-arrasta=carreira,riscada=garras,garras=riscada")
//   fora: poderes que não aparecem nunca (para saber o que só se alcança com eles)
import {mina} from './mina.mjs';import {novo} from './jogador.mjs';import {writeFileSync} from 'node:fs';
const args=process.argv.slice(2),opc=k=>(args.find(a=>a.startsWith('--'+k+'='))||'').split('=').slice(1).join('='),TROCA=Object.fromEntries((args.find(a=>!a.startsWith('--'))||'').split(',').filter(Boolean).map(q=>q.split('='))),FORA=new Set(opc('fora').split(',').filter(Boolean)),PRAZO=(+opc('prazo')||240)*1000,PORSALA=(+opc('porsala')||5)*1000,SAIDA=opc('saida')||'ondas';
const J=novo(),M=mina(6),t0=Date.now(),PODER=['carreira','faisca','chifre','garras','penas','pisada','cabaca','labareda','riscada','guizo','candeeiro'],tem=new Set(opc('ja').split(',').filter(Boolean)),S={s:{ent:[{x:386,y:J.SALA.s.chao[386]}]}},ab=[],feito={},pegos=new Map(),ondas=[];
const chega=id=>{const s=S[id];return s.ent.length};let onda=0,cortadas=new Set();
// o que uma pessoa dá na mão: a faísca é do fogueteiro, na casa dele
const DA={'v3 npc':'faisca'},dePremio=(sala,a)=>{const k=DA[sala+' '+a.split('@')[0]]||a;const q=TROCA[k]||k;return PODER.includes(q)?q:null};
const kit=()=>[...tem].filter(k=>k!=='carreira'&&(tem.has('carreira')||k!=='chifre'));
const uma=async id=>{const s=S[id],n=s.ent.length,assina=()=>kit().sort().join()+'|'+tem.has('carreira')+'|'+n+'|'+(J.SALA[id].obs.length?ab.length:0);const eu=assina();if(feito[id]?.eu===eu||feito[id]?.tudo&&feito[id].n===n)return;
 const D=tem.has('carreira'),v=await M.pede({sala:id,entradas:s.ent.slice(0,n),poderes:kit(),abertas:ab,nivel:tem.has('penas')?2:D?1:0,semDash:!D,cedo:1,prazo:PORSALA,tampa:0});if(v.erro){console.log(id,v.erro);feito[id]={eu};return}
 for(const a of v.abertas)if(!ab.includes(a))ab.push(a);for(const a of v.pegos)if(!pegos.has(id+' '+a))pegos.set(id+' '+a,onda);if(v.estourou)cortadas.add(id);else cortadas.delete(id);
 feito[id]={eu,n,tudo:!v.semSaida.length&&!v.faltou.length,sem:v.semSaida,faltou:v.faltou};
 for(const o of v.saidas){const q=J.SALA[id].portas[o].para,z=S[q.sala]||(S[q.sala]={ent:[],onda});if(!z.ent.includes(q.porta.nome))z.ent.push(q.porta.nome)}};
for(onda=1;onda<=12;onda++){
 const antes=new Set(Object.keys(S)),kitAntes=[...tem];
 for(let mudou=true;mudou&&Date.now()-t0<PRAZO;){const foto=()=>Object.values(S).reduce((n,s)=>n+s.ent.length,0)+ab.length*1000,f0=foto(),fila=Object.keys(S);await Promise.all([0,1,2,3,4,5].map(async()=>{while(fila.length&&Date.now()-t0<PRAZO)await uma(fila.shift())}));mudou=foto()!==f0}
 const novos=new Set();for(const k of pegos.keys()){const[sala,a]=k.split(' '),q=dePremio(sala,a);if(q&&!tem.has(q)&&!FORA.has(q))novos.add(q+' ('+J.SALA[sala].nome+')')}
 const abriu=!ab.includes('carrancas')&&[1,2,3].every(i=>[...pegos.keys()].some(k=>k.endsWith(' carranca'+i)));if(abriu)ab.push('carrancas');
 const salas=Object.keys(S).filter(id=>onda===1||!antes.has(id));ondas.push({onda,com:kitAntes,salas,novos:[...novos]});
 console.log(`onda ${onda} · com ${kitAntes.join(', ')||'nada'} · ${Object.keys(S).length} salas (${salas.length} novas) · ${((Date.now()-t0)/1000).toFixed(0)} s`);
 const reg={};for(const id of salas)(reg[J.SALA[id].regiao]??=[]).push(id);for(const r in reg)console.log('   '+r.padEnd(9)+reg[r].join(' '));if(novos.size)console.log('   acha: '+[...novos].join(', '));
 for(const q of novos)tem.add(q.split(' ')[0]);if(!novos.size&&!abriu||Date.now()-t0>=PRAZO)break}
const nunca=J.salas.filter(r=>!S[r.id]).map(r=>r.id),resta=[];for(const id in feito)if(feito[id].faltou?.length)resta.push(id+': '+feito[id].faltou.filter(a=>!/^(placa|recado)/.test(a)).join(' '));
console.log((Date.now()-t0>=PRAZO?'PAROU PELO TEMPO · ':'')+'salas nunca alcançadas: '+(nunca.join(' ')||'nenhuma'));if(cortadas.size)console.log('busca cortada em: '+[...cortadas].join(' '));console.log('ficou para trás: '+(resta.filter(l=>!l.endsWith(': ')).join(' · ')||'nada'));
writeFileSync(new URL(`./saida/${SAIDA}.json`,import.meta.url).pathname.replace(/^\/(\w:)/,'$1'),JSON.stringify({ondas,nunca,ab,entradas:Object.fromEntries(Object.entries(S).map(([k,v])=>[k,v.ent.map(e=>typeof e==='object'?'inicio':e)])),pegos:[...pegos],feito}));process.exit(0);
