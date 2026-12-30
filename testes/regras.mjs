// só as regras do jogo (sem tela), para testar rápido fora do navegador
import {readFileSync,readdirSync} from 'node:fs';
import path from 'node:path';import {fileURLToPath} from 'node:url';import os from 'node:os';
if(!process.env.RAPIDO)try{os.setPriority(os.constants.priority.PRIORITY_BELOW_NORMAL)}catch{}
const D=process.env.FONTE||path.join(path.dirname(fileURLToPath(import.meta.url)),'..','fonte'),F=f=>readFileSync(path.resolve(D,f),'utf8');
const armas=F('10-calango.js').match(/const ARMAS=\{[\s\S]*?\n\};/)[0];
// PULO=.96: pulo um pouco mais fraco que o do jogo, para achar o que só dá certo no pulo perfeito
const PULO=+(process.env.PULO||1),jogo13=F('13-jogo.js').replace('p.vy=-7.6;p.buf=0','p.vy=-7.6*'+PULO+';p.buf=0');if(PULO!==1&&jogo13===F('13-jogo.js'))throw new Error('mudou o lugar do pulo');
const lutas=readdirSync(path.resolve(D)).filter(f=>/^13[a-z]\d*-.*\.js$/.test(f)).sort();
const ANTES=readdirSync(path.resolve(D)).filter(f=>f==='01-base.js'||/^03.*\.js$/.test(f)||f==='04a-ligas.js').sort();
// um documento de mentira, para as poucas linhas que mexem em botão
const documentoFalso=()=>{const no=()=>new Proxy(function(){},{get:(o,k)=>k===Symbol.toPrimitive?()=>'':k==='classList'?{add(){},remove(){},toggle(){},contains:()=>false}:k==='style'?{setProperty(){}}:o[k]??(typeof k==='string'?undefined:undefined),set:(o,k,v)=>{o[k]=v;return true}});const m={};return{getElementById:i=>m[i]||(m[i]=no()),querySelector:()=>no(),querySelectorAll:()=>[],createElement:()=>no(),addEventListener(){}}};
globalThis.document=globalThis.document||documentoFalso();
export function regras(extra){
 const falso=`const MOLE=false,VW=400,VH=225,diario=[],faiscas=[],vis={rastro:[]},PEDRINHAS=[];let msgT=0,conv=null,filme=null,apaga=null,carona=null;const fixas=new Set(),guardaJogo=()=>{},passoFilme=()=>{},abreFolheto=(id,f)=>{diario.push('FILME '+id);estado='jogo';f&&f()};
 const preparaSala=()=>{},faisca=()=>{},estalo=()=>{},abala=()=>{},brasa=()=>{},poeira=()=>{},andaFaiscas=()=>{},andaClima=()=>{},cascas=()=>{},cacos=()=>{},plumas=()=>{},respinga=()=>{},trocaClima=()=>{},precisa=()=>{},acaso=(a,b)=>a+Math.random()*(b-a);const sons={};const som=n=>{sons[n]=(sons[n]||0)+1};
 const letreiro=(t,s)=>diario.push('LETREIRO '+(s?s+' / ':'')+t),msg=t=>diario.push(t),umaVez=(id,t)=>{if(!vistos.has(id)){vistos.add(id);diario.push('DICA '+t)}};
 function conversa(n,l,r,f){conv={linhas:l,i:0,fim:f};estado='fala';p.vx=0;diario.push(n+': '+l[0])}
 let decide=ops=>ops.length-1;const pergunta=(n,t,ops,r)=>{conv={linhas:[t],i:0,opcoes:ops};estado='fala';p.vx=0;diario.push(n+': '+t+' ['+ops.map(o=>o.t+(o.p!==undefined?' '+o.p:'')+(o.off?' x':'')).join(' | ')+']')};
 function avancaFala(){if(conv.opcoes){const o=conv.opcoes[decide(conv.opcoes)];conv=null;estado='jogo';limpaToques();o?.faz?.();return}if(++conv.i<conv.linhas.length)return;const f=conv.fim;conv=null;estado='jogo';limpaToques();f&&f()}`;
 return new Function(ANTES.map(F).join('\n')+'\n'+armas+'\n'+falso+'\n'+jogo13+'\n'+lutas.map(F).join('\n')+'\n'+F('15e-filme.js').match(/function escurece[\s\S]*?\nfunction andaApaga[^\n]*/)[0]+'\n'+F('15f-finais.js')+'\n'+extra);
}
