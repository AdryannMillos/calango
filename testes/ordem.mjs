// até onde se vai com cada conjunto de poderes, começando do Terreiro? ordem.mjs kit [prazo] · kit = letras: D carreira, F faísca, C chifre, G garras, P penas, S pisada, A cabaça (0 = nada)
// guarda em saida/ordem-<kit>.json: salas alcançadas, portas que faltaram, prêmios pegos e deixados
import {mina} from './mina.mjs';import {novo} from './jogador.mjs';import {writeFileSync} from 'node:fs';
const [,,K,pz]=process.argv,NOME={F:'faisca',C:'chifre',G:'garras',P:'penas',S:'pisada',A:'cabaca'},D=K.includes('D'),kit=[...K].filter(k=>NOME[k]&&(D||k!=='C')).map(k=>NOME[k]),nivel=D?(K.includes('P')?2:1):0;
const J=novo(),M=mina(4),t0=Date.now(),PR=(+pz||52)*1000,S={s:{ent:[{x:386,y:J.SALA.s.chao[386]}],n:0}},ab=[],R={};let rodando=0;
const vez=async id=>{const s=S[id];s.n=s.ent.length;s.ab=ab.length;rodando++;const v=await M.pede({sala:id,entradas:s.ent,poderes:kit,abertas:ab,nivel,cedo:1,prazo:5000,tampa:0});rodando--;if(v.erro)return console.log(id,v.erro);R[id]=v;let novo_=0;for(const a of v.abertas)if(!ab.includes(a)){ab.push(a);novo_=1}
 if(novo_)for(const k in S)if(k!==id)S[k].n=Math.min(S[k].n,0);
 for(const o of v.saidas){const q=J.SALA[id].portas[o].para,z=S[q.sala]||(S[q.sala]={ent:[],n:0});if(!z.ent.includes(q.porta.nome)){z.ent.push(q.porta.nome)}}};
const voa=new Set();
while(Date.now()-t0<PR){const l=Object.keys(S).filter(id=>S[id].n<S[id].ent.length&&!voa.has(id));if(!l.length&&!voa.size)break;for(const id of l.slice(0,8-voa.size)){voa.add(id);vez(id).finally(()=>voa.delete(id))}await new Promise(r=>setTimeout(r,25))}
const falta=Object.keys(S).filter(id=>S[id].n<S[id].ent.length||voa.has(id)),salas=Object.keys(S),out={kit:K,salas,abertas:ab,falta,R:Object.fromEntries(Object.entries(R).map(([k,v])=>[k,{ent:S[k].ent.map(e=>typeof e==='object'?'inicio':e),sai:v.saidas,sem:v.semSaida,pegos:v.pegos,faltou:v.faltou,cortou:v.estourou}]))};
writeFileSync(new URL('./saida/ordem-'+K+'.json',import.meta.url).pathname.replace(/^\/(\w:)/,'$1'),JSON.stringify(out));
const reg={};for(const id of salas)(reg[J.SALA[id].regiao]??=[]).push(id);
console.log(`[${K}] ${salas.length} de ${J.salas.length} salas · ${((Date.now()-t0)/1000).toFixed(0)} s${falta.length?' · PAROU PELO TEMPO, faltou ver '+falta.join(' '):''}`);for(const k in reg)console.log('  '+k.padEnd(9)+reg[k].sort().join(' '));console.log('  abriu '+ab.join(' '));process.exit(0);
